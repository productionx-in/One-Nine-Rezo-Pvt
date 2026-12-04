export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl animate-pulse space-y-6" aria-busy="true" aria-label="Loading">
      <div className="h-44 rounded-3xl bg-black/[0.06]" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-28 rounded-2xl bg-black/[0.05]" />
        ))}
      </div>
      <div className="h-64 rounded-2xl bg-black/[0.05]" />
    </div>
  );
}
