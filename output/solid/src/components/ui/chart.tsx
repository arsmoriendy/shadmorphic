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

const chartPalette = [
  "--chart-1",
  "--chart-2",
  "--chart-3",
  "--chart-4",
  "--chart-5",
]

const gridColor = "hsla(30, 12%, 51%, 0.4)"
const textColor = "hsl(30, 12%, 51%)"

function chartBackgroundColor(context: { chart: Chart }) {
  let element = context.chart.canvas.parentElement

  while (element) {
    const background = getComputedStyle(element).backgroundColor
    if (background !== "transparent" && background !== "rgba(0, 0, 0, 0)") {
      return background
    }
    element = element.parentElement
  }

  return "transparent"
}

function translucent(color: string) {
  return color.includes("(") ? color.replace(/\)\s*$/, " / 0.5)") : color
}

const AppColors: ChartPlugin = {
  id: "app-colors",
  beforeLayout(chart) {
    const styles = getComputedStyle(chart.canvas)
    const colors = chartPalette.map((token) =>
      styles.getPropertyValue(token).trim()
    )
    const borderColor = styles.getPropertyValue("--border").trim()
    const type = "type" in chart.config ? chart.config.type : undefined
    const isArc = type === "pie" || type === "doughnut"
    const isPolar = type === "polarArea"
    let slice = 0

    chart.data.datasets.forEach((dataset, index) => {
      const color = colors[index % colors.length]

      if (isArc || isPolar) {
        if (!dataset.borderColor && borderColor) {
          dataset.borderColor = borderColor
        }
        if (dataset.backgroundColor) return

        dataset.backgroundColor = dataset.data.map(() => {
          const sliceColor = colors[slice++ % colors.length]
          return isPolar ? translucent(sliceColor) : sliceColor
        })
        return
      }

      if (!color) return
      if (!dataset.borderColor) dataset.borderColor = color
      if (!dataset.backgroundColor) {
        dataset.backgroundColor = translucent(color)
      }
    })
  },
}

function cloneChartData(data: ChartData): ChartData {
  return {
    ...data,
    datasets: data.datasets.map((dataset) => ({ ...dataset })),
  }
}

const BaseChart: Component<ChartProps> = (rawProps) => {
  const [canvasRef, setCanvasRef] = createSignal<HTMLCanvasElement | null>()
  const [chart, setChart] = createSignal<Chart>()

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
    const ctx = canvasRef()?.getContext("2d") as ChartItem
    const config = unwrap(props)
    const chart = new Chart(ctx, {
      type: config.type,
      data: cloneChartData(config.data),
      options: config.options,
      plugins: config.plugins,
    })
    setChart(chart)
  }

  onMount(() => init())

  createEffect(
    on(
      () => props.data,
      () => {
        chart()!.data = cloneChartData(props.data)
        chart()!.update()
      },
      { defer: true }
    )
  )

  createEffect(
    on(
      () => props.options,
      () => {
        chart()!.options = props.options
        chart()!.update()
      },
      { defer: true }
    )
  )

  createEffect(
    on(
      [() => props.width, () => props.height],
      () => {
        chart()!.resize(props.width, props.height)
      },
      { defer: true }
    )
  )

  createEffect(
    on(
      () => props.type,
      () => {
        const dimensions = [chart()!.width, chart()!.height]
        chart()!.destroy()
        init()
        chart()!.resize(...dimensions)
      },
      { defer: true }
    )
  )

  onCleanup(() => {
    chart()?.destroy()
    mergeRefs(props.ref, null)
  })

  Chart.register(AppColors, Filler, Legend, Tooltip)
  return (
    <canvas
      ref={mergeRefs(props.ref, (el) => setCanvasRef(el))}
      height={props.height}
      width={props.width}
    />
  )
}

function showTooltip(context: ChartContext) {
  let el = document.getElementById("chartjs-tooltip")
  if (!el) {
    el = document.createElement("div")
    el.id = "chartjs-tooltip"
    document.body.appendChild(el)
  }

  const model = context.tooltip
  if (model.opacity === 0 || !model.body) {
    el.style.opacity = "0"
    return
  }

  el.className = `p-2 bg-card text-card-fg rounded-lg border  shadow-sm text-sm ${model.yAlign ?? `no-transform`}`
  el.classList.toggle("dark", context.chart.canvas.closest(".dark") !== null)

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

  const pos = context.chart.canvas.getBoundingClientRect()
  el.style.opacity = "1"
  el.style.position = "absolute"
  el.style.left = `${pos.left + window.scrollX + model.caretX}px`
  el.style.top = `${pos.top + window.scrollY + model.caretY}px`
  el.style.pointerEvents = "none"
}

function createTypedChart(
  type: ChartType,
  components: ChartComponent[]
): Component<TypedChartProps> {
  const chartsWithScales: ChartType[] = ["bar", "line", "scatter", "bubble"]
  const chartsWithRadial: ChartType[] = ["radar", "polarArea"]
  const chartsWithLegends: ChartType[] = ["bar", "line"]

  const options: ChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    color: textColor,
    scales: chartsWithScales.includes(type)
      ? {
          x: {
            border: { display: false },
            grid: { display: false },
          },
          y: {
            border: {
              dash: [3],
              dashOffset: 3,
              display: false,
            },
            grid: {
              color: gridColor,
            },
          },
        }
      : chartsWithRadial.includes(type)
        ? {
            r: {
              angleLines: { color: gridColor },
              grid: { color: gridColor },
              ticks: {
                backdropColor: chartBackgroundColor,
              },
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
              color: textColor,
              font: { size: 14 },
            },
          }
        : { display: false },
      tooltip: {
        enabled: false,
        external: (context) => showTooltip(context),
      },
    },
  }

  Chart.register(...components)
  return (props) => <BaseChart type={type} options={options} {...props} />
}

const BarChart = /* #__PURE__ */ createTypedChart("bar", [
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
])
const BubbleChart = /* #__PURE__ */ createTypedChart("bubble", [
  BubbleController,
  PointElement,
  LinearScale,
])
const DonutChart = /* #__PURE__ */ createTypedChart("doughnut", [
  DoughnutController,
  ArcElement,
])
const LineChart = /* #__PURE__ */ createTypedChart("line", [
  LineController,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
])
const PieChart = /* #__PURE__ */ createTypedChart("pie", [
  PieController,
  ArcElement,
])
const PolarAreaChart = /* #__PURE__ */ createTypedChart("polarArea", [
  PolarAreaController,
  ArcElement,
  RadialLinearScale,
])
const RadarChart = /* #__PURE__ */ createTypedChart("radar", [
  RadarController,
  LineElement,
  PointElement,
  RadialLinearScale,
])
const ScatterChart = /* #__PURE__ */ createTypedChart("scatter", [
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
