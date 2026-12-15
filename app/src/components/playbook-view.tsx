import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Markdown } from "@/components/markdown"
import before from "@/data/SKILL.before.md?raw"
import after from "@/data/SKILL.after.md?raw"

const stripFrontmatter = (s: string) => s.replace(/^---[\s\S]*?---\n/, "")

const changes = [
  ["Blank delays", "Drop rows with a blank arr_delay before any analysis", "Never drop them: blanks are cancelled or diverted flights. Leave them out only inside an average.", "q2, q3, q5"],
  ["On-time rate", "Share of all flights with arr_delay < 15", "Completed flights under 15 minutes late divided by scheduled flights; cancelled and diverted count as not on time", "q2"],
  ["Worst for cancellations", "Airline with the most cancelled flights", "Highest cancellation rate, airlines with 1,000+ scheduled flights", "q3"],
  ["Average arrival delay", "AVG(arr_delay) over completed flights", "Average with early arrivals counted as 0 minutes", "q4"],
  ["Change control", "No rule about testing changes", "Rerun all six evals before changing any definition or rule, and keep the change only if all six still pass", "all"],
  ["Busiest airport", "Most departures (after the blank rows were dropped)", "Most scheduled departures, including cancelled flights", "q5"],
]

export function PlaybookView() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>What changed in the playbook</CardTitle>
          <CardDescription>Each rule now allows only one reading, based on the team's definitions.</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Rule</TableHead>
                <TableHead>Before (Nov 28 update)</TableHead>
                <TableHead>After</TableHead>
                <TableHead>Questions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {changes.map((c) => (
                <TableRow key={c[0]}>
                  <TableCell className="font-medium whitespace-normal">{c[0]}</TableCell>
                  <TableCell className="whitespace-normal">{c[1]}</TableCell>
                  <TableCell className="whitespace-normal">{c[2]}</TableCell>
                  <TableCell>{c[3]}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <Tabs defaultValue="after">
        <TabsList>
          <TabsTrigger value="before">Before (2/6)</TabsTrigger>
          <TabsTrigger value="after">After (6/6)</TabsTrigger>
        </TabsList>
        {[["before", before], ["after", after]].map(([k, v]) => (
          <TabsContent key={k} value={k}>
            <Card>
              <CardHeader>
                <CardTitle>skills/flight-analysis/SKILL.md, {k === "before" ? "before (Nov 28 update)" : "after (Dec 15 rewrite)"}</CardTitle>
              </CardHeader>
              <CardContent>
                <Markdown>{stripFrontmatter(v)}</Markdown>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
