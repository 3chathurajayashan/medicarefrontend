import React from 'react'

const stats = [
  { num: "2.4M+", label: "Patients Served" },
  { num: "340+", label: "Specialist Doctors" },
  { num: "98.6%", label: "Satisfaction Rate" },
  { num: "24 / 7", label: "Emergency Care" },
  { num: "25+", label: "Years of Care" },
]

const navColumns = [
  {
    title: "Services",
    links: ["General Medicine","Cardiology","Paediatrics","Gynaecology","Orthopaedics","Oncology","Neurology","Radiology"],
  },
  {
    title: "Patient Portal",
    links: ["Book Appointment","My Health Records","Prescriptions","Lab Results","Insurance Claims","Telemedicine","Feedback"],
  },
  {
    title: "About",
    links: ["Our Mission","Medical Team","Locations","Careers","Research & Publications","News & Updates","Partnerships"],
  },
]

function MedicalCrossIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
      <path d="M12 4v16m8-8H4" stroke="white" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

function Footer() {
  return (
    <footer
      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Arial, sans-serif' }}
      className="bg-[#f5f5f7] text-[#1d1d1f] w-full antialiased border-t border-[#d2d2d7]"
    >
      {/* 1. High-Performance Stats Bar (Apple Style) */}
      <div className="bg-white/50 backdrop-blur-md border-b border-[#d2d2d7] py-6">
        <div className="max-w-[980px] mx-auto px-[22px] flex justify-between items-center">
          {stats.map((s, i) => (
            <div key={i} className={`flex-1 text-center ${i > 0 ? 'border-l border-[#d2d2d7]' : ''}`}>
              <div className="text-[22px] font-semibold bg-gradient-to-r from-[#0071e3] to-[#34c759] bg-clip-text text-transparent tracking-tight leading-none">
                {s.num}
              </div>
              <div className="text-[11px] font-medium text-[#6e6e73] mt-1.5 uppercase tracking-wider">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Main Directory Grid */}
      <div className="max-w-[980px] mx-auto px-[22px] pt-12 pb-8 grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr_1fr_1fr] gap-10">

        {/* Brand Column */}
        <div className="col-span-1">
          <div className="flex items-center gap-3 mb-5">
             
            <div>
              <div className="text-[17px] font-bold tracking-tight leading-none text-[#1d1d1f]">Medicare Lanka</div>
              <div className="text-[10px] text-[#34c759] uppercase tracking-[0.15em] font-bold mt-1">Health & Wellness</div>
            </div>
          </div>
          <p className="text-[12px] text-[#6e6e73] leading-relaxed mb-6">
            Pioneering the future of healthcare in Sri Lanka with technology and compassion.
          </p>
          <div className="flex flex-col gap-2.5">
            {["Ministry of Health Certified", "SLSI Quality Verified"].map((badge) => (
              <span key={badge} className="inline-flex items-center gap-2 bg-white border border-[#d2d2d7] rounded-full px-3 py-1 text-[10px] text-[#1d1d1f] font-medium w-fit hover:border-[#0071e3] transition-colors cursor-default">
                <span className="w-1.5 h-1.5 rounded-full bg-[#34c759]" /> {badge}
              </span>
            ))}
          </div>
        </div>

        {/* Directory Columns */}
        {navColumns.map((col) => (
          <div key={col.title}>
            <div className="text-[12px] font-bold text-[#1d1d1f] mb-4 tracking-tight">{col.title}</div>
            <ul className="flex flex-col gap-2.5">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-[12px] text-[#6e6e73] hover:text-[#1d1d1f] hover:underline decoration-[#34c759] underline-offset-4 transition-all block">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Contact Column */}
        <div>
          <div className="text-[12px] font-bold text-[#1d1d1f] mb-4 tracking-tight">Contact</div>
          <ul className="flex flex-col gap-2.5">
            <li className="text-[12px] font-semibold text-[#0071e3]">+94 11 200 3000</li>
            {["info@medicarelanka.lk", "Colombo 03, SL", "Media Enquiries", "Complaints"].map((item) => (
              <li key={item}>
                <a href="#" className="text-[12px] text-[#6e6e73] hover:text-[#1d1d1f] block">{item}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 3. Emergency Quick-Action (Improved Visual) */}
      <div className="bg-[#fff] border-t border-b border-[#d2d2d7]">
        <div className="max-w-[980px] mx-auto px-[22px] py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#ff3b30]/10 rounded-full flex items-center justify-center flex-shrink-0">
               <div className="w-3 h-3 bg-[#ff3b30] rounded-full animate-pulse" />
            </div>
            <div>
              <div className="text-[13px] font-bold text-[#1d1d1f]">Suwa Seriya National Hotline</div>
              <div className="text-[11px] text-[#6e6e73]">Immediate ambulance response across Sri Lanka</div>
            </div>
          </div>
          <a href="tel:1990" className="bg-[#ff3b30] text-white px-5 py-2 rounded-full text-[14px] font-bold hover:bg-[#d70000] transition-colors shadow-lg shadow-red-500/20">
            Call 1990
          </a>
        </div>
      </div>

      {/* 4. Fine Print / Legal */}
      <div className="max-w-[980px] mx-auto px-[22px] py-8">
        <div className="text-[11px] text-[#6e6e73] mb-4 pb-4 border-b border-[#d2d2d7] leading-relaxed">
          More ways to shop: <a href="#" className="text-[#0066cc] underline">Find a Clinic</a> or <a href="#" className="text-[#0066cc] underline">Specialist</a> near you. Or call 011 7 500 500.
        </div>
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-6 order-2 md:order-1">
             <span className="text-[11px] text-[#6e6e73]">Copyright © 2026 Medicare Lanka.</span>
             <div className="flex gap-4">
               {["Privacy", "Terms", "Legal"].map(l => (
                 <a key={l} href="#" className="text-[11px] text-[#6e6e73] hover:text-[#1d1d1f]">{l}</a>
               ))}
             </div>
          </div>
          <div className="flex items-center gap-2 order-1 md:order-2">
            <span className="text-[11px] text-[#1d1d1f] font-medium">Sri Lanka</span>
            <span className="text-[14px]">🇱🇰</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer