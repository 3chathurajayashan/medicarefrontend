import { useEffect, useState } from 'react'
import { api } from '../lib/api'
import { formatApiError } from '../lib/formatApiError'
import { Alert, Badge, Button, Card, Input, Label } from '../ui/primitives'

type DoctorProfile = {
  id: number
  userId: number
  fullName: string
  registrationNo: string
  specialization: string
  documentsUrl?: string | null
  status: 'PENDING' | 'VERIFIED' | 'REJECTED'
  updatedAt: string
  rejectionReason?: string | null
}

export function AdminDoctorsPage() {
  const [rows, setRows] = useState<DoctorProfile[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [rejectReason, setRejectReason] = useState<Record<number, string>>({})

  async function load() {
    setLoading(true)
    setError(null)
    try {
      const res = await api.get<DoctorProfile[]>('/admin/doctors/pending')
      setRows(res.data)
    } catch (err: any) {
      setError(formatApiError(err, 'Failed to load pending doctors'))
    } finally {
      setLoading(false)
    }
  }

  async function approve(id: number) {
    setError(null)
    try {
      await api.post(`/admin/doctors/${id}/approve`)
      await load()
    } catch (err: any) {
      setError(formatApiError(err, 'Approve failed'))
    }
  }

  async function reject(id: number) {
    setError(null)
    try {
      await api.post(`/admin/doctors/${id}/reject`, { reason: (rejectReason[id] ?? '').trim() || 'Not specified' })
      await load()
    } catch (err: any) {
      setError(formatApiError(err, 'Reject failed'))
    }
  }

  useEffect(() => {
    void load()
  }, [])

  return (
    <div className="max-w-6xl mx-auto space-y-8 py-8 px-4 sm:px-6 antialiased">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-[#1d1d1f]">Doctor Verification</h1>
          <p className="mt-1 text-[#86868b] text-sm">Review and manage professional credentials.</p>
        </div>
        <Button 
          variant="secondary" 
          onClick={load} 
          disabled={loading}
          className="rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[#0071e3] font-medium px-6 border-none transition-all"
        >
          {loading ? 'Updating...' : 'Refresh Queue'}
        </Button>
      </div>

      {error && (
        <div className="animate-in fade-in slide-in-from-top-2">
          <Alert tone="error" className="rounded-2xl border-none bg-red-50 text-red-600 shadow-sm">
            {error}
          </Alert>
        </div>
      )}

      {/* Main Content Area */}
      <div className="bg-white rounded-[20px] border border-[#d2d2d7]/50 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#f5f5f7]">
                <th className="px-6 py-4 text-[11px] font-semibold uppercase tracking-wider text-[#86868b]">Professional</th>
                <th className="px-6 py-4 text-[11px] font-semibold uppercase tracking-wider text-[#86868b]">Specialization</th>
                <th className="px-6 py-4 text-[11px] font-semibold uppercase tracking-wider text-[#86868b]">Credentials</th>
                <th className="px-6 py-4 text-[11px] font-semibold uppercase tracking-wider text-[#86868b]">Status</th>
                <th className="px-6 py-4 text-[11px] font-semibold uppercase tracking-wider text-[#86868b] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f5f5f7]">
              {rows.map((d) => (
                <tr key={d.id} className="group hover:bg-[#f5f5f7]/50 transition-colors">
                  <td className="px-6 py-5">
                    <div className="font-semibold text-[#1d1d1f]">{d.fullName}</div>
                    <div className="text-[11px] text-[#86868b] mt-0.5">ID: {d.userId} • Reg: {d.registrationNo}</div>
                  </td>
                  <td className="px-6 py-5 text-[#424245]">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                      {d.specialization}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    {d.documentsUrl ? (
                      <a 
                        className="text-xs font-medium text-[#0066cc] hover:underline inline-flex items-center gap-1" 
                        href={d.documentsUrl} 
                        target="_blank" 
                        rel="noreferrer"
                      >
                        View Folder
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                      </a>
                    ) : (
                      <span className="text-xs text-[#d2d2d7]">No docs</span>
                    )}
                  </td>
                  <td className="px-6 py-5">
                    <Badge className="bg-[#e8e8ed] text-[#1d1d1f] border-none font-medium px-3 py-1 rounded-full text-[10px]">
                      {d.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col items-end gap-3">
                      <div className="flex gap-2">
                        <button 
                          onClick={() => approve(d.id)}
                          className="text-xs font-semibold text-[#0071e3] hover:bg-[#0071e3] hover:text-white px-4 py-1.5 rounded-full transition-all border border-[#0071e3]"
                        >
                          Approve
                        </button>
                        <button 
                          onClick={() => reject(d.id)}
                          className="text-xs font-semibold text-red-500 hover:bg-red-500 hover:text-white px-4 py-1.5 rounded-full transition-all border border-red-500"
                        >
                          Reject
                        </button>
                      </div>
                      <div className="w-full max-w-[200px]">
                        <input
                          className="w-full text-[11px] bg-[#f5f5f7] border-none rounded-lg px-3 py-2 focus:ring-1 focus:ring-blue-400 outline-none transition-all placeholder:text-[#b6b6bb]"
                          value={rejectReason[d.id] ?? ''}
                          onChange={(e) => setRejectReason((prev) => ({ ...prev, [d.id]: e.target.value }))}
                          placeholder="Note for rejection..."
                        />
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center">
                    <div className="flex flex-col items-center justify-center space-y-2">
                      <div className="w-12 h-12 bg-[#f5f5f7] rounded-full flex items-center justify-center">
                        <svg className="w-6 h-6 text-[#d2d2d7]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                      </div>
                      <p className="text-[#86868b] text-sm font-medium">All caught up. No pending requests.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}