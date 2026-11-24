import type { ChartData } from "chart.js"
import {
  BarChart,
  LineChart,
  PieChart,
  PolarAreaChart,
  RadarChart,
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
      borderColor: "var(--chart-1)",
      backgroundColor: "var(--chart-1)",
      fill: true,
    },
    {
      label: "Mobile",
      data: [80, 200, 120, 190, 130, 90, 170, 120, 220, 150, 80, 190],
      borderColor: "var(--chart-2)",
      backgroundColor: "var(--chart-2)",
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
      borderColor: "var(--chart-1)",
      backgroundColor: "var(--chart-1)",
    },
    {
      label: "Mobile",
      data: [80, 200, 120, 190, 130, 90],
      borderColor: "var(--chart-2)",
      backgroundColor: "var(--chart-2)",
    },
    {
      label: "Tablet",
      data: [50, 120, 80, 60, 100, 70],
      borderColor: "var(--chart-3)",
      backgroundColor: "var(--chart-3)",
    },
  ],
}

const lineData: ChartData<"line"> = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  datasets: [
    {
      label: "This year",
      data: [120, 190, 160, 240, 210, 280],
      borderColor: "var(--chart-3)",
      backgroundColor: "var(--chart-3)",
    },
    {
      label: "Last year",
      data: [90, 140, 130, 180, 170, 220],
      borderColor: "var(--chart-4)",
      backgroundColor: "var(--chart-4)",
    },
  ],
}

const pieData: ChartData<"pie"> = {
  labels: ["Chrome", "Safari", "Firefox", "Edge", "Other"],
  datasets: [
    {
      label: "Browsers",
      data: [48, 22, 12, 10, 8],
      backgroundColor: [
        "var(--chart-1)",
        "var(--chart-2)",
        "var(--chart-3)",
        "var(--chart-4)",
        "var(--chart-5)",
      ],
    },
  ],
}

const radarData: ChartData<"radar"> = {
  labels: ["Speed", "Strength", "Agility", "Endurance", "Focus"],
  datasets: [
    {
      label: "Player one",
      data: [80, 65, 90, 70, 85],
      borderColor: "var(--chart-1)",
      backgroundColor: "var(--chart-1)",
      fill: true,
    },
    {
      label: "Player two",
      data: [70, 85, 60, 90, 75],
      borderColor: "var(--chart-2)",
      backgroundColor: "var(--chart-2)",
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
      backgroundColor: [
        "var(--chart-1)",
        "var(--chart-2)",
        "var(--chart-3)",
        "var(--chart-4)",
        "var(--chart-5)",
      ],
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
          <CardTitle>Line</CardTitle>
          <CardDescription>
            Performance across two periods.
          </CardDescription>
        </CardHeader>
        <CardContent class="h-64 w-full">
          <LineChart data={lineData} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Pie</CardTitle>
          <CardDescription>
            Browser share by percentage.
          </CardDescription>
        </CardHeader>
        <CardContent class="h-64 w-full">
          <PieChart data={pieData} />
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
          <CardDescription>
            Votes by category.
          </CardDescription>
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
