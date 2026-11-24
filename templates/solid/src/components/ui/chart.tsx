import type { Component } from "solid-js"
import {
  createEffect,
  createSignal,
  mergeProps,
  on,
  onCleanup,
  onMount,
} from "solid-js"
import { unwrap } from "solid-js/store"

import type { Ref } from "@solid-primitives/refs"
import { mergeRefs } from "@solid-primitives/refs"
import type {
  ChartComponent,
  ChartData,
  ChartItem,
  ChartOptions,
  Plugin as ChartPlugin,
  ChartType,
  ChartTypeRegistry,
  TooltipModel,
} from "chart.js"
import {
  ArcElement,
  BarController,
  BarElement,
  BubbleController,
  CategoryScale,
  Chart,
  Colors,
  DoughnutController,
  Filler,
  Legend,
  LinearScale,
  LineController,
  LineElement,
  PieController,
  PointElement,
  PolarAreaController,
  RadarController,
  RadialLinearScale,
  ScatterController,
  Tooltip,
} from "chart.js"

type TypedChartProps = {
  data: ChartData
  options?: ChartOptions
  plugins?: ChartPlugin[]
  ref?: Ref<HTMLCanvasElement | null>
  width?: number | undefined
  height?: number | undefined
}

type ChartProps = TypedChartProps & {
  type: ChartType
}

type ChartContext = {
  chart: Chart
  tooltip: TooltipModel<keyof ChartTypeRegistry>
}

const cssVarPattern = /^var\((--[a-z0-9-]+)\)$/i

function resolveThemeColor(value: string, el: HTMLElement) {
  const match = value.match(cssVarPattern)
  if (!match) return value

  const resolved = getComputedStyle(el).getPropertyValue(match[1]).trim()
  return resolved || value
}

function resolveThemeColors<T>(value: T, el: HTMLElement): T {
  if (typeof value === "string") {
    return resolveThemeColor(value, el) as unknown as T
  }

  if (Array.isArray(value)) {
    return value.map((entry) => resolveThemeColors(entry, el)) as unknown as T
  }

  if (value !== null && typeof value === "object") {
    const prototype = Object.getPrototypeOf(value)
    if (prototype === Object.prototype || prototype === null) {
      const result: Record<string, unknown> = {}
      for (const [key, entry] of Object.entries(value)) {
        result[key] = resolveThemeColors(entry, el)
      }
      return result as unknown as T
    }
  }

  return value
}

function withTooltip(
  options: ChartOptions | undefined,
  getEl: () => HTMLDivElement | undefined
): ChartOptions {
  const plugins = options?.plugins
  const tooltip = plugins?.tooltip
  return {
    ...options,
    plugins: {
      ...plugins,
      tooltip: {
        ...(tooltip && typeof tooltip === "object" ? tooltip : {}),
        enabled: false,
        external: (context: ChartContext) => showTooltip(context, getEl()),
      },
    },
  }
}

function showTooltip(context: ChartContext, el: HTMLDivElement | undefined) {
  if (!el) return

  const model = context.tooltip
  if (model.opacity === 0 || !model.body) {
    el.style.opacity = "0"
    return
  }

  el.className = "<< cm_chart_tooltip_cva >>"
  let content = ""
  model.title.forEach((title) => {
    content += `<h3 class="font-semibold leading-none tracking-tight">${title}</h3>`
  })
  content += `<div class="mt-1 text-muted-fg">`
  const body = model.body.flatMap((body) => body.lines)
  body.forEach((line, i) => {
    const colors = model.labelColors[i]
    content += `
        <div class="flex items-center">
          <span class="inline-block h-2 w-2 mr-1 rounded-full border" style="background: ${colors.backgroundColor}; border-color: ${colors.borderColor}"></span>
          ${line}
        </div>`
  })
  content += `</div>`
  el.innerHTML = content
  el.style.opacity = "1"
  el.style.position = "absolute"
  el.style.left = `${model.caretX}px`
  el.style.top = `${model.caretY}px`
  el.style.pointerEvents = "none"
}

