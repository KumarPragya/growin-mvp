import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import SignOutButton from '@/components/SignOutButton'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  if (!profile?.onboarding_complete) {
    redirect('/onboarding')
  }

  const scoreColor =
    profile.grow_score >= 700 ? 'text-green-600' :
    profile.grow_score >= 500 ? 'text-amber-600' : 'text-red-600'

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top nav */}
      <nav className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
            <span className="text-white text-sm font-bold">G</span>
          </div>
          <span className="font-semibold text-gray-900">GrowIn</span>
        </div>
        <SignOutButton />
      </nav>

      <div className="max-w-3xl mx-auto px-4 py-10">
        {/* Profile card */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center text-2xl font-semibold text-indigo-700">
                {profile.full_name?.charAt(0).toUpperCase() || '?'}
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">{profile.full_name}</h1>
                <span className="inline-block mt-1 text-xs font-medium px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700">
                  {profile.expertise}
                </span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-400 mb-1">GrowScore</p>
              <p className={`text-2xl font-semibold ${scoreColor}`}>{profile.grow_score}</p>
            </div>
          </div>

          {profile.bio && (
            <p className="text-sm text-gray-600 mt-5 leading-relaxed">{profile.bio}</p>
          )}

          {profile.skills?.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-5">
              {profile.skills.map((skill: string) => (
                <span
                  key={skill}
                  className="text-xs font-medium px-3 py-1.5 rounded-full bg-gray-100 text-gray-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          )}

          {profile.github_url && (
            <a
              href={profile.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-indigo-600 hover:text-indigo-700 mt-5"
            >
              View GitHub →
            </a>
          )}
        </div>

        {/* Empty states for upcoming modules */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
          <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-6 text-center">
            <p className="text-sm font-medium text-gray-900 mb-1">🤝 Collaborations</p>
            <p className="text-xs text-gray-400">Coming up next — post and join projects</p>
          </div>
          <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-6 text-center">
            <p className="text-sm font-medium text-gray-900 mb-1">📁 Portfolio</p>
            <p className="text-xs text-gray-400">GitHub projects will show up here</p>
          </div>
        </div>
      </div>
    </div>
  )
}
