export function StatCardSkeleton() {
  return (
    <div className="bg-surface border border-border rounded-xl p-5 flex flex-col gap-4">
      <div className="skeleton h-11 w-11 rounded-lg" />
      <div className="flex flex-col gap-2">
        <div className="skeleton h-6 w-20 rounded" />
        <div className="skeleton h-3 w-28 rounded" />
      </div>
    </div>
  );
}

export function TableSkeleton({ rows = 6 }) {
  return (
    <div className="bg-surface border border-border rounded-xl overflow-hidden">
      <div className="p-4 border-b border-border">
        <div className="skeleton h-9 w-64 rounded-lg" />
      </div>
      <div className="p-4 flex flex-col gap-4">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="skeleton h-10 w-full rounded-lg" />
        ))}
      </div>
    </div>
  );
}

export function ChartSkeleton() {
  return (
    <div className="bg-surface border border-border rounded-xl p-5">
      <div className="skeleton h-4 w-32 rounded mb-6" />
      <div className="skeleton h-56 w-full rounded-lg" />
    </div>
  );
}
