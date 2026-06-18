import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-violet-50 flex items-center justify-center px-4">
      <div className="max-w-xl text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-600 mb-6">
          <span className="text-white text-3xl font-bold">G</span>
        </div>
        <h1 className="text-4xl font-semibold text-gray-900 mb-3">GrowIn</h1>
        <p className="text-gray-500 mb-2 tracking-wide text-sm">BUILD · CONNECT · SHARE · GROW</p>
        <p className="text-gray-600 mt-6 mb-8 leading-relaxed">
          The fresher's platform to build real experience, find collaborators,
          and showcase proof of work — so you can finally get hired.
        </p>
        <Link
          href="/auth/login"
          className="inline-block bg-indigo-600 text-white rounded-xl px-8 py-3.5 text-sm font-medium hover:bg-indigo-700 transition"
        >
          Get Started →
        </Link>
      </div>
    </div>
  )
}
