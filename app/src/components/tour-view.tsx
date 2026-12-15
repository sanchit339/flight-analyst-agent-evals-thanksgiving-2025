import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { Tour } from "@/lib/types"

export function TourView({ tour }: { tour: Tour }) {
  const stats = [
    ["Rows loaded", tour.rows.toLocaleString()],
    ["Duplicate copies", tour.duplicates.toLocaleString()],
    ["Scheduled flights", tour.scheduled.toLocaleString()],
    ["Airlines", String(tour.airlines)],
    ["Airports", String(tour.airportCount)],
  ]
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map(([k, v]) => (
          <Card key={k} size="sm">
            <CardHeader>
              <CardDescription>{k}</CardDescription>
              <CardTitle className="text-2xl tabular-nums">{v}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Five days of Thanksgiving travel</CardTitle>
          <CardDescription>
            US DOT on-time data for every scheduled US domestic flight, Nov 26 to 30, 2025. 600 exact copies were added to simulate a batch loaded twice.
          </CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Flights</TableHead>
                <TableHead className="text-right">Cancelled</TableHead>
                <TableHead className="text-right">Diverted</TableHead>
                <TableHead className="min-w-72">What happened</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tour.days.map((d) => (
                <TableRow key={d.date}>
                  <TableCell className="font-medium">{d.date}</TableCell>
                  <TableCell className="text-right tabular-nums">{d.flights.toLocaleString()}</TableCell>
                  <TableCell className="text-right tabular-nums">{d.cancelled.toLocaleString()}</TableCell>
                  <TableCell className="text-right tabular-nums">{d.diverted.toLocaleString()}</TableCell>
                  <TableCell className="whitespace-normal">{d.caption}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <p className="text-xs text-muted-foreground">
        Source: US DOT Bureau of Transportation Statistics, Airline On-Time Performance (public domain). Airport names from OurAirports (public domain).
      </p>
    </div>
  )
}
