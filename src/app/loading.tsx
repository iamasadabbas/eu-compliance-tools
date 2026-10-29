export default function RootLoading() {
  return (
    <main className="mx-auto min-h-[60vh] w-full max-w-7xl px-4 py-10 md:px-6">
      <div className="animate-pulse space-y-4">
        <div className="h-8 w-2/3 rounded bg-slate-800" />
        <div className="h-4 w-1/2 rounded bg-slate-800" />
        <div className="h-64 rounded-2xl bg-slate-900/70" />
      </div>
    </main>
  );
}
