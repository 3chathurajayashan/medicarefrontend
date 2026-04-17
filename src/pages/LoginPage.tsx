import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { formatApiError } from '../lib/formatApiError'
import { Alert, Button, Card, Input, Label } from '../ui/primitives'

export function LoginPage() {
  const { login } = useAuth()
  const nav = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await login(email.trim(), password)
      nav('/app')
    } catch (err: any) {
      setError(formatApiError(err, 'Login failed'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen bg-white font-sans antialiased">
      {/* Left Side: Branding/Imagery (50%) */}
      <div className="hidden w-1/2 flex-col justify-between bg-[#f5f5f7] p-12 lg:flex">
        <div className="text-[21px] font-semibold tracking-tight text-[#1d1d1f]">
          Medicare Lanka
        </div>
        <div className="max-w-md">
          <h2 className="text-[48px] font-semibold leading-tight tracking-tight text-[#1d1d1f]">
            One account for <br /> everything MediLink.
          </h2>
          <p className="mt-6 text-[19px] text-[#6e6e73]">
            Access all your healthcare services, records, and appointments with a single secure sign-in.
          </p>
        </div>
        <div className="text-[12px] text-[#86868b]">
          Copyright © 2026 Medicare Lanka. All rights reserved.
        </div>
      </div>

      {/* Right Side: Sign-In Form (50%) */}
      <div className="flex w-full flex-col items-center justify-center px-8 lg:w-1/2">
        <div className="w-full max-w-[360px]">
          {/* Mobile-only Branding */}
          <div className="mb-8 text-center lg:hidden">
            <div className="text-[21px] font-semibold text-[#1d1d1f]">MediLink LK</div>
          </div>

          <div className="mb-10">
            <h1 className="text-[28px] font-semibold tracking-tight text-[#1d1d1f] lg:text-[32px]">
              Sign In
            </h1>
          </div>

          <form className="space-y-4" onSubmit={onSubmit}>
            <div className="space-y-3">
              <div>
                <Input 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  placeholder="Email" 
                  required 
                  className="h-[52px] w-full rounded-xl border-[#d2d2d7] px-4 text-[17px] outline-none transition focus:border-[#0066cc] focus:ring-1 focus:ring-[#0066cc]"
                />
              </div>
              <div>
                <Input 
                  type="password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  placeholder="Password" 
                  required 
                  className="h-[52px] w-full rounded-xl border-[#d2d2d7] px-4 text-[17px] outline-none transition focus:border-[#0066cc] focus:ring-1 focus:ring-[#0066cc]"
                />
              </div>
            </div>

            {error && (
              <div className="mt-4 rounded-lg bg-[#fff1f1] p-3 text-center text-[14px] text-[#b64e4e]">
                {error}
              </div>
            )}

            <div className="pt-6">
             <Button 
  type="submit" 
  className="flex h-[44px] w-full items-center justify-center rounded-full bg-blue-600 text-[17px] font-medium text-white transition hover:bg-blue-700 disabled:opacity-50"
  disabled={loading}
>
  {loading ? 'Signing in…' : 'Sign In'}
</Button>
            </div>
          </form>

          <div className="mt-8 flex flex-col space-y-4 border-t border-[#d2d2d7] pt-8 text-center text-[14px]">
            <div className="text-[#6e6e73]">
              Don’t have an account?{' '}
              <Link to="/register" className="font-medium text-[#0066cc] hover:underline">
                Create yours now.
              </Link>
            </div>
            <Link to="/" className="text-[#86868b] hover:underline">
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}