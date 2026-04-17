import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { formatApiError } from '../lib/formatApiError'
import { Alert, Button, Card, Input, Label, Select } from '../ui/primitives'

type Role = 'PATIENT' | 'DOCTOR' | 'ADMIN'

export function RegisterPage() {
  const { register } = useAuth()
  const nav = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<Role>('PATIENT')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await register(email.trim(), password, role)
      nav(role === 'DOCTOR' ? '/app/doctor/profile' : role === 'ADMIN' ? '/app/admin/doctors' : '/app')
    } catch (err: any) {
      setError(formatApiError(err, 'Registration failed'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen bg-white font-sans antialiased">
      {/* LEFT SIDE: Apple-style Hero Branding */}
      <div className="hidden w-1/2 flex-col justify-between bg-[#f5f5f7] p-12 lg:flex">
        <div className="text-xl font-semibold tracking-tight text-[#1d1d1f]">
          Medicare <span className="text-blue-600">Lanka</span>
        </div>
        
        <div className="max-w-md">
          <h1 className="mb-6 text-5xl font-semibold tracking-tight text-[#1d1d1f]">
            Health tech, <br />
            designed for you.
          </h1>
          <p className="text-lg text-[#86868b]">
            Join the modern ecosystem for healthcare management in Sri Lanka. 
            Secure, intuitive, and seamless.
          </p>
        </div>

        <div className="text-sm text-[#86868b]">
          © 2026 Medicare Lanka . All rights reserved.
        </div>
      </div>

      {/* RIGHT SIDE: Registration Form */}
      <div className="flex w-full flex-col justify-center px-6 py-12 lg:w-1/2 lg:px-24">
        <div className="mx-auto w-full max-w-[400px]">
          {/* Header Mobile / Tablet Only */}
          <div className="mb-10 lg:hidden">
             <div className="text-xl font-semibold text-[#1d1d1f]">MediLink LK</div>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-semibold tracking-tight text-[#1d1d1f]">Create Account</h2>
            <p className="mt-2 text-[#86868b]">Enter your details to get started.</p>
          </div>

          <form className="space-y-6" onSubmit={onSubmit}>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-[#1d1d1f]">Email Address</Label>
              <Input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                placeholder="name@example.com" 
                required 
                className="h-12 rounded-xl border-[#d2d2d7] bg-white px-4 transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-[#1d1d1f]">Password</Label>
              <Input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder="At least 8 characters" 
                required 
                className="h-12 rounded-xl border-[#d2d2d7] bg-white px-4 transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-[#1d1d1f]">Account Role</Label>
              <Select
                value={role}
                onChange={(e) => setRole(e.target.value as Role)}
                disabled={loading}
                className="h-12 w-full rounded-xl border-[#d2d2d7] bg-[#f5f5f7] px-4 transition-all focus:ring-2 focus:ring-blue-500"
              >
                <option value="PATIENT">Patient</option>
                <option value="DOCTOR">Doctor</option>
                <option value="ADMIN">Admin (demo)</option>
              </Select>
              <p className="mt-2 text-[11px] leading-relaxed text-[#86868b]">
                {role === 'DOCTOR' 
                  ? "Doctor accounts require manual verification by our administration team." 
                  : "Patient accounts gain immediate access to booking features."}
              </p>
            </div>

            {error && (
              <div className="animate-in fade-in slide-in-from-top-1">
                <Alert tone="error" className="rounded-xl border-none bg-red-50 text-red-600">
                  {error}
                </Alert>
              </div>
            )}

            <div className="pt-2">
              <Button 
                type="submit" 
                className="h-12 w-full rounded-full bg-[#0071e3] text-sm font-semibold text-white transition-opacity hover:opacity-90 active:scale-[0.98] disabled:bg-[#d2d2d7]" 
                disabled={loading}
              >
                {loading ? 'Creating account...' : 'Continue'}
              </Button>
            </div>
          </form>

          <div className="mt-10 space-y-4 text-center">
            <div className="text-sm text-[#86868b]">
              Already have an ID?{' '}
              <Link to="/login" className="font-medium text-[#0066cc] hover:underline">
                Sign in
              </Link>
            </div>
            
            <div>
              <Link to="/" className="text-xs text-[#86868b] transition-colors hover:text-[#1d1d1f]">
                Back to home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}