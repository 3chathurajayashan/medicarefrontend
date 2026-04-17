import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { hasRole, useAuth } from '../context/AuthContext'
import { Badge, Button, cn } from '../ui/primitives'

type NavItem = {
    label: string
    to: string
    show?: (roles: string[]) => boolean
}

const items: NavItem[] = [
    { label: 'Dashboard', to: '/app/dashboard' },
    { label: 'Notifications', to: '/app/notifications', show: (roles) => roles.length > 0 },
    { label: 'My Profile', to: '/app/patient/profile', show: (roles) => roles.includes('PATIENT') },
    { label: 'Prescriptions', to: '/app/patient/prescriptions', show: (roles) => roles.includes('PATIENT') },
    { label: 'Symptom Checker', to: '/app/patient/symptoms', show: (roles) => roles.includes('PATIENT') },
    { label: 'Doctors', to: '/app/doctors' },
    { label: 'Appointments', to: '/app/appointments', show: (roles) => roles.includes('PATIENT') || roles.includes('ADMIN') },
    { label: 'Payments', to: '/app/payments', show: (roles) => roles.includes('PATIENT') },
    { label: 'Doctor Profile', to: '/app/doctor/profile', show: (roles) => roles.includes('DOCTOR') },
    { label: 'Appointments', to: '/app/doctor/appointments', show: (roles) => roles.includes('DOCTOR') },
    { label: 'Patients', to: '/app/doctor/patients', show: (roles) => roles.includes('DOCTOR') },
    { label: 'Prescriptions', to: '/app/doctor/prescriptions', show: (roles) => roles.includes('DOCTOR') },
    { label: 'Doctor Verification', to: '/app/admin/doctors', show: (roles) => roles.includes('ADMIN') },
    { label: 'Patients', to: '/app/admin/patients', show: (roles) => roles.includes('ADMIN') },
    { label: 'Payments', to: '/app/admin/payments', show: (roles) => roles.includes('ADMIN') },
    { label: 'User Management', to: '/app/admin/users', show: (roles) => roles.includes('ADMIN') },
    { label: 'Platform Status', to: '/app/status', show: (roles) => roles.includes('ADMIN') },
]

export function AppShell() {
    const { user, logout } = useAuth()
    const nav = useNavigate()
    const loc = useLocation()

    const roles = user?.roles ?? []

    function onLogout() {
        logout()
        nav('/')
    }

    return (
        <div className="min-h-screen bg-[#ffffff] font-sans antialiased text-[#1d1d1f]">
            {/* Apple Global Header Style */}
            <header className="sticky top-0 z-50 w-full border-b border-[#d2d2d7]/50 bg-white/80 backdrop-blur-xl">
                <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-6">
                    <div className="flex items-center gap-8">
                        <Link to="/" className="text-lg font-semibold tracking-tight transition-opacity hover:opacity-70">
                            Medicare <span className="text-[#0071e3]">Lanka</span>
                        </Link>
                        
                        {user && (
                            <div className="hidden items-center gap-2 sm:flex">
                                <span className="h-4 w-[1px] bg-[#d2d2d7]"></span>
                                <span className="text-xs font-medium text-[#86868b] uppercase tracking-wide px-2">
                                    {user.email}
                                </span>
                                <div className="flex gap-1">
                                    {hasRole(user, 'ADMIN') && <Badge className="bg-[#f5f5f7] text-[#1d1d1f] border-none text-[10px]">ADMIN</Badge>}
                                    {hasRole(user, 'DOCTOR') && <Badge className="bg-[#f5f5f7] text-[#1d1d1f] border-none text-[10px]">DOCTOR</Badge>}
                                    {hasRole(user, 'PATIENT') && <Badge className="bg-[#f5f5f7] text-[#1d1d1f] border-none text-[10px]">PATIENT</Badge>}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center gap-4">
                        <button 
                            onClick={onLogout}
                            className="text-[13px] font-medium text-[#0066cc] hover:underline transition-all"
                        >
                            Sign Out
                        </button>
                    </div>
                </div>
            </header>

            <div className="mx-auto flex max-w-[1440px] px-6 py-8">
                {/* Sidebar Navigation - macOS System Settings Style */}
                <aside className="hidden w-[260px] flex-shrink-0 md:block">
                    <nav className="sticky top-24 space-y-0.5 pr-8">
                        {items
                            .filter((i) => (i.show ? i.show(roles) : true))
                            .map((i) => {
                                const active = loc.pathname === i.to
                                return (
                                    <Link
                                        key={i.to}
                                        to={i.to}
                                        aria-current={active ? 'page' : undefined}
                                        className={cn(
                                            'flex items-center rounded-lg px-3 py-2 text-[13px] font-medium transition-colors duration-200',
                                            active 
                                                ? 'bg-[#0071e3] text-white shadow-sm' 
                                                : 'text-[#1d1d1f] hover:bg-[#f5f5f7]'
                                        )}
                                    >
                                        {i.label}
                                    </Link>
                                )
                            })}
                    </nav>
                </aside>

                {/* Main Content Area */}
                <main className="min-w-0 flex-1 lg:pl-4">
                    <div className="rounded-[24px] bg-white min-h-[80vh]">
                        <Outlet />
                    </div>
                </main>
            </div>
            
            {/* Mobile Nav Overlay (Optional logic) */}
            <div className="fixed bottom-6 right-6 md:hidden">
                <Button className="rounded-full shadow-2xl h-12 w-12 p-0 bg-[#0071e3]">
                    <span className="sr-only">Menu</span>
                    {/* Icon placeholder */}
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" /></svg>
                </Button>
            </div>
        </div>
    )
}