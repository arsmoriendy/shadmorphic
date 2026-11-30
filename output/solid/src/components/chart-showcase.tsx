import type { ChartData } from "chart.js"
import {
  BarChart,
  BubbleChart,
  DonutChart,
  LineChart,
  PieChart,
  PolarAreaChart,
  RadarChart,
  ScatterChart,
} from "#/components/ui/chart"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "#/components/ui/card"

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]

const areaData: ChartData<"line"> = {
  labels: months,
  datasets: [
    {
      label: "Desktop",
      data: [186, 305, 237, 73, 209, 214, 182, 290, 190, 320, 280, 350],
      fill: true,
    },
    {
      label: "Mobile",
      data: [80, 200, 120, 190, 130, 90, 170, 120, 220, 150, 80, 190],
      fill: true,
    },
  ],
}

const barData: ChartData<"bar"> = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  datasets: [
    {
      label: "Desktop",
      data: [186, 305, 237, 73, 209, 214],
    },
    {
      label: "Mobile",
      data: [80, 200, 120, 190, 130, 90],
    },
    {
      label: "Tablet",
      data: [50, 120, 80, 60, 100, 70],
    },
  ],
}

const lineData: ChartData<"line"> = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  datasets: [
    {
      label: "This year",
      data: [120, 190, 160, 240, 210, 280],
    },
    {
      label: "Last year",
      data: [90, 140, 130, 180, 170, 220],
    },
  ],
}

const scatterData: ChartData<"scatter"> = {
  datasets: [
    {
      label: "Dataset 1",
      data: [
        { x: -10, y: 0 },
        { x: 0, y: 10 },
        { x: 10, y: 5 },
        { x: 20, y: 15 },
        { x: 30, y: 25 },
      ],
    },
    {
      label: "Dataset 2",
      data: [
        { x: -5, y: 15 },
        { x: 5, y: 5 },
        { x: 15, y: 20 },
        { x: 25, y: 10 },
        { x: 35, y: 30 },
      ],
    },
  ],
}

const bubbleData: ChartData<"bubble"> = {
  datasets: [
    {
      label: "Dataset 1",
      data: [
        { x: 10, y: 20, r: 8 },
        { x: 20, y: 15, r: 12 },
        { x: 30, y: 25, r: 6 },
        { x: 40, y: 10, r: 10 },
      ],
    },
    {
      label: "Dataset 2",
      data: [
        { x: 12, y: 8, r: 10 },
        { x: 22, y: 22, r: 7 },
        { x: 32, y: 14, r: 9 },
        { x: 42, y: 28, r: 5 },
      ],
    },
  ],
}

const customColorsData: ChartData<"bar"> = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  datasets: [
    {
      label: "Revenue",
      data: [180, 240, 210, 290, 250, 310],
      borderColor: "hsl(27 99% 55%)",
      backgroundColor: "hsla(27, 99%, 55%, 0.4)",
    },
    {
      label: "Costs",
      data: [120, 140, 130, 170, 160, 180],
      borderColor: "hsl(344 47% 68%)",
      backgroundColor: "hsla(344, 47%, 68%, 0.4)",
    },
  ],
}

const pieData: ChartData<"pie"> = {
  labels: ["Chrome", "Safari", "Firefox", "Edge", "Other"],
  datasets: [
    {
      label: "Browsers",
      data: [48, 22, 12, 10, 8],
    },
  ],
}

const donutData: ChartData<"doughnut"> = {
  labels: ["Chrome", "Safari", "Firefox", "Edge"],
  datasets: [
    {
      label: "Browsers",
      data: [54, 24, 12, 10],
    },
  ],
}

const radarData: ChartData<"radar"> = {
  labels: ["Speed", "Strength", "Agility", "Endurance", "Focus"],
  datasets: [
    {
      label: "Player one",
      data: [80, 65, 90, 70, 85],
      fill: true,
    },
    {
      label: "Player two",
      data: [70, 85, 60, 90, 75],
      fill: true,
    },
  ],
}

const polarData: ChartData<"polarArea"> = {
  labels: ["Red", "Green", "Yellow", "Blue", "Purple"],
  datasets: [
    {
      label: "Votes",
      data: [11, 16, 7, 14, 10],
    },
  ],
}

export default function ChartShowcase() {
  return (
    <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <Card>
        <CardHeader>
          <CardTitle>Area</CardTitle>
          <CardDescription>
            Monthly desktop and mobile visitors.
          </CardDescription>
        </CardHeader>
        <CardContent class="h-64 w-full">
          <LineChart data={areaData} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Bar</CardTitle>
          <CardDescription>
            Grouped traffic by device over six months.
          </CardDescription>
        </CardHeader>
        <CardContent class="h-64 w-full">
          <BarChart data={barData} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Custom colors</CardTitle>
          <CardDescription>
            Explicit dataset colors override the default palette.
          </CardDescription>
        </CardHeader>
        <CardContent class="h-64 w-full">
          <BarChart data={customColorsData} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Line</CardTitle>
          <CardDescription>Performance across two periods.</CardDescription>
        </CardHeader>
        <CardContent class="h-64 w-full">
          <LineChart data={lineData} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Scatter</CardTitle>
          <CardDescription>Correlation across two point sets.</CardDescription>
        </CardHeader>
        <CardContent class="h-64 w-full">
          <ScatterChart data={scatterData} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Bubble</CardTitle>
          <CardDescription>
            Three dimensions shown through point radius.
          </CardDescription>
        </CardHeader>
        <CardContent class="h-64 w-full">
          <BubbleChart data={bubbleData} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Pie</CardTitle>
          <CardDescription>Browser share by percentage.</CardDescription>
        </CardHeader>
        <CardContent class="h-64 w-full">
          <PieChart data={pieData} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Donut</CardTitle>
          <CardDescription>Ring view of browser share.</CardDescription>
        </CardHeader>
        <CardContent class="h-64 w-full">
          <DonutChart data={donutData} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Radar</CardTitle>
          <CardDescription>
            Two players compared across five axes.
          </CardDescription>
        </CardHeader>
        <CardContent class="h-64 w-full">
          <RadarChart data={radarData} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Polar Area</CardTitle>
          <CardDescription>Votes by category.</CardDescription>
        </CardHeader>
        <CardContent class="h-64 w-full">
          <PolarAreaChart data={polarData} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Tooltip</CardTitle>
          <CardDescription>
            Hover a bar to preview the shared tooltip.
          </CardDescription>
        </CardHeader>
        <CardContent class="h-64 w-full">
          <BarChart data={barData} />
        </CardContent>
      </Card>
    </div>
  )
}
