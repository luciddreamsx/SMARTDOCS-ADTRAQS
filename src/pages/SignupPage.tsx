import type { Account } from '../App'
import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import gingoogSeal from '../assets/gingoog-seal.png'

type SignupPageProps = {
  onLogin: () => void
  onSignup: (account: Account) => boolean
}

function SignupPage({ onLogin, onSignup }: SignupPageProps) {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [signupError, setSignupError] = useState('')

  function submitSignup(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSignupError('')
    const formData = new FormData(event.currentTarget)
    const password = String(formData.get('password'))
    if (password !== String(formData.get('confirmPassword'))) {
      alert('Passwords do not match.')
      return
    }

    const position = String(formData.get('position'))
    const created = onSignup({
      fullName: String(formData.get('fullName')),
      username: String(formData.get('username')),
      email: String(formData.get('email')),
      password,
      position,
      office: String(formData.get('office')),
      role: position.toLowerCase().includes('admin') ? 'Admin' : 'Staff',
    })
    if (!created) {
      setSignupError('Username or email already exists. Please use a different one.')
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 76% 65% at 50% 45%, #10183a 0%, #070c1c 50%, #03050e 100%)',
        }}
      />

      <section className="relative z-10 w-full max-w-[876px] rounded-2xl border border-[#243056] bg-[#0b1228]/95 px-6 pb-8 pt-9 shadow-card sm:px-10">
        <div className="mb-9 flex flex-col items-center text-center">
          <a href="https://gingoog.gov.ph/city-profile/" target="_blank" rel="noopener noreferrer">
            <img
              src={gingoogSeal}
              alt="Gingoog City official seal"
              className="mb-4 h-[112px] w-[112px] rounded-full object-contain hover:opacity-80 transition-opacity"
            />
          </a>
          <h1 className="text-[28px] font-extrabold tracking-[0.08em] text-white">
            SMART DOCS
          </h1>
        </div>

        <form className="grid gap-4" onSubmit={submitSignup}>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Full Name" name="fullName" placeholder="Enter full name" />
            <Field label="Email Address" name="email" type="email" placeholder="Enter email address" />
            <Field label="Position / Desk" name="position" placeholder="Enter your position" />
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-medium text-[#c5cbe0]">Office / Department</span>
              <select
                name="office"
                defaultValue=""
                className="h-12 rounded-lg border border-[#2a3558] bg-[#141a33] px-3.5 text-sm text-[#9ba3ba] outline-none focus:border-brand"
              >
                <option value="" disabled>Select Office</option>
                <option>CHO</option>
                <option>CMO</option>
                <option>PNP</option>
                <option>CTO</option>
                <option>CEO</option>
                <option>RTC</option>
                <option>CSWD</option>
              </select>
            </label>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <Field label="Username" name="username" placeholder="Create username" />
            <PasswordField label="Password" name="password" visible={showPassword} onToggle={() => setShowPassword((visible) => !visible)} placeholder="Create a password" />
            <PasswordField label="Confirm Password" name="confirmPassword" visible={showConfirmPassword} onToggle={() => setShowConfirmPassword((visible) => !visible)} placeholder="Confirm your password" />
          </div>

          <label className="mt-1 flex items-center gap-2 text-[13px] font-medium text-[#c5cbe0]">
            <input type="checkbox" required className="h-5 w-5 accent-brand" />
            <span>
              I agree to the <a href="#terms" className="font-semibold text-white underline">Terms of Service</a> and{' '}
              <a href="#privacy" className="font-semibold text-white underline">Privacy Policy</a>
            </span>
          </label>

          <button
            type="submit"
            className="h-13 mt-1 rounded-lg bg-brand py-3 text-[15px] font-semibold text-white transition-colors hover:bg-brandHover"
          >
            Sign Up
          </button>
          {signupError && <p className="text-center text-xs text-red-300">{signupError}</p>}
        </form>

        <p className="mt-6 text-center text-[14px] text-[#9aa3bf]">
          Already have an account?{' '}
          <button type="button" onClick={onLogin} className="font-semibold text-white hover:underline">
            Login
          </button>
        </p>
      </section>
    </main>
  )
}

type FieldProps = {
  label: string
  name: string
  placeholder: string
  type?: string
}

function Field({ label, name, placeholder, type = 'text' }: FieldProps) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[13px] font-medium text-[#c5cbe0]">{label}</span>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        className="h-12 rounded-lg border border-[#2a3558] bg-[#141a33] px-3.5 text-sm text-white outline-none placeholder:text-[#8b91a6] focus:border-brand"
      />
    </label>
  )
}

function PasswordField({ label, name, placeholder, visible, onToggle }: FieldProps & { visible: boolean; onToggle: () => void }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[13px] font-medium text-[#c5cbe0]">{label}</span>
      <div className="relative">
        <input
          type={visible ? 'text' : 'password'}
          name={name}
          placeholder={placeholder}
          className="h-12 w-full rounded-lg border border-[#2a3558] bg-[#141a33] px-3.5 pr-11 text-sm text-white outline-none placeholder:text-[#8b91a6] focus:border-brand"
        />
        <button type="button" aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`} onClick={onToggle} className="absolute inset-y-0 right-0 px-3 text-[#8b95b2] hover:text-white">
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </label>
  )
}

export default SignupPage