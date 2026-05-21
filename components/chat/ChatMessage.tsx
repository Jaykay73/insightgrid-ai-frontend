import { Bot, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";

export function ChatMessage({ role, children }: { role: "user" | "assistant"; children: React.ReactNode }) {
  const user = role === "user";
  return (
    <div className={cn("flex gap-3", user && "justify-end")}>
      {!user && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-primary">
          <Bot className="h-4 w-4" />
        </div>
      )}
      <div className={cn("max-w-2xl rounded-3xl px-5 py-4 text-sm leading-6", user ? "bg-primary text-white" : "border border-line bg-white text-slate-700 shadow-soft")}>
        {children}
      </div>
      {user && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-slate-600">
          <UserRound className="h-4 w-4" />
        </div>
      )}
    </div>
  );
}
