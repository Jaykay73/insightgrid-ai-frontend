import { Siren } from "lucide-react";

export function WatchlistCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-2xl border border-red-100 bg-red-50 p-5">
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-white p-3 text-red-600">
          <Siren className="h-5 w-5" />
        </div>
        <div>
          <h3 className="font-semibold text-red-950">{title}</h3>
          <p className="mt-1 text-sm leading-6 text-red-800">{description}</p>
        </div>
      </div>
    </div>
  );
}
