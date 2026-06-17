export function ProductSkeleton() {
  return (
    <div className="bg-surface border border-border rounded-[32px] overflow-hidden flex flex-col h-full animate-pulse">
      <div className="h-48 bg-border/50" />
      <div className="p-6 space-y-6 flex-1">
        <div className="space-y-2">
          <div className="h-6 bg-border/50 rounded-lg w-3/4" />
          <div className="h-8 bg-border/50 rounded-lg w-1/2" />
        </div>
        <div className="h-12 bg-border/50 rounded-2xl w-full" />
        <div className="space-y-3">
          <div className="h-4 bg-border/50 rounded-lg w-1/4" />
          <div className="space-y-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-4 bg-border/50 rounded-lg w-full" />
            ))}
          </div>
        </div>
        <div className="pt-4 border-t border-border flex justify-between items-center">
          <div className="h-6 bg-border/50 rounded-lg w-1/3" />
          <div className="w-10 h-10 bg-border/50 rounded-full" />
        </div>
      </div>
    </div>
  )
}
