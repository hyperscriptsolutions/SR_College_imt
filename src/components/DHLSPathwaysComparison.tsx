import React from "react";
import Link from "next/link";
import {
  Sparkles,
  CheckCircle2,
  Clock,
  Award,
  Briefcase,
  GraduationCap,
  TrendingUp,
  Stethoscope,
  Building2,
  ArrowRight,
  Phone,
  Check,
  X,
  ShieldCheck,
  Compass,
} from "lucide-react";

export default function DHLSPathwaysComparison() {
  const comparisonData = [
    {
      feature: "Duration",
      dhls: "1 Year",
      medical: "5 to 5.5 Years",
      bsc: "3 to 4 Years",
      highlight: true,
    },
    {
      feature: "Entrance Exam",
      dhls: "Class 12 Merit / RCI Aptitude (No NEET)",
      medical: "NEET UG (Highly Competitive)",
      bsc: "CUET or Merit-based",
      highlight: false,
    },
    {
      feature: "Time to Earn",
      dhls: "Very Quick (1 Year)",
      medical: "Long-term (5+ Years)",
      bsc: "Medium-term (3+ Years)",
      highlight: true,
    },
    {
      feature: "Role Type",
      dhls: "Clinical Technician / Assistant",
      medical: "Registered Doctor / Surgeon",
      bsc: "Academic / Lab Researcher",
      highlight: false,
    },
  ];

  const careerBreakdown = [
    {
      step: "01",
      title: "Lateral Entry into Degree Programs (Career Advancement)",
      icon: TrendingUp,
      accent: "from-blue-600 to-indigo-700",
      bgLight: "bg-blue-50/60 border-blue-200",
      description:
        "The absolute biggest future advantage of DHLS is that it opens a direct backdoor into a bachelor's degree program.",
      bullets: [
        "After completing DHLS and obtaining the required work experience, students are eligible for lateral entry straight into the 2nd year of a 4-year BASLP (Bachelor in Audiology & Speech-Language Pathology) course.",
        "This allows you to skip the 1st year of college while already holding an official RCI-recognized clinical diploma.",
      ],
    },
    {
      step: "02",
      title: "Immediate Job Placement After 12th",
      icon: Clock,
      accent: "from-amber-600 to-yellow-600",
      bgLight: "bg-amber-50/60 border-amber-200",
      description:
        "Unlike a standard B.Sc., which takes 3 to 4 years to complete before you can look for work, DHLS gets you employment-ready in just 12 months.",
      bullets: [
        "1-year vocational program consisting of roughly 60% practical clinical work and 40% theory.",
        "You graduate job-ready in just 12 months with immediate employment options in clinical audiology and speech therapy settings.",
      ],
    },
    {
      step: "03",
      title: "Diverse Job Opportunities",
      icon: Briefcase,
      accent: "from-rose-600 to-red-700",
      bgLight: "bg-rose-50/60 border-rose-200",
      description:
        "Graduates are designated as Speech and Hearing Technicians or clinical assistants, finding steady employment across four key sectors:",
      sectors: [
        {
          name: "Hospitals & ENT Clinics",
          desc: "Working alongside ENT specialists, audiologists, and speech pathologists.",
        },
        {
          name: "Special Schools",
          desc: "Helping children with hearing impairments, autism, or speech delays.",
        },
        {
          name: "Hearing Aid Companies",
          desc: "Working in diagnostic, manufacturing, and dispensing centres.",
        },
        {
          name: "Rehabilitation Centres",
          desc: "Contributing to NGO and government disability rehabilitation initiatives.",
        },
      ],
    },
    {
      step: "04",
      title: "No NEET Exam Required",
      icon: ShieldCheck,
      accent: "from-emerald-600 to-teal-700",
      bgLight: "bg-emerald-50/60 border-emerald-200",
      description:
        "For science students who want a career in healthcare without the stress, drop years, or heavy coaching expenses of NEET:",
      bullets: [
        "DHLS is the perfect healthcare alternative for both PCM and PCB students.",
        "Admissions are generally based on your 12th-grade merit or a separate online aptitude test managed by the Rehabilitation Council of India (RCI).",
      ],
    },
    {
      step: "05",
      title: "Scope for Self-Employment",
      icon: Building2,
      accent: "from-purple-600 to-indigo-800",
      bgLight: "bg-purple-50/60 border-purple-200",
      description:
        "The course provides hands-on practical expertise in hearing aid testing, troubleshooting, and custom fitting.",
      bullets: [
        "Armed with this official RCI certification, you can eventually collaborate with ENT doctors or equipment manufacturers.",
        "Open your own independent hearing aid dispensing clinic, offering a reliable, lucrative path to self-employment and private clinical practice.",
      ],
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#FFFCF6] relative border-t border-[#E8E2D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#172A50]/5 border border-[#172A50]/15 text-[#172A50] text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#D9AD54]" />
            <span>Healthcare Career for 12th Science Students</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#172A50] tracking-tight mb-4">
            Direct Comparison: <span className="text-[#8B1745]">DHLS vs. Traditional Pathways</span>
          </h2>
          <p className="text-base sm:text-lg text-[#718096] leading-relaxed">
            Discover why the Diploma in Hearing Language and Speech is the smartest, fastest healthcare route for 12th PCM and PCB students.
          </p>
        </div>

        {/* Highlight Callout Box (Image 2) */}
        <div className="mb-14 p-7 sm:p-9 rounded-3xl bg-gradient-to-br from-[#172A50] to-[#26345B] text-white shadow-xl relative overflow-hidden border border-[#26345B]">
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-white/5 blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-4xl mx-auto text-center sm:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D9AD54] text-[#172A50] text-xs font-extrabold uppercase tracking-wider mb-4">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>For 12th Science (PCM &amp; PCB Groups)</span>
            </div>
            <p className="text-base sm:text-lg lg:text-xl text-slate-100 font-medium leading-relaxed mb-6">
              The <strong className="text-white font-bold underline decoration-[#D9AD54] decoration-2 underline-offset-4">DHLS (Diploma in Hearing, Language and Speech)</strong> is highly beneficial for 12th Science students (both PCM and PCB groups) because it provides a <strong className="text-[#D9AD54] font-bold">fast-track, secure entry into the healthcare industry</strong> without the intense competition or long duration of traditional medical degrees. Approved by the <strong className="text-white font-bold">Rehabilitation Council of India (RCI)</strong>, this 1-year clinical diploma equips students to become skilled technicians who assist in diagnosing and managing communication disorders.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/10 text-center">
                <div className="text-[10px] text-slate-300 uppercase font-semibold">Eligibility</div>
                <div className="font-bold text-white mt-0.5">12th Science (PCM/PCB)</div>
              </div>
              <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/10 text-center">
                <div className="text-[10px] text-slate-300 uppercase font-semibold">Entrance Requirement</div>
                <div className="font-bold text-[#D9AD54] mt-0.5">No NEET Required</div>
              </div>
              <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/10 text-center">
                <div className="text-[10px] text-slate-300 uppercase font-semibold">Training Ratio</div>
                <div className="font-bold text-white mt-0.5">60% Practical : 40% Theory</div>
              </div>
              <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/10 text-center">
                <div className="text-[10px] text-slate-300 uppercase font-semibold">Degree Advancement</div>
                <div className="font-bold text-[#D9AD54] mt-0.5">Lateral Entry to BASLP 2nd Yr</div>
              </div>
            </div>
          </div>
        </div>

        {/* Comparison Table (Image 1) */}
        <div className="mb-16">
          <div className="overflow-x-auto rounded-3xl border border-[#E8E2D8] bg-white shadow-md">
            <table className="w-full text-left border-collapse min-w-[620px]">
              <thead>
                <tr className="border-b border-[#E8E2D8] text-xs uppercase tracking-wider">
                  <th className="py-4 px-6 font-bold text-[#718096] bg-stone-50 w-1/4">
                    Feature
                  </th>
                  <th className="py-4 px-6 font-extrabold text-[#172A50] bg-[#FFFCF6] border-x border-[#E8E2D8] w-1/3">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#D9AD54]" />
                      <span>DHLS (Diploma Pathway)</span>
                    </div>
                  </th>
                  <th className="py-4 px-6 font-bold text-[#718096] bg-stone-50">
                    Traditional Medical (MBBS/BDS)
                  </th>
                  <th className="py-4 px-6 font-bold text-[#718096] bg-stone-50">
                    General B.Sc. Degree
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E2D8] text-xs sm:text-sm">
                {comparisonData.map((row, idx) => (
                  <tr key={idx} className="hover:bg-stone-50/60 transition-colors">
                    <td className="py-4 px-6 font-bold text-[#172A50] bg-stone-50/40">
                      {row.feature}
                    </td>
                    <td className="py-4 px-6 font-bold text-[#172A50] bg-[#FFFCF6] border-x border-[#E8E2D8]">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span className="text-emerald-950">{row.dhls}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-[#718096]">
                      {row.medical}
                    </td>
                    <td className="py-4 px-6 text-[#718096]">
                      {row.bsc}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 5 Key Future Advantages Breakdown (Image 3) */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#172A50] tracking-tight mb-2">
              How a DHLS Diploma Shapes a 12th Science Student&apos;s Future
            </h3>
            <p className="text-xs sm:text-sm text-[#718096]">
              Detailed breakdown of academic progression, rapid employment, and self-employment scope.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {careerBreakdown.map((item, idx) => {
              const IconComp = item.icon;
              const isFullSpan = idx === 2; // Diverse jobs spans full row or prominent

              return (
                <div
                  key={idx}
                  className={`p-6 sm:p-7 rounded-3xl bg-white border border-[#E8E2D8] shadow-xs hover:shadow-lg transition-all duration-200 flex flex-col justify-between ${
                    isFullSpan ? "md:col-span-2" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-[#172A50] text-[#D9AD54] flex items-center justify-center font-bold text-xs shrink-0">
                          {item.step}
                        </div>
                        <h4 className="text-base sm:text-lg font-bold text-[#172A50] leading-snug">
                          {item.title}
                        </h4>
                      </div>
                      <IconComp className="w-5 h-5 text-[#8B1745] shrink-0" />
                    </div>

                    <p className="text-xs sm:text-sm text-[#718096] leading-relaxed mb-4">
                      {item.description}
                    </p>

                    {item.bullets && (
                      <ul className="space-y-2 mb-4">
                        {item.bullets.map((b, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2 text-xs sm:text-sm text-[#263238]">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span className="leading-relaxed">{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {item.sectors && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
                        {item.sectors.map((sec, sIdx) => (
                          <div
                            key={sIdx}
                            className="p-3.5 rounded-2xl bg-[#FFFCF6] border border-[#E8E2D8]"
                          >
                            <div className="font-bold text-xs text-[#172A50] mb-1">
                              {sec.name}
                            </div>
                            <div className="text-[11px] text-[#718096] leading-snug">
                              {sec.desc}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Consultation CTA Bar */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E8E2D8] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="text-lg font-bold text-[#172A50] mb-1">
                Completed 12th (PCM or PCB)? Start Your Healthcare Career Today
              </h4>
              <p className="text-xs sm:text-sm text-[#718096]">
                Admissions are now open for the 2026-27 batch at S.R. College of Education, Rohtak.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/courses/dhls#enquiry"
                className="px-5 py-2.5 rounded-full font-bold text-xs text-white bg-[#172A50] hover:bg-[#26345B] shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <span>Enquire Admission</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#D9AD54]" />
              </Link>
              <a
                href="tel:9896302035"
                className="px-5 py-2.5 rounded-full font-bold text-xs text-[#172A50] bg-[#D9AD54] hover:bg-[#c99d44] shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call 9896302035</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
