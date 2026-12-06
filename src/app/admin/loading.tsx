export default function AdminLoading() {
  return (
    <main className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-7xl animate-pulse">
        <div className="h-8 w-56 rounded bg-slate-200" />
        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="h-32 rounded-2xl bg-white shadow-sm" />
          ))}
        </div>
        <div className="mt-6 h-80 rounded-2xl bg-white shadow-sm" />
      </div>
    </main>
  );
}
