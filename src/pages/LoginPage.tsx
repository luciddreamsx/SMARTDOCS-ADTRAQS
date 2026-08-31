import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import gingoogSeal from '../assets/gingoog-seal.png'

const externalSystems = [
  "City Treasurer's Office",
  'City Budget Office',
  "City Accountant's Office",
  'Processor View',
]

type LoginPageProps = {
  onSignup: () => void
  onLogin: (email: string, password: string) => boolean
  signupMessage: string
  onExternalSystem: () => void
  onBudgetOffice: () => void
  onAccountingOffice: () => void
  onProcessorView: () => void
}

function LoginPage({ onSignup, onLogin, signupMessage, onExternalSystem, onBudgetOffice, onAccountingOffice, onProcessorView }: LoginPageProps) {
  const [showPassword, setShowPassword] = useState(false)

  function submitLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const success = onLogin(String(formData.get('email')), String(formData.get('password')))
    event.currentTarget.querySelector('[data-error]')?.classList.toggle('hidden', success)
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 50% 42%, #10183a 0%, #070c1c 48%, #03050e 100%)',
        }}
      />

      <div className="relative z-10 flex w-full max-w-[420px] flex-col items-center">
        <section className="w-full rounded-2xl border border-[#243056] bg-[#0b1228]/95 px-8 pb-6 pt-8 shadow-card">
          <div className="mb-7 flex flex-col items-center text-center">
            <a href="https://gingoog.gov.ph/city-profile/" target="_blank" rel="noopener noreferrer">
              <img
                src={gingoogSeal}
                alt="Gingoog City official seal"
                className="mb-4 h-[88px] w-[88px] rounded-full object-contain hover:opacity-80 transition-opacity"
              />
            </a>
            <h1 className="text-[28px] font-extrabold tracking-[0.08em] text-white">
              SMART DOCS
            </h1>
            <p className="mt-1 text-[13px] font-medium text-[#8b95b2]">
              Document Tracking and Routing System
            </p>
          </div>

          <form
            className="flex flex-col gap-4"
            onSubmit={submitLogin}
          >
            <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-medium text-[#c5cbe0]">
                Username or Email Address
              </span>
              <input
                type="text"
                name="email"
                autoComplete="username"
                placeholder="Enter your username or email"
                className="h-11 rounded-lg border border-[#1e2748] bg-[#12182f] px-3.5 text-sm text-white outline-none placeholder:text-[#6b7390] focus:border-brand"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="flex items-center justify-between text-[13px] font-medium text-[#c5cbe0]">
                Password
                <a
                  href="#forgot-password"
                  className="text-[12px] font-normal text-[#9aa3bf] hover:text-white"
                >
                  Forgot Password?
                </a>
              </span>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  className="h-11 w-full rounded-lg border border-[#1e2748] bg-[#12182f] px-3.5 pr-11 text-sm text-white outline-none placeholder:text-[#6b7390] focus:border-brand"
                />
                <button
                  type="button"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((visible) => !visible)}
                  className="absolute inset-y-0 right-0 px-3 text-[#8b95b2] hover:text-white"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </label>

            <button
              type="submit"
              className="mt-1 h-11 rounded-lg bg-brand text-[15px] font-semibold text-white transition-colors hover:bg-brandHover"
            >
              Login
            </button>
            <p data-error className="hidden text-center text-xs text-red-300">
              Invalid email or password. Try admin / admin.
            </p>
          </form>

          {signupMessage && (
            <p className="mt-4 rounded-lg border border-emerald-800 bg-emerald-950/40 px-3 py-2 text-center text-xs text-emerald-300">
              {signupMessage}
            </p>
          )}

          <p className="mt-5 text-center text-[13px] text-[#9aa3bf]">
            No account?{' '}
            <button
              type="button"
              onClick={onSignup}
              className="font-semibold text-white hover:underline"
            >
              Sign Up
            </button>
          </p>

          <p className="mt-5 text-center text-[11px] text-[#6d7694]">
            tip: type{' '}
            <span className="text-[#8b7dff]">&quot;admin&quot;</span> → Admin role ·{' '}
            <span className="text-[#8b7dff]">&quot;staff&quot;</span> → Staff role
          </p>
        </section>

        <div className="mt-8 flex w-full items-center gap-3">
          <span className="h-px flex-1 bg-[#2a3354]" />
          <span className="text-[13px] text-[#8b95b2]">External Systems</span>
          <span className="h-px flex-1 bg-[#2a3354]" />
        </div>

        <div className="mt-4 grid w-full grid-cols-2 gap-3">
          {externalSystems.map((label, index) => (
            <button
              key={label}
              type="button"
              className="h-11 rounded-lg border border-[#2a3558] bg-[#0d142c] px-2 text-[13px] font-medium text-[#d5d9e8] transition-colors hover:border-[#3d4a75] hover:bg-[#121a36]"
              onClick={index === 0 ? onExternalSystem : index === 1 ? onBudgetOffice : index === 2 ? onAccountingOffice : index === 3 ? onProcessorView : undefined}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </main>
  )
}

export default LoginPage
