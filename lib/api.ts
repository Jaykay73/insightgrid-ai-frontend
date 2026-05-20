import { mockDatasetPreview, mockDatasetProfile, mockInsights, mockQuestionResponse, mockReport } from "./mock-data";
import type { DatasetPreview, DatasetProfile, Insight, QuestionResponse, ReportResponse, ReportType } from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function request<T>(path: string, init?: RequestInit, fallback?: T): Promise<T> {
  if (!API_URL) {
    await new Promise((resolve) => setTimeout(resolve, 450));
    return fallback as T;
  }

  const response = await fetch(`${API_URL}${path}`, init);
  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }
  return response.json() as Promise<T>;
}

export async function uploadDataset(file: File): Promise<DatasetProfile> {
  const formData = new FormData();
  formData.append("file", file);
  return request<DatasetProfile>("/datasets/upload", { method: "POST", body: formData }, {
    ...mockDatasetProfile,
    filename: file.name,
    fileType: file.name.split(".").pop()?.toUpperCase() ?? "CSV"
  });
}

export async function getDatasetProfile(datasetId: string): Promise<DatasetProfile> {
  return request<DatasetProfile>(`/datasets/${datasetId}/profile`, undefined, mockDatasetProfile);
}

export async function getDatasetPreview(datasetId: string): Promise<DatasetPreview> {
  return request<DatasetPreview>(`/datasets/${datasetId}/preview`, undefined, mockDatasetPreview);
}

export async function askQuestion(datasetId: string, question: string): Promise<QuestionResponse> {
  return request<QuestionResponse>(
    `/datasets/${datasetId}/ask`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question })
    },
    { ...mockQuestionResponse, question }
  );
}

export async function generateInsights(datasetId: string): Promise<Insight[]> {
  return request<Insight[]>(`/datasets/${datasetId}/insights`, { method: "POST" }, mockInsights);
}

export async function generateReport(datasetId: string, reportType: ReportType): Promise<ReportResponse> {
  return request<ReportResponse>(
    `/datasets/${datasetId}/reports`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reportType })
    },
    { ...mockReport, reportType }
  );
}
