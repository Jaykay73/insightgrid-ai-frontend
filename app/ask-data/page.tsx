"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { AskDataInput } from "@/components/chat/AskDataInput";
import { ChatMessage } from "@/components/chat/ChatMessage";
import { AnalysisResultCard } from "@/components/chat/AnalysisResultCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { askQuestion } from "@/lib/api";
import type { QuestionResponse } from "@/lib/types";

const loadingSteps = ["Planning analysis...", "Running Pandas calculation...", "Generating explanation..."];

function AskDataContent() {
  const params = useSearchParams();
  const [question, setQuestion] = useState("What are the top 5 products by revenue?");
  const [submitted, setSubmitted] = useState("");
  const [response, setResponse] = useState<QuestionResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const prompt = params.get("q");
    if (prompt) setQuestion(prompt);
  }, [params]);

  async function submit() {
    if (!question.trim()) return;
    setSubmitted(question);
    setResponse(null);
    setLoading(true);
    setStep(0);
    const timer = window.setInterval(() => setStep((value) => Math.min(value + 1, loadingSteps.length - 1)), 650);
    const result = await askQuestion("demo_sales_001", question);
    window.clearInterval(timer);
    setResponse(result);
    setLoading(false);
  }

  return (
    <AppShell>
      <PageHeader title="Ask Data" subtitle="Ask questions in plain English. AI creates the plan, then Pandas/NumPy computes the answer through the backend contract." />
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-5">
          <AskDataInput value={question} onChange={setQuestion} onSubmit={submit} loading={loading} />
          <div className="space-y-4">
            {!submitted && <EmptyState title="No question submitted yet" description="Try asking about top products, missing values, best regions, correlations, or trends." />}
            {submitted && <ChatMessage role="user">{submitted}</ChatMessage>}
            {loading && (
              <ChatMessage role="assistant">
                <div className="flex items-center gap-3">
                  <LoadingSpinner />
                  <span>{loadingSteps[step]}</span>
                </div>
              </ChatMessage>
            )}
            {response && <ChatMessage role="assistant">{response.shortAnswer}</ChatMessage>}
          </div>
        </div>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          {response ? <AnalysisResultCard response={response} /> : <EmptyState title="Computed answer will appear here" description="Results include an answer, table, chart, and transparent computation details." />}
        </motion.div>
      </div>
    </AppShell>
  );
}

export default function AskDataPage() {
  return (
    <Suspense fallback={null}>
      <AskDataContent />
    </Suspense>
  );
}
