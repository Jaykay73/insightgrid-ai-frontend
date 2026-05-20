export type DatasetProfile = {
  dataset_id: string;
  filename: string;
  rows: number;
  columns: number;
  missingValues: number;
  duplicateRows: number;
  numericColumns: number;
  categoricalColumns: number;
  completeness: number;
  uploadedAt: string;
  fileType: string;
};

export type DatasetPreview = {
  columns: string[];
  rows: Array<Record<string, string | number>>;
};

export type AnalysisPlan = {
  analysisType: string;
  groupBy: string;
  metric: string;
  operation: string;
  engine: string;
  note: string;
};

export type ChartData = {
  label: string;
  value: number;
};

export type QuestionResponse = {
  question: string;
  shortAnswer: string;
  resultTable: Array<Record<string, string | number>>;
  chartData: ChartData[];
  plan: AnalysisPlan;
};

export type InsightCategory = "Data Quality" | "Outliers" | "Trends" | "Correlations" | "Watchlist";
export type Severity = "Low" | "Medium" | "High";

export type Insight = {
  id: string;
  category: InsightCategory;
  severity: Severity;
  title: string;
  explanation: string;
  recommendation: string;
  columns: string[];
  chartData?: ChartData[];
};

export type ReportType = "executive" | "full" | "quality";

export type ReportResponse = {
  reportType: ReportType;
  title: string;
  generatedAt: string;
  sections: Array<{
    heading: string;
    body: string;
    bullets?: string[];
  }>;
};
