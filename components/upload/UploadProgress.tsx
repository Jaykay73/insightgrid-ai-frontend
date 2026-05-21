export function UploadProgress({ progress }: { progress: number }) {
  return (
    <div className="mt-5 rounded-2xl bg-slate-50 p-4">
      <div className="flex items-center justify-between text-sm font-semibold text-slate-700">
        <span>Uploading and profiling dataset</span>
        <span>{progress}%</span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-blue-100">
        <div className="h-full rounded-full bg-primary transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
