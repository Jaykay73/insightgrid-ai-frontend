import type { DatasetPreview, DatasetProfile, Insight, QuestionResponse, ReportResponse } from "./types";

export const mockDatasetProfile: DatasetProfile = {
  dataset_id: "demo_sales_001",
  filename: "sales_data.csv",
  rows: 10000,
  columns: 8,
  missingValues: 1842,
  duplicateRows: 124,
  numericColumns: 4,
  categoricalColumns: 4,
  completeness: 94.2,
  uploadedAt: "2026-05-20",
  fileType: "CSV"
};

export const mockDatasetPreview: DatasetPreview = {
  columns: ["order_id", "product", "region", "quantity", "revenue", "order_date"],
  rows: [
    { order_id: "ORD-1042", product: "Laptop", region: "North", quantity: 2, revenue: 4200, order_date: "2026-01-04" },
    { order_id: "ORD-1043", product: "Phone", region: "West", quantity: 5, revenue: 3750, order_date: "2026-01-08" },
    { order_id: "ORD-1044", product: "Tablet", region: "South", quantity: 3, revenue: 2250, order_date: "2026-01-11" },
    { order_id: "ORD-1045", product: "Headphones", region: "East", quantity: 12, revenue: 1800, order_date: "2026-01-15" },
    { order_id: "ORD-1046", product: "Keyboard", region: "North", quantity: 9, revenue: 900, order_date: "2026-01-18" }
  ]
};

export const revenueByProduct = [
  { label: "Laptop", value: 5200000 },
  { label: "Phone", value: 4700000 },
  { label: "Tablet", value: 3100000 },
  { label: "Headphones", value: 2100000 },
  { label: "Keyboard", value: 900000 }
];

export const monthlyRevenue = [
  { label: "Mar", value: 860000 },
  { label: "Apr", value: 1020000 },
  { label: "May", value: 1180000 },
  { label: "Jun", value: 1410000 },
  { label: "Jul", value: 1690000 },
  { label: "Aug", value: 1500000 },
  { label: "Sep", value: 1020000 }
];

export const qualityBreakdown = [
  { label: "Complete", value: 94.2 },
  { label: "Missing", value: 5.8 }
];

export const mockQuestionResponse: QuestionResponse = {
  question: "What are the top 5 products by revenue?",
  shortAnswer: "The top product by revenue is Laptop, followed by Phone and Tablet.",
  resultTable: [
    { Product: "Laptop", Revenue: 5200000 },
    { Product: "Phone", Revenue: 4700000 },
    { Product: "Tablet", Revenue: 3100000 },
    { Product: "Headphones", Revenue: 2100000 },
    { Product: "Keyboard", Revenue: 900000 }
  ],
  chartData: revenueByProduct,
  plan: {
    analysisType: "groupby_aggregation",
    groupBy: "product",
    metric: "revenue",
    operation: "sum",
    engine: "Pandas/NumPy",
    note: "The LLM did not calculate this result. It only created a structured plan. Pandas executed the calculation."
  }
};

export const mockInsights: Insight[] = [
  {
    id: "quality-missing-age",
    category: "Data Quality",
    severity: "High",
    title: "18% missing values found in customer_age",
    explanation: "The customer_age column has enough missing values to bias segment analysis.",
    recommendation: "Review collection rules and use explicit imputation before age-based reporting.",
    columns: ["customer_age"]
  },
  {
    id: "quality-duplicates",
    category: "Data Quality",
    severity: "Medium",
    title: "124 duplicate rows detected",
    explanation: "Duplicate orders can inflate revenue totals if not handled before aggregation.",
    recommendation: "Deduplicate by order_id before executive reporting.",
    columns: ["order_id"]
  },
  {
    id: "quality-empty",
    category: "Data Quality",
    severity: "Low",
    title: "No empty columns found",
    explanation: "Every column contains at least one usable value.",
    recommendation: "Keep this check in the validation pipeline.",
    columns: ["all columns"]
  },
  {
    id: "outlier-revenue",
    category: "Outliers",
    severity: "High",
    title: "Revenue contains 7 extreme outliers",
    explanation: "A small number of transactions sit far above the interquartile range.",
    recommendation: "Use median and trimmed mean views alongside average revenue.",
    columns: ["revenue"],
    chartData: revenueByProduct.slice(0, 4)
  },
  {
    id: "trend-september",
    category: "Trends",
    severity: "Medium",
    title: "Revenue dropped by 32% in September",
    explanation: "September revenue is materially lower than the August baseline.",
    recommendation: "Inspect regional mix, discounts, and product availability for September.",
    columns: ["revenue", "order_date"],
    chartData: monthlyRevenue
  },
  {
    id: "trend-growth",
    category: "Trends",
    severity: "Low",
    title: "Sales increased steadily from March to July",
    explanation: "Revenue shows five months of consistent growth before the September decline.",
    recommendation: "Use March to July as a reference period for forecasting assumptions.",
    columns: ["revenue", "order_date"],
    chartData: monthlyRevenue.slice(0, 5)
  },
  {
    id: "corr-quantity",
    category: "Correlations",
    severity: "Low",
    title: "Quantity and revenue are strongly correlated",
    explanation: "Order quantity explains a large share of revenue variance.",
    recommendation: "Segment bulk buyers and compare margin impact by product.",
    columns: ["quantity", "revenue"]
  },
  {
    id: "watch-region",
    category: "Watchlist",
    severity: "High",
    title: "Revenue concentration in one region",
    explanation: "The North region contributes a disproportionate share of total revenue.",
    recommendation: "Track concentration risk before using a single blended growth forecast.",
    columns: ["region", "revenue"]
  }
];

export const mockReport: ReportResponse = {
  reportType: "executive",
  title: "Sales Dataset Executive Summary",
  generatedAt: "2026-05-20",
  sections: [
    {
      heading: "Executive Summary",
      body: "InsightGrid AI profiled 10,000 rows across 8 columns and found strong revenue concentration, several quality risks, and a September performance decline."
    },
    {
      heading: "Dataset Overview",
      body: "The uploaded file contains order-level sales records with product, region, quantity, revenue, and date fields.",
      bullets: ["10,000 rows", "8 columns", "94.2% completeness", "124 duplicate rows detected"]
    },
    {
      heading: "Key Insights",
      body: "Laptop and Phone are the leading revenue products. Revenue grew steadily from March through July before declining in September.",
      bullets: ["Laptop revenue: $5.2M", "Phone revenue: $4.7M", "September revenue dropped 32% from August"]
    },
    {
      heading: "Data Quality Findings",
      body: "Missing customer_age values and duplicate order rows should be resolved before board-level analysis."
    },
    {
      heading: "Watchlist",
      body: "Revenue concentration, outliers, and duplicate records may distort aggregate metrics."
    },
    {
      heading: "Recommendations",
      body: "Deduplicate orders, document missing value handling, and publish both mean and median revenue views."
    },
    {
      heading: "Methodology",
      body: "AI planned and explained the analysis. Statistical calculations were computed by Pandas/NumPy through the backend analysis contract."
    }
  ]
};
