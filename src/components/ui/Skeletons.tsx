export function CardSkeleton() {
  return (
    <div className="bg-bg-2 border border-[rgba(255,255,255,0.07)] rounded-2xl p-6 flex flex-col gap-4">
      <div className="flex gap-3 items-start">
        <div className="skeleton w-11 h-11 rounded-full flex-shrink-0" />
        <div className="flex-1 flex flex-col gap-2">
          <div className="skeleton h-4 w-3/5" />
          <div className="skeleton h-3 w-4/5" />
        </div>
        <div className="skeleton w-10 h-10 rounded-full" />
      </div>
      <div className="skeleton h-3 w-2/5" />
      <div className="flex gap-1.5 flex-wrap">
        {[70, 55, 65, 50].map((w, i) => (
          <div key={i} className="skeleton h-6 rounded-full" style={{ width: w }} />
        ))}
      </div>
      <div className="flex gap-2 pt-1">
        <div className="skeleton h-8 flex-1 rounded-lg" />
        <div className="skeleton h-8 w-24 rounded-lg" />
      </div>
    </div>
  );
}

export function ProfileSkeleton() {
  return (
    <div className="flex flex-col gap-5 max-w-3xl mx-auto px-5">
      <div className="skeleton h-48 rounded-2xl" />
      <div className="skeleton h-36 rounded-2xl" />
      <div className="skeleton h-52 rounded-2xl" />
    </div>
  );
}
