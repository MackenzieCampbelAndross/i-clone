import React, { useState } from 'react'
import { Eye, EyeOff, KeyRound, Moon, Sun } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { DUMMY_CREDENTIALS } from '../data/mockData'
import { InstagramGlyph, InstagramWordmark } from './InstagramLogo'

export function LoginView() {
  const { login, signup, theme, toggleTheme } = useApp()
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [username, setUsername] = useState('')
  const [fullName, setFullName] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (mode === 'login') {
      const res = login(username, password)
      if (!res.ok) setError(res.error ?? 'Unable to sign in.')
    } else {
      const res = signup(username, fullName, password)
      if (!res.ok) setError(res.error ?? 'Unable to create account.')
    }
  }

  const handleQuickLogin = (demoUser: string, demoPass: string) => {
    setMode('login')
    setUsername(demoUser)
    setPassword(demoPass)
    setError(null)
    login(demoUser, demoPass)
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] flex flex-col">
      <div className="flex justify-end p-4">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--fg-secondary)] hover:bg-[var(--surface-hover)] transition-colors cursor-pointer"
        >
          {theme === 'dark' ? (
            <>
              <Sun className="size-3.5" aria-hidden="true" />
              Light mode
            </>
          ) : (
            <>
              <Moon className="size-3.5" aria-hidden="true" />
              Dark mode
            </>
          )}
        </button>
      </div>

      <main className="flex-1 flex items-center justify-center px-4 pb-12">
        <div className="w-full max-w-[880px] grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Left visual preview (desktop) */}
          <div className="hidden md:flex flex-col items-center justify-center">
            <div className="relative w-[320px] rounded-[36px] border-[6px] border-[var(--fg)]/90 bg-[var(--surface)] p-3 shadow-2xl">
              <div className="mx-auto mb-3 h-4 w-24 rounded-full bg-[var(--surface-subtle)]" />
              <div className="flex items-center justify-between px-2 pb-2.5 border-b border-[var(--border)]">
                <InstagramWordmark className="text-base" />
                <InstagramGlyph className="size-4 text-[var(--fg)]" />
              </div>
              <div className="mt-2.5 rounded-xl overflow-hidden border border-[var(--border)]">
                <img
                  src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=640&q=80"
                  alt="Curated architectural light"
                  className="w-full h-56 object-cover"
                />
                <div className="p-3 bg-[var(--surface)]">
                  <div className="flex items-center gap-2">
                    <span className="size-6 rounded-full story-ring p-[1.5px] inline-flex">
                      <img
                        src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80"
                        alt="Maya Lin"
                        className="size-full rounded-full object-cover"
                      />
                    </span>
                    <span className="text-xs font-semibold">maya.lin</span>
                    <span className="text-[11px] text-[var(--muted)] ml-auto">Kyoto</span>
                  </div>
                  <p className="mt-1.5 text-xs text-[var(--fg-secondary)] line-clamp-2">
                    Morning light cutting across the courtyard concrete.
                  </p>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-1.5">
                <img
                  src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=240&q=80"
                  alt="Dolomites"
                  className="h-16 w-full rounded-md object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=240&q=80"
                  alt="Design lamp"
                  className="h-16 w-full rounded-md object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=240&q=80"
                  alt="Shinjuku neon"
                  className="h-16 w-full rounded-md object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Auth Column */}
          <div className="w-full max-w-[380px] mx-auto space-y-3">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-7 py-8">
              <div className="flex flex-col items-center text-center mb-6">
                <div className="mb-2 inline-flex items-center justify-center size-11 rounded-xl bg-[var(--surface-subtle)]">
                  <InstagramGlyph className="size-6" />
                </div>
                <InstagramWordmark className="text-3xl" />
                <p className="mt-1.5 text-xs text-[var(--muted)]">
                  {mode === 'login'
                    ? 'Sign in to see photos and stories from your circle.'
                    : 'Create a local account to share photos and stories.'}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3" noValidate>
                <div>
                  <label htmlFor="auth-username" className="sr-only">
                    Username
                  </label>
                  <input
                    id="auth-username"
                    type="text"
                    autoComplete="username"
                    placeholder="Username (e.g. alex.rivera)"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--border-strong)] focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  />
                </div>

                {mode === 'signup' && (
                  <div>
                    <label htmlFor="auth-fullname" className="sr-only">
                      Full name
                    </label>
                    <input
                      id="auth-fullname"
                      type="text"
                      autoComplete="name"
                      placeholder="Full Name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--border-strong)] focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    />
                  </div>
                )}

                <div className="relative">
                  <label htmlFor="auth-password" className="sr-only">
                    Password
                  </label>
                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 pr-10 text-sm text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--border-strong)] focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--fg)] p-1 cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="size-4" aria-hidden="true" />
                    ) : (
                      <Eye className="size-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="text-xs text-[var(--like)] font-medium bg-[var(--like)]/10 border border-[var(--like)]/20 rounded-lg px-3 py-2"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] active:scale-[0.98] text-[var(--accent-fg)] font-semibold text-sm py-2.5 transition-all cursor-pointer"
                >
                  {mode === 'login' ? 'Log in' : 'Sign up'}
                </button>
              </form>

              <div className="my-5 flex items-center gap-3">
                <div className="h-px flex-1 bg-[var(--border)]" />
                <span className="text-[11px] font-semibold text-[var(--muted)]">OR</span>
                <div className="h-px flex-1 bg-[var(--border)]" />
              </div>

              <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-3">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--fg)] mb-2">
                  <KeyRound className="size-3.5 text-[var(--accent)]" aria-hidden="true" />
                  Dummy Credentials (No Database)
                </div>
                <p className="text-[11px] text-[var(--muted)] mb-2.5">
                  Click any account to sign in instantly, or use password{' '}
                  <code className="px-1 py-0.5 rounded bg-[var(--surface)] border border-[var(--border)] font-mono text-[10px]">
                    password123
                  </code>
                  .
                </p>
                <div className="space-y-1.5">
                  {DUMMY_CREDENTIALS.map((cred) => (
                    <button
                      key={cred.username}
                      type="button"
                      onClick={() => handleQuickLogin(cred.username, cred.password)}
                      className="w-full flex items-center justify-between rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-left text-xs hover:border-[var(--accent)] transition-colors cursor-pointer"
                    >
                      <span className="font-medium text-[var(--fg)]">@{cred.username}</span>
                      <span className="text-[11px] text-[var(--accent)] font-medium">
                        Quick sign in
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-4 text-center text-sm">
              {mode === 'login' ? (
                <span>
                  Don&apos;t have an account?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('signup')
                      setError(null)
                    }}
                    className="font-semibold text-[var(--accent)] hover:underline cursor-pointer"
                  >
                    Sign up
                  </button>
                </span>
              ) : (
                <span>
                  Have an account?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('login')
                      setError(null)
                    }}
                    className="font-semibold text-[var(--accent)] hover:underline cursor-pointer"
                  >
                    Log in
                  </button>
                </span>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
