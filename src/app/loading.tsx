export default function Loading() {
  return (
    <div className="min-h-[70svh] bg-paper pt-28">
      <div className="container-page py-12">
        <div className="h-3 w-28 animate-pulse rounded-full bg-mist-200" />
        <div className="mt-5 h-10 w-3/4 max-w-2xl animate-pulse rounded-lg bg-mist-200" />
        <div className="mt-3 h-4 w-full max-w-xl animate-pulse rounded bg-mist-100" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-72 animate-pulse rounded-2xl border border-mist-200 bg-white"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
