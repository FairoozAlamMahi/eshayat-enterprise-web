export default function Loading() {
  return (
    <div className="wrap animate-pulse pt-[10px]" aria-hidden="true">
      <div className="card h-[190px]" />
      <div className="mt-5 grid grid-cols-2 gap-[10px] sm:gap-5 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="card p-[15px]">
            <div className="aspect-square rounded-lg bg-page" />
            <div className="mx-auto mt-4 h-4 w-3/4 rounded bg-page" />
            <div className="mx-auto mt-3 h-4 w-1/3 rounded bg-page" />
            <div className="mt-4 h-10 rounded-btn bg-page" />
          </div>
        ))}
      </div>
    </div>
  );
}
