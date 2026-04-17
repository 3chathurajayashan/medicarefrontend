import { useEffect, useMemo, useState } from 'react'
import { api } from '../lib/api'
import { formatApiError } from '../lib/formatApiError'
import { Badge, Button, Card } from '../ui/primitives'

type DoctorAppointmentRow = {
    id: number
    patientId: number
    doctorId: number
    slotTime: string
    status: 'PENDING_PAYMENT' | 'CONFIRMED' | 'CANCELLED'
    appoinmentApproval?: 'APPROVED' | 'DECLINED' | null
}

export function DoctorBookedAppointmentsCard() {
    const [doctorAppointments, setDoctorAppointments] = useState<DoctorAppointmentRow[]>([])
    const [doctorAppointmentsLoading, setDoctorAppointmentsLoading] = useState(false)
    const [doctorAppointmentsError, setDoctorAppointmentsError] = useState<string | null>(null)
    const [updatingAppointmentId, setUpdatingAppointmentId] = useState<number | null>(null)

    async function loadDoctorAppointments() {
        setDoctorAppointmentsError(null)
        setDoctorAppointmentsLoading(true)
        try {
            const res = await api.get<DoctorAppointmentRow[]>('/appointments/doctor/me')
            setDoctorAppointments(res.data ?? [])
        } catch (err: any) {
            const status = err?.response?.status
            if (status === 404) {
                setDoctorAppointments([])
                setDoctorAppointmentsError('Create your doctor profile first to view your appointments.')
                return
            }
            setDoctorAppointmentsError(formatApiError(err, 'Failed to load appointments'))
        } finally {
            setDoctorAppointmentsLoading(false)
        }
    }

    useEffect(() => {
        void loadDoctorAppointments()
    }, [])

    const pendingAppointments = useMemo(
        () => doctorAppointments.filter((a) => a.appoinmentApproval == null),
        [doctorAppointments],
    )

    async function updateApproval(appointmentId: number, appoinmentApproval: 'APPROVED' | 'DECLINED') {
        setDoctorAppointmentsError(null)
        setUpdatingAppointmentId(appointmentId)
        try {
            await api.put<DoctorAppointmentRow>(`/appointments/doctor/me/${appointmentId}/approval`, {
                appoinmentApproval,
            })
            setDoctorAppointments((prev) => prev.filter((a) => a.id !== appointmentId))
        } catch (err: any) {
            setDoctorAppointmentsError(formatApiError(err, 'Failed to update appointment approval'))
        } finally {
            setUpdatingAppointmentId(null)
        }
    }

    return (
        <div className="bg-white rounded-[24px] border border-[#d2d2d7]/40 shadow-sm overflow-hidden antialiased">
            {/* Header Section */}
            <div className="p-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#f5f5f7]">
                <div>
                    <h3 className="text-lg font-semibold tracking-tight text-[#1d1d1f]">Upcoming Requests</h3>
                    <p className="text-[13px] text-[#86868b] mt-0.5">Review and manage pending patient bookings.</p>
                </div>
                <button 
                    onClick={loadDoctorAppointments} 
                    disabled={doctorAppointmentsLoading}
                    className="text-[13px] font-medium text-[#0066cc] hover:opacity-70 disabled:opacity-40 transition-all flex items-center gap-1.5"
                >
                    {doctorAppointmentsLoading ? (
                        <span className="h-3 w-3 border-2 border-[#0066cc] border-t-transparent rounded-full animate-spin" />
                    ) : null}
                    Refresh Queue
                </button>
            </div>

            {doctorAppointmentsError && (
                <div className="mx-6 mt-4 p-4 rounded-xl bg-red-50 text-[13px] text-red-600 font-medium">
                    {doctorAppointmentsError}
                </div>
            )}

            <div className="overflow-x-auto px-2 pb-2">
                <table className="w-full text-left border-separate border-spacing-0">
                    <thead>
                        <tr>
                            <th className="px-4 py-3 text-[11px] font-semibold text-[#86868b] uppercase tracking-wider">Patient & ID</th>
                            <th className="px-4 py-3 text-[11px] font-semibold text-[#86868b] uppercase tracking-wider">Schedule</th>
                            <th className="px-4 py-3 text-[11px] font-semibold text-[#86868b] uppercase tracking-wider text-right">Decision</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#f5f5f7]">
                        {pendingAppointments.map((a) => (
                            <tr key={a.id} className="group transition-colors hover:bg-[#f5f5f7]/50">
                                <td className="px-4 py-4">
                                    <div className="text-[14px] font-semibold text-[#1d1d1f]">Patient #{a.patientId}</div>
                                    <div className="text-[11px] font-mono text-[#86868b] mt-0.5">REF: {a.id}</div>
                                </td>
                                <td className="px-4 py-4">
                                    <div className="text-[13px] text-[#424245]">
                                        {new Date(a.slotTime).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                    </div>
                                    <div className="text-[12px] text-[#86868b]">
                                        {new Date(a.slotTime).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                                    </div>
                                </td>
                                <td className="px-4 py-4 text-right">
                                    <div className="flex justify-end gap-2">
                                        <button
                                            onClick={() => updateApproval(a.id, 'APPROVED')}
                                            disabled={doctorAppointmentsLoading || updatingAppointmentId === a.id}
                                            className="h-8 px-4 rounded-full bg-[#0071e3] text-white text-[12px] font-semibold transition-transform active:scale-95 disabled:opacity-30"
                                        >
                                            {updatingAppointmentId === a.id ? '...' : 'Accept'}
                                        </button>
                                        <button
                                            onClick={() => updateApproval(a.id, 'DECLINED')}
                                            disabled={doctorAppointmentsLoading || updatingAppointmentId === a.id}
                                            className="h-8 px-4 rounded-full bg-[#f5f5f7] text-[#1d1d1f] text-[12px] font-semibold hover:bg-[#e8e8ed] transition-transform active:scale-95 disabled:opacity-30"
                                        >
                                            Decline
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {!doctorAppointmentsLoading && pendingAppointments.length === 0 && !doctorAppointmentsError && (
                    <div className="py-16 flex flex-col items-center justify-center text-center">
                        <div className="w-12 h-12 bg-[#f5f5f7] rounded-full flex items-center justify-center mb-3">
                            <svg className="w-6 h-6 text-[#d2d2d7]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        </div>
                        <p className="text-[14px] font-medium text-[#1d1d1f]">Your queue is empty</p>
                        <p className="text-[12px] text-[#86868b]">New requests will appear here as they come in.</p>
                    </div>
                )}
            </div>
        </div>
    )
}