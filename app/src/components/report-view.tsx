import { Bar, BarChart, CartesianGrid, LabelList, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { Markdown } from "@/components/markdown"
import type { Report } from "@/lib/types"

const chartConfig = { rate: { label: "On-time rate (%)", color: "var(--chart-2)" } } satisfies ChartConfig

export function ReportView({ report }: { report: Report }) {
  const data = report.chart.labels.map((l, i) => ({ airline: l, rate: report.chart.values[i] }))
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{report.chart.title}</CardTitle>
          <CardDescription>Share of scheduled flights that arrived under 15 minutes late. Cancelled and diverted flights count as not on time.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[26rem] w-full">
            <BarChart data={data} layout="vertical" margin={{ right: 40 }}>
              <CartesianGrid horizontal={false} />
              <YAxis dataKey="airline" type="category" tickLine={false} axisLine={false} width={130} />
              <XAxis type="number" domain={[0, 100]} unit="%" />
              <ChartTooltip content={<ChartTooltipContent hideLabel />} />
              <Bar dataKey="rate" fill="var(--color-rate)" radius={4} isAnimationActive={false}>
                <LabelList dataKey="rate" position="right" formatter={(v) => `${v}%`} className="fill-foreground" fontSize={11} />
              </Bar>
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Report for the product team</CardTitle>
          <CardDescription>Written by the analyst agent with save_report, following the corrected playbook.</CardDescription>
        </CardHeader>
        <CardContent>
          <Markdown>{report.body}</Markdown>
        </CardContent>
      </Card>
    </div>
  )
}
