export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-slate-900 text-white">
      <h1 className="text-4xl font-bold tracking-tight">
        Sovereigns eFootball League
      </h1>
      <p className="mt-4 text-xl text-slate-400">
        Tournament Management & Player Statistics
      </p>
      <div className="mt-10">
        <a href="/dashboard" className="px-6 py-3 bg-blue-600 rounded-lg font-semibold hover:bg-blue-700 transition">
          Go to Captain's Dashboard
        </a>
      </div>
    </main>
  );
}