export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16">
      <div className="animate-pulse space-y-6">
        <div className="bg-muted h-64 rounded-2xl" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-muted h-72 rounded-xl" />
          ))}
        </div>
      </div>
    </div>
  );
}
