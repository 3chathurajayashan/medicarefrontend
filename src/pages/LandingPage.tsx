import { Link } from 'react-router-dom'
import { Button } from '../ui/primitives'
import Hero1 from '../components/Landings/Hero1'
import img1 from "../assets/img1.jpg"
import Hero2 from '../components/Landings/Hero2'
import Her3 from '../components/Landings/Her3'
import Hero4 from '../components/Landings/Hero4'
import Footer from '../components/Landings/Footer'
import Hero5 from '../components/Landings/Hero5'

export function LandingPage() {
    return (
        <div className="min-h-screen bg-[#f5f5f7] font-sans antialiased text-[#1d1d1f]">
            {/* 1. Global Apple Header */}
            <nav className="sticky top-0 z-[100] w-full bg-[#434344]/90 backdrop-blur-md">
                <div className="mx-auto flex h-[44px] max-w-[1024px] items-center justify-between px-4 text-[12px] font-light text-[#f5f5f7] opacity-80">
                    <Link to="/" className="hover:opacity-100 transition-opacity flex items-center gap-2">
                         <span className="font-medium">Medicare</span>
                    </Link>
                    <div className="hidden md:flex gap-8">
                        <Link to="/doctors" className="hover:text-white transition-colors">Find Doctors</Link>
                        <Link to="/clinics" className="hover:text-white transition-colors">Clinics</Link>
                        <Link to="/specialists" className="hover:text-white transition-colors">Specialists</Link>
                        <Link to="/plans" className="hover:text-white transition-colors">Health Plans</Link>
                        <Link to="/support" className="hover:text-white transition-colors">Support</Link>
                    </div>
                    <div className="flex gap-4 items-center">
                         <Link to="/login" className="hover:text-white transition-colors">Sign In</Link>
                    </div>
                </div>
            </nav>

            {/* 2. Product Sub-nav (Apple Style) */}
            <div className="sticky top-[44px] z-[90] w-full border-b border-[#d2d2d7] bg-[#ffffff]/70 backdrop-blur-md">
                <div className="mx-auto flex h-[52px] max-w-[1024px] items-center justify-between px-6">
                    <span className="text-[21px] font-semibold tracking-tight">Medicare Lanka</span>
                    <div className="flex items-center gap-6 text-[12px]">
                        <span className="hidden sm:block text-[#1d1d1f]">Overview</span>
                        <span className="hidden sm:block text-[#06c] cursor-pointer">Feature Specs</span>
                        <Link to="/register">
                            <button className="rounded-full bg-[#0071e3] px-3 py-1 text-[11px] font-normal text-white hover:bg-[#0077ed]">
                                Join Now
                            </button>
                        </Link>
                    </div>
                </div>
            </div>

            {/* 3. Dark Mode Hero (Hero1 is imported here) */}
            <section className="relative">
                <Hero1 />
            </section>
			 <Hero5 />

            {/* 4. The Bento Grid Section */}
            <main className="mx-auto max-w-[1260px] px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* Large Primary Card: Total Health Control */}
                    <div className="md:col-span-2 relative h-[600px] overflow-hidden rounded-[28px] bg-white group">
                        <div className="absolute top-16 left-0 right-0 text-center px-6 z-10">
                            <h2 className="text-[48px] md:text-[56px] font-semibold tracking-tight">Total Health Control.</h2>
                            <p className="mt-4 text-[21px] text-[#86868b]">All your medical records. One secure place.</p>
                            <div className="mt-6 flex justify-center gap-6 text-[19px] text-[#0066cc]">
                                <Link to="/features" className="hover:underline flex items-center">Learn more <span className="text-xs ml-1">›</span></Link>
                                <Link to="/app" className="hover:underline flex items-center">Open Dashboard <span className="text-xs ml-1">›</span></Link>
                            </div>
                        </div>
{/* Abstract UI Decoration */}
<div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[85%] h-[400px] rounded-t-3xl border-x border-t border-[#d2d2d7] shadow-2xl transition-all duration-700 group-hover:translate-y-[-10px] overflow-hidden bg-white">
    
    {/* 1. The Full Image - No Opacity, No Blur */}
    <img 
        src={img1} 
        alt="Medicare Dashboard" 
        className="absolute inset-0 z-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
    />

    {/* 2. Minimalist UI Overlay - Only at the very top for contrast */}
    <div className="relative z-20 p-8 flex flex-col gap-4 h-full bg-gradient-to-b from-black/10 to-transparent">
        {/* Skeleton bars with solid colors, no blur */}
        <div className="h-4 w-1/3 bg-white/90 rounded-full shadow-sm" />
        <div className="h-4 w-2/3 bg-white/80 rounded-full shadow-sm" />
        
        <div className="mt-auto flex gap-2">
            {/* Apple Blue Button */}
            <div className="h-9 w-28 rounded-full bg-[#0071e3] flex items-center justify-center shadow-lg">
                <div className="h-1 w-12 bg-white/40 rounded-full" />
            </div>
            <div className="h-9 w-9 rounded-full bg-white shadow-md" />
        </div>
    </div>
</div>
                    </div>

                    {/* Left Card: Doctors */}
                    <div className="relative h-[500px] rounded-[28px] bg-white p-12 overflow-hidden flex flex-col justify-between">
                        <div>
                            <h3 className="text-[32px] font-semibold">Specialists on demand.</h3>
                            <p className="mt-4 text-[17px] text-[#86868b]">Consult with verified experts via high‑definition video calls.</p>
                        </div>
                        <div className="self-center">
                            <div className="w-48 h-48 rounded-full bg-gradient-to-br from-[#ffdef3] to-[#efdfff] blur-3xl opacity-50" />
                        </div>
                    </div>

                    {/* Right Card: Security */}
                    <div className="relative h-[500px] rounded-[28px] bg-[#1d1d1f] p-12 overflow-hidden text-white flex flex-col justify-between">
                        <div>
                            <h3 className="text-[32px] font-semibold">Privacy. Built in.</h3>
                            <p className="mt-4 text-[17px] text-[#a1a1a6]">Your health data is encrypted end-to-end. Only you and your doctor can access it.</p>
                        </div>
                        <div className="mt-8">
                             <div className="text-[80px] opacity-20 font-bold">Encrypted.</div>
                        </div>
                    </div>

                </div>

                {/* 5. Bottom Call to Action */}
                <section className="mt-24 mb-12 text-center">
                    <h2 className="text-[40px] md:text-[64px] font-semibold tracking-tighter">Ready to join Medicare?</h2>
                    <p className="mt-4 text-[19px] md:text-[24px] text-[#86868b]">Start your journey to better health today.</p>
                    <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
                        <Link to="/register">
                            <Button className="rounded-full bg-[#0071e3] px-10 py-7 text-xl font-medium">Get Started for Free</Button>
                        </Link>
                    </div>
                </section>

                
				 
            </main>
			<Hero2 />
			<Her3 />
			<Hero4 />
			<Footer />
        </div>
    )
}