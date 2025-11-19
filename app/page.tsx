export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 flex items-center justify-center">
      <div className="max-w-2xl text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Connected
        </h1>

        <p className="text-lg text-slate-300 mb-8">
          A platform for IB students to find verified tutors, IB graduates, and university counselors.
          Book sessions, match with study buddies, and get real IB support — all in one place.
        </p>

        <div className="flex items-center justify-center gap-4">
          <button className="px-6 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 transition font-medium">
            Find a Tutor
          </button>

        <button className="px-6 py-3 rounded-lg border border-slate-600 hover:border-slate-400 transition">
            Become a Tutor
          </button>
        </div>
      </div>
    </main>
  );
}
