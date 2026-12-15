import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Markdown } from "@/components/markdown"
import { formatValue } from "@/lib/format"
import type { Definition } from "@/lib/types"

export function DefinitionsView({ defs }: { defs: Definition[] }) {
  return (
    <div className="space-y-4">
      <p className="max-w-3xl text-sm text-muted-foreground">
        How the data team defines every number, and how each answer changes when a definition is read a different way. A wrong eval answer
        usually matches one of the readings that is not the team's.
      </p>
      <div className="grid gap-4 lg:grid-cols-2">
        {defs.map((d) => (
          <Card key={d.id} id={d.id}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Badge variant="secondary" className="uppercase">{d.id === "blanks" ? "all" : d.id}</Badge>
                {d.title}
              </CardTitle>
              {d.decides && <CardDescription>Decides {d.decides.join(", ")}</CardDescription>}
            </CardHeader>
            <CardContent className="space-y-4">
              <Markdown>{d.rules.map((r) => "- " + r).join("\n")}</Markdown>
              {d.facts && (
                <p className="text-sm text-muted-foreground">
                  {d.facts.blank.toLocaleString()} blank arrival delays after removing duplicates: {d.facts.cancelled.toLocaleString()} cancelled and{" "}
                  {d.facts.diverted.toLocaleString()} diverted flights. None are missing data.
                </p>
              )}
              <div className="overflow-x-auto">
                {d.id === "blanks" ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Reading</TableHead>
                        {["q1", "q2", "q3", "q4", "q5"].map((q) => (
                          <TableHead key={q}>{q}</TableHead>
                        ))}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {d.rows.map((r) => (
                        <TableRow key={r.label}>
                          <TableCell className="min-w-48 whitespace-normal">
                            {r.label} {r.team && <Badge className="ml-1">Team</Badge>}
                          </TableCell>
                          {["q1", "q2", "q3", "q4", "q5"].map((q) => (
                            <TableCell key={q} className="min-w-20 text-xs whitespace-normal">{r.answers?.[q]}</TableCell>
                          ))}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Reading</TableHead>
                        <TableHead className="text-right">Answer</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {d.rows.map((r) => (
                        <TableRow key={r.label} className={r.team ? "bg-primary/5" : undefined}>
                          <TableCell className="whitespace-normal">
                            {r.label} {r.team && <Badge className="ml-1">Team definition</Badge>}
                          </TableCell>
                          <TableCell className="text-right font-mono text-xs">{formatValue(r.value, d.format)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
