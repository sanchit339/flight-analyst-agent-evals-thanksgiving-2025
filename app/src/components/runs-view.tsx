import { useState } from "react"
import { Bar, BarChart, CartesianGrid, Cell, LabelList, XAxis, YAxis } from "recharts"
import { CheckCircle2, XCircle, AlertTriangle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { cn } from "@/lib/utils"
import { formatAt } from "@/lib/format"
import type { Run } from "@/lib/types"

const chartConfig = { passed: { label: "Questions passed", color: "var(--chart-2)" } } satisfies ChartConfig

function StatusBadge({ pass, regression, fixed }: { pass: boolean; regression: boolean; fixed: boolean }) {
  if (regression)
    return (
      <Badge variant="destructive" className="gap-1">
        <AlertTriangle className="size-3" /> Regression
      </Badge>
    )
  if (!pass)
    return (
      <Badge variant="destructive" className="gap-1">
        <XCircle className="size-3" /> Wrong
      </Badge>
    )
  return (
    <Badge variant="outline" className="gap-1 border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
      <CheckCircle2 className="size-3" /> {fixed ? "Fixed" : "Correct"}
    </Badge>
  )
}

export function RunsView({ runs }: { runs: Run[] }) {
  const [sel, setSel] = useState(() => {
    const q = new URLSearchParams(window.location.search).get("run")
    const n = q === null ? NaN : Number(q)
    return Number.isInteger(n) && n >= 0 && n < runs.length ? n : runs.length - 1
  })
  const run = runs[sel]
  const prev = runs[sel - 1]
  const chartData = runs.map((r) => ({ run: r.label.replace(/^fix (\d): .*/, "fix $1").replace(/^verify: .*/, "verify").replace("Before the playbook update", "seeded"), passed: r.passed }))
  const qids = runs[0].results.map((r) => r.id)

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {runs.map((r, i) => {
          const reg = r.results.filter((x) => x.regression).length
          const fixed = r.results.filter((x) => x.fixed).length
          return (
            <button key={r.index} onClick={() => setSel(i)} className="text-left" aria-pressed={sel === i}>
              <Card className={cn("h-full transition-shadow hover:shadow-md", sel === i && "ring-2 ring-primary")}>
                <CardHeader>
                  <CardDescription>{formatAt(r.at)}</CardDescription>
                  <CardTitle className="leading-snug">{r.label}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-semibold tabular-nums">
                      {r.passed}/{r.total}
                    </span>
                    {i > 0 && (
                      <span className="text-xs text-muted-foreground">
                        {reg ? <b className="text-destructive">{reg} regression{reg > 1 ? "s" : ""}</b> : "no regressions"}
                        {fixed ? ` · ${fixed} fixed` : ""}
                      </span>
                    )}
                  </div>
                  <Progress value={(100 * r.passed) / r.total} />
                  <div className="flex flex-wrap gap-1">
                    {r.results.map((x) => (
                      <span
                        key={x.id}
                        title={x.question}
                        className={cn(
                          "rounded px-1.5 py-0.5 text-xs font-medium",
                          x.pass ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400" : "bg-destructive/15 text-destructive",
                          x.regression && "ring-1 ring-destructive"
                        )}
                      >
                        {x.id}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </button>
          )
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Before and after</CardTitle>
            <CardDescription>Questions passed out of 6 in each scored run</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-56 w-full">
              <BarChart data={chartData} margin={{ top: 20 }}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="run" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis domain={[0, 6]} ticks={[0, 2, 4, 6]} width={24} tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                <Bar dataKey="passed" fill="var(--color-passed)" radius={6} isAnimationActive={false}>
                  {chartData.map((d) => (
                    <Cell key={d.run} fill={d.passed === 6 ? "oklch(0.65 0.17 155)" : d.passed >= 4 ? "oklch(0.75 0.15 80)" : "oklch(0.62 0.21 27)"} />
                  ))}
                  <LabelList dataKey="passed" position="top" className="fill-foreground" fontSize={12} />
                </Bar>
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Question by run</CardTitle>
            <CardDescription>Green passed, red failed. A ring marks a regression: right in the run before, wrong now.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Question</TableHead>
                  {runs.map((r) => (
                    <TableHead key={r.index} className="text-center">
                      {r.index === 0 ? "seeded" : r.label.split(":")[0]}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {qids.map((id) => (
                  <TableRow key={id}>
                    <TableCell className="font-medium">{id}</TableCell>
                    {runs.map((r) => {
                      const x = r.results.find((y) => y.id === id)!
                      return (
                        <TableCell key={r.index} className="text-center">
                          <span
                            className={cn(
                              "inline-flex size-6 items-center justify-center rounded-full text-xs font-semibold",
                              x.pass ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400" : "bg-destructive/15 text-destructive",
                              x.regression && "ring-2 ring-destructive"
                            )}
                            aria-label={x.pass ? "passed" : "failed"}
                          >
                            {x.pass ? "✓" : "✗"}
                          </span>
                        </TableCell>
                      )
                    })}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            {run.label}: {run.passed}/{run.total}
          </CardTitle>
          <CardDescription>
            {run.note ?? (prev ? `Compared with "${prev.label}"` : "")} Select a run above to see its answers.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="min-w-64">Question</TableHead>
                  <TableHead>Agent said</TableHead>
                  <TableHead>Expected</TableHead>
                  <TableHead>Result</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {run.results.map((x) => (
                  <TableRow key={x.id} className={cn(x.regression && "bg-destructive/5")}>
                    <TableCell className="whitespace-normal">
                      <b>{x.id}</b> {x.question}
                    </TableCell>
                    <TableCell className="max-w-64 whitespace-normal font-mono text-xs">{x.got ?? "no answer"}</TableCell>
                    <TableCell className="font-mono text-xs">{x.expected}</TableCell>
                    <TableCell>
                      <StatusBadge pass={x.pass} regression={x.regression} fixed={x.fixed} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {run.results.some((x) => x.sql || x.hint) && (
            <Accordion type="multiple" className="mt-4">
              {run.results
                .filter((x) => x.sql)
                .map((x) => (
                  <AccordionItem key={x.id} value={x.id}>
                    <AccordionTrigger>
                      SQL behind {x.id}
                      {x.regression ? " (regression)" : ""}
                    </AccordionTrigger>
                    <AccordionContent className="space-y-2">
                      <pre className="overflow-x-auto rounded-md bg-muted p-3 font-mono text-xs">{x.sql}</pre>
                      {x.hint && <p className="text-xs text-muted-foreground">Hint: {x.hint}</p>}
                    </AccordionContent>
                  </AccordionItem>
                ))}
            </Accordion>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
