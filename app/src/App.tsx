import { BookOpen, FileText, Code, Map, PlaneTakeoff, Ruler, ListChecks } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ThemeToggle } from "@/components/theme-toggle"
import { RunsView } from "@/components/runs-view"
import { DefinitionsView } from "@/components/definitions-view"
import { PlaybookView } from "@/components/playbook-view"
import { ReportView } from "@/components/report-view"
import { TourView } from "@/components/tour-view"
import runs from "@/data/runs.json"
import defs from "@/data/definitions.json"
import tour from "@/data/tour.json"
import report from "@/data/report.json"
import type { Definition, Report, Run, Tour } from "@/lib/types"

const REPO = "https://github.com/sanchit339/flight-analyst-agent-evals-thanksgiving-2025"

export default function App() {
  const final = (runs as Run[])[runs.length - 1]
  return (
    <div className="min-h-svh bg-background text-foreground">
      <header className="border-b bg-card">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <PlaneTakeoff className="size-6" aria-hidden />
              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Flight Analyst Agent Console</h1>
            </div>
            <p className="max-w-2xl text-sm text-muted-foreground">
              Thanksgiving 2025 evals. A data analyst agent went from {(runs as Run[])[1].passed}/{final.total} to {final.passed}/{final.total} once its playbook
              rules were traced back to the team's metric definitions and fixed.
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">Handshake mission: Agent Evals</Badge>
              <Badge variant="outline">{(tour as Tour).scheduled.toLocaleString()} flights · Nov 26 to 30, 2025</Badge>
              <Badge variant="outline">by Sanchit Ingale</Badge>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" asChild>
              <a href={REPO} target="_blank" rel="noreferrer">
                <Code /> Source
              </a>
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <Tabs defaultValue={new URLSearchParams(window.location.search).get("tab") ?? "runs"} className="gap-6">
          <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            <TabsList>
              <TabsTrigger value="runs"><ListChecks /> Eval runs</TabsTrigger>
              <TabsTrigger value="definitions"><Ruler /> Metric definitions</TabsTrigger>
              <TabsTrigger value="playbook"><BookOpen /> Playbook</TabsTrigger>
              <TabsTrigger value="report"><FileText /> Report</TabsTrigger>
              <TabsTrigger value="tour"><Map /> Data tour</TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="runs"><RunsView runs={runs as Run[]} /></TabsContent>
          <TabsContent value="definitions"><DefinitionsView defs={defs as Definition[]} /></TabsContent>
          <TabsContent value="playbook"><PlaybookView /></TabsContent>
          <TabsContent value="report"><ReportView report={report as Report} /></TabsContent>
          <TabsContent value="tour"><TourView tour={tour as Tour} /></TabsContent>
        </Tabs>
      </main>
      <Separator />
      <footer className="mx-auto max-w-6xl px-4 py-6 text-xs text-muted-foreground sm:px-6">
        Data: US DOT Bureau of Transportation Statistics (public domain). MIT licensed. The previous console is kept at{" "}
        <a className="underline" href="./legacy/">legacy/</a>.
      </footer>
    </div>
  )
}
