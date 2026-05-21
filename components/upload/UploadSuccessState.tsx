import { CheckCircle2 } from "lucide-react";

export function UploadSuccessState() {
  return (
    <div className="mt-5 flex items-center gap-3 rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
      <CheckCircle2 className="h-5 w-5" />
      Dataset loaded. Opening the workspace.
    </div>
  );
}
