import { TrustBadge } from "@/components/shared/TrustBadge";

export function PageHeader({
  title,
  subtitle,
  action
}: {
  title: string;
  subtitle: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
      <div>
        <TrustBadge label="AI plans. Pandas calculates." />
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-navy md:text-4xl">{title}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600 md:text-base">{subtitle}</p>
      </div>
      {action}
    </div>
  );
}
