export interface Result {
  id: string;
  question: string;
  expected: string;
  got: string | null;
  pass: boolean;
  regression: boolean;
  fixed: boolean;
  hint: string | null;
  sql: string | null;
}
export interface Run {
  index: number;
  label: string;
  at: string | null;
  passed: number;
  total: number;
  note: string | null;
  results: Result[];
}
export interface DefRow {
  label: string;
  team: boolean;
  value?: number | string;
  answers?: Record<string, string>;
}
export interface Definition {
  id: string;
  title: string;
  rules: string[];
  decides: string[] | null;
  format: string;
  rows: DefRow[];
  facts?: { blank: number; cancelled: number; diverted: number };
}
export interface Tour {
  rows: number;
  duplicates: number;
  scheduled: number;
  airlines: number;
  airportCount: number;
  days: { date: string; flights: number; cancelled: number; diverted: number; caption: string }[];
}
export interface Report {
  title: string;
  at: string;
  body: string;
  chart: { title: string; unit: string; labels: string[]; values: number[] };
}