const BaseChart: Component<ChartProps> = (rawProps) => {
  const [canvasRef, setCanvasRef] = createSignal<HTMLCanvasElement | null>()
  const [chart, setChart] = createSignal<Chart>()
  let tooltipEl: HTMLDivElement | undefined

  const props = mergeProps(
    {
      width: 512,
      height: 512,
      options: { responsive: true } as ChartOptions,
      plugins: [] as ChartPlugin[],
    },
    rawProps
  )

  const init = () => {
    const canvas = canvasRef()
    if (!canvas) return

    const ctx = canvas.getContext("2d") as ChartItem
    const config = unwrap(props)
    const data = resolveThemeColors(config.data, canvas)
    const options = resolveThemeColors(
      withTooltip(config.options, () => tooltipEl),
      canvas
    )
    const chart = new Chart(ctx, {
      type: config.type,
      data,
      options,
      plugins: config.plugins,
    })
    setChart(chart)
  }

  onMount(() => init())

  createEffect(
    on(
      () => props.data,
      () => {
        const instance = chart()
        const canvas = canvasRef()
        if (!instance || !canvas) return

        instance.data = resolveThemeColors(props.data, canvas)
        instance.update()
      },
      { defer: true }
    )
  )

  createEffect(
    on(
      () => props.options,
      () => {
        const instance = chart()
        const canvas = canvasRef()
        if (!instance || !canvas) return

        instance.options = resolveThemeColors(
          withTooltip(props.options, () => tooltipEl),
          canvas
        )
        instance.update()
      },
      { defer: true }
    )
  )

  createEffect(
    on(
      [() => props.width, () => props.height],
      () => {
        chart()?.resize(props.width, props.height)
      },
      { defer: true }
    )
  )

  createEffect(
    on(
      () => props.type,
      () => {
        const instance = chart()
        if (!instance) return

        const dimensions: [number, number] = [instance.width, instance.height]
        instance.destroy()
        init()
        chart()?.resize(...dimensions)
      },
      { defer: true }
    )
  )

  onCleanup(() => {
    chart()?.destroy()
    mergeRefs(props.ref, null)
    tooltipEl = undefined
  })

  Chart.register(Colors, Filler, Legend, Tooltip)
  return (
    <div class="relative h-full w-full">
      <canvas
        ref={mergeRefs(props.ref, (el) => setCanvasRef(el))}
        height={props.height}
        width={props.width}
      />
      <div
        ref={(el) => (tooltipEl = el)}
        style={{ opacity: "0" }}
        class="<< cm_chart_tooltip_cva >>"
      />
    </div>
  )
}

function createTypedChart(
  type: ChartType,
  components: ChartComponent[]
): Component<TypedChartProps> {
  const chartsWithScales: ChartType[] = ["bar", "line", "scatter"]
  const chartsWithLegends: ChartType[] = ["bar", "line"]
  const options: ChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: chartsWithScales.includes(type)
      ? {
          x: { border: { display: false }, grid: { display: false } },
          y: {
            border: { dash: [3], dashOffset: 3, display: false },
            grid: { color: "var(--border)" },
          },
        }
      : {},
    plugins: {
      legend: chartsWithLegends.includes(type)
        ? {
            display: true,
            align: "end",
            labels: {
              usePointStyle: true,
              boxWidth: 6,
              boxHeight: 6,
              color: "var(--muted-fg)",
              font: { size: 14 },
            },
          }
        : { display: false },
    },
  }
  Chart.register(...components)
  return (props) => <BaseChart type={type} options={options} {...props} />
}

const BarChart = createTypedChart("bar", [
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
])
const BubbleChart = createTypedChart("bubble", [
  BubbleController,
  PointElement,
  LinearScale,
])
const DonutChart = createTypedChart("doughnut", [
  DoughnutController,
  ArcElement,
])
const LineChart = createTypedChart("line", [
  LineController,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
])
const PieChart = createTypedChart("pie", [PieController, ArcElement])
const PolarAreaChart = createTypedChart("polarArea", [
  PolarAreaController,
  ArcElement,
  RadialLinearScale,
])
const RadarChart = createTypedChart("radar", [
  RadarController,
  LineElement,
  PointElement,
  RadialLinearScale,
])
const ScatterChart = createTypedChart("scatter", [
  ScatterController,
  PointElement,
  LinearScale,
])

export {
  BaseChart as Chart,
  BarChart,
  BubbleChart,
  DonutChart,
  LineChart,
  PieChart,
  PolarAreaChart,
  RadarChart,
  ScatterChart,
}
