"use client";

import React, { useState } from "react";
import {
  BookOpen,
  Award,
  Clock,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileText,
  School,
  Sparkles,
  Layers,
  GraduationCap,
  Briefcase,
  AlertCircle,
  HelpCircle,
  Search,
  Download,
  ExternalLink,
  FileDown,
  Eye,
  FileCheck,
} from "lucide-react";
import type { BedSldSyllabus } from "@/lib/dataStore";

interface BedSldSemesterSyllabusProps {
  syllabus: BedSldSyllabus;
}

export default function BedSldSemesterSyllabus({ syllabus }: BedSldSemesterSyllabusProps) {
  const [activeTab, setActiveTab] = useState<number>(1);
  const [expandedCourse, setExpandedCourse] = useState<string | null>("25SEUG201CPC1");
  const [showPdfViewer, setShowPdfViewer] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState("");

  const activeSemester = syllabus.semesters.find((s) => s.semesterNumber === activeTab);

  const toggleCourseExpand = (code: string) => {
    setExpandedCourse((prev) => (prev === code ? null : code));
  };

  const getCategoryColor = (category: string) => {
    if (category.includes("Core")) return "bg-blue-50 text-blue-700 border-blue-200";
    if (category.includes("Specialization") || category.includes("SLD"))
      return "bg-amber-50 text-amber-800 border-amber-300";
    if (category.includes("Internship") || category.includes("School"))
      return "bg-emerald-50 text-emerald-800 border-emerald-300";
    if (category.includes("Practical") || category.includes("Practicum"))
      return "bg-purple-50 text-purple-700 border-purple-200";
    if (category.includes("EPC") || category.includes("Capacities"))
      return "bg-rose-50 text-rose-700 border-rose-200";
    return "bg-slate-100 text-slate-700 border-slate-200";
  };

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-white via-[#FFFCF6] to-white border-t border-b border-[#E8E2D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#172A50]/10 border border-[#172A50]/15 text-[#172A50] text-xs font-bold uppercase tracking-wider mb-4 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#D9AD54]" />
            <span>Official Curriculum &amp; Scheme of Examination</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#172A50] tracking-tight leading-tight mb-4">
            B.Ed. Special Education (SLD) <br className="hidden sm:inline" />
            <span className="text-[#8B1745]">Semester-Wise Syllabus</span>
          </h2>

          <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed max-w-3xl mx-auto mb-6">
            Framed under the Rehabilitation Council of India (RCI) 2024 Curriculum &amp; Credit Framework, affiliated with Maharshi Dayanand University (MDU), Rohtak (NAAC &lsquo;A+&rsquo; Grade). Effective from Academic Session 2025-26 onwards.
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto">
            <div className="p-3.5 rounded-2xl bg-white border border-[#E8E2D8] shadow-2xs text-center">
              <div className="text-xl sm:text-2xl font-black text-[#172A50]">{syllabus.duration}</div>
              <div className="text-xs text-[#718096] font-medium mt-0.5">4 Semesters Regular</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white border border-[#E8E2D8] shadow-2xs text-center">
              <div className="text-xl sm:text-2xl font-black text-[#D9AD54]">{syllabus.totalCredits} Credits</div>
              <div className="text-xs text-[#718096] font-medium mt-0.5">20 Credits / Sem</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white border border-[#E8E2D8] shadow-2xs text-center">
              <div className="text-xl sm:text-2xl font-black text-[#8B1745]">{syllabus.totalMarks} Marks</div>
              <div className="text-xs text-[#718096] font-medium mt-0.5">500 Marks / Sem</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white border border-[#E8E2D8] shadow-2xs text-center">
              <div className="text-xl sm:text-2xl font-black text-emerald-700">RCI &amp; MDU</div>
              <div className="text-xs text-[#718096] font-medium mt-0.5">CRR Certified</div>
            </div>
          </div>

          {/* Official PDF Download & Preview Banner */}
          <div className="mt-8 p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-[#172A50] via-[#1E3563] to-[#26345B] text-white shadow-md border border-[#26345B] max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-5 text-left">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#D9AD54]/20 border border-[#D9AD54]/40 flex items-center justify-center shrink-0 text-[#D9AD54]">
                <FileCheck className="w-6 h-6" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-[11px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#D9AD54] text-[#172A50]">
                    Official PDF Document
                  </span>
                  <span className="text-xs text-slate-300">146 Pages • 1.56 MB</span>
                </div>
                <h4 className="text-base sm:text-lg font-bold text-white">
                  UG-BIOSSLD.pdf — MDU &amp; RCI 2024 Framework
                </h4>
                <p className="text-xs text-slate-300 mt-0.5">
                  Complete official syllabus issued by Maharshi Dayanand University Rohtak for B.Ed Spl. Ed. (SLD).
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0 w-full sm:w-auto">
              <a
                href="/docs/BEd_Spl_Ed_SLD_Syllabus_MDU_RCI.pdf"
                download="BEd_Spl_Ed_SLD_Syllabus_MDU_RCI.pdf"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#D9AD54] hover:bg-[#c99d44] text-[#172A50] font-bold text-xs shadow-sm transition-all cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </a>

              <a
                href="/docs/BEd_Spl_Ed_SLD_Syllabus_MDU_RCI.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-xs transition-colors"
                title="Open PDF in new tab"
              >
                <ExternalLink className="w-4 h-4 text-[#D9AD54]" />
                <span className="hidden sm:inline">Open</span>
              </a>

              <button
                type="button"
                onClick={() => setShowPdfViewer(!showPdfViewer)}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-xs transition-colors cursor-pointer"
              >
                <Eye className="w-4 h-4 text-[#D9AD54]" />
                <span>{showPdfViewer ? "Hide Reader" : "Preview PDF"}</span>
              </button>
            </div>
          </div>

          {/* Interactive PDF Viewer Embed */}
          {showPdfViewer && (
            <div className="mt-6 max-w-5xl mx-auto rounded-3xl border border-[#E8E2D8] bg-white overflow-hidden shadow-xl text-left animate-in fade-in duration-300">
              <div className="bg-[#172A50] text-white px-5 py-3.5 flex items-center justify-between border-b border-white/10">
                <div className="flex items-center gap-2 text-xs font-bold">
                  <FileText className="w-4 h-4 text-[#D9AD54]" />
                  <span>Document Reader: B.Ed Special Education (SLD) Official Syllabus (UG-BIOSSLD.pdf)</span>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href="/docs/BEd_Spl_Ed_SLD_Syllabus_MDU_RCI.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#D9AD54] hover:underline flex items-center gap-1"
                  >
                    <span>Full Screen</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <button
                    onClick={() => setShowPdfViewer(false)}
                    className="ml-3 text-slate-300 hover:text-white text-xs font-bold px-2 py-1 rounded bg-white/10"
                  >
                    ✕ Close
                  </button>
                </div>
              </div>
              <iframe
                src="/docs/BEd_Spl_Ed_SLD_Syllabus_MDU_RCI.pdf"
                className="w-full h-[650px] border-0"
                title="B.Ed Special Education SLD Syllabus PDF"
              />
            </div>
          )}
        </div>

        {/* Semester Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          {syllabus.semesters.map((sem) => {
            const isActive = activeTab === sem.semesterNumber;
            return (
              <button
                key={sem.semesterNumber}
                onClick={() => setActiveTab(sem.semesterNumber)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all shadow-2xs cursor-pointer ${
                  isActive
                    ? "bg-[#172A50] text-white shadow-md scale-102 border border-[#172A50]"
                    : "bg-white text-[#4A5568] hover:bg-[#FFFCF6] hover:text-[#172A50] border border-[#E8E2D8]"
                }`}
              >
                <Layers className={`w-4 h-4 ${isActive ? "text-[#D9AD54]" : "text-slate-400"}`} />
                <span>{sem.semesterName}</span>
                <span
                  className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${
                    isActive ? "bg-white/20 text-[#D9AD54]" : "bg-slate-100 text-slate-600"
                  }`}
                >
                  20 Credits
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Semester Content Card */}
        {activeSemester && (
          <div className="bg-white border border-[#E8E2D8] rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm">
            {/* Semester Header Info */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E8E2D8] mb-8">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8B1745] mb-1">
                  <span>Course Structure Overview</span>
                  <span className="text-slate-300">•</span>
                  <span>Session 2025-26</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-[#172A50]">
                  {activeSemester.semesterName}: {activeSemester.tagline}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3.5 py-1.5 rounded-xl bg-[#172A50]/5 border border-[#172A50]/10 text-[#172A50] text-xs font-bold">
                  Total Credits: {activeSemester.credits}
                </span>
                <span className="px-3.5 py-1.5 rounded-xl bg-[#D9AD54]/15 border border-[#D9AD54]/25 text-[#172A50] text-xs font-bold">
                  Total Marks: {activeSemester.totalMarks}
                </span>
                <span className="px-3.5 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-[#4A5568] text-xs font-medium">
                  {activeSemester.courses.length} Papers / Practicums
                </span>
              </div>
            </div>

            {/* List of Courses for Active Semester */}
            <div className="space-y-4">
              {activeSemester.courses.map((paper, idx) => {
                const isExpanded = expandedCourse === paper.code;
                const isPracticalOrInternship =
                  paper.category.includes("Practical") ||
                  paper.category.includes("Internship") ||
                  paper.category.includes("Practicum");

                return (
                  <div
                    key={paper.code}
                    className={`rounded-2xl border transition-all ${
                      isExpanded
                        ? "border-[#172A50]/30 bg-[#FFFCF6] shadow-xs"
                        : "border-[#E8E2D8] bg-white hover:border-slate-300"
                    }`}
                  >
                    {/* Course Card Header */}
                    <div
                      onClick={() => toggleCourseExpand(paper.code)}
                      className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer select-none"
                    >
                      <div className="flex items-start gap-3.5">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-xs shrink-0 mt-0.5 ${
                            isPracticalOrInternship
                              ? "bg-[#8B1745] text-white"
                              : "bg-[#172A50] text-[#D9AD54]"
                          }`}
                        >
                          {idx + 1}
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className="font-mono text-xs font-bold text-[#172A50] bg-slate-100 px-2.5 py-0.5 rounded-md border border-slate-200">
                              {paper.code}
                            </span>
                            <span
                              className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${getCategoryColor(
                                paper.category
                              )}`}
                            >
                              {paper.category}
                            </span>
                            {paper.isExternalExam && (
                              <span className="text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md">
                                *External MDU Evaluation
                              </span>
                            )}
                          </div>

                          <h4 className="text-base sm:text-lg font-bold text-[#172A50] leading-snug">
                            {paper.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-[#4A5568] mt-1 line-clamp-2 md:line-clamp-1">
                            {paper.description}
                          </p>
                        </div>
                      </div>

                      {/* Right Meta chips */}
                      <div className="flex items-center justify-between md:justify-end gap-3 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100">
                        <div className="flex items-center gap-2 text-xs">
                          <div className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 font-semibold">
                            {paper.credits} Credits ({paper.hours} hrs)
                          </div>
                          <div className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold">
                            {paper.totalMarks} Marks
                          </div>
                        </div>

                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition-colors">
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Expandable Course Details */}
                    {isExpanded && (
                      <div className="px-4 sm:px-5 pb-5 pt-2 border-t border-[#E8E2D8]/70">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white p-5 rounded-xl border border-[#E8E2D8]">
                          {/* Left: Assessment & Exam Scheme */}
                          <div className="lg:col-span-5 space-y-3">
                            <h5 className="text-xs font-bold uppercase tracking-wider text-[#172A50] flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5 text-[#D9AD54]" />
                              <span>Examination &amp; Credit Scheme</span>
                            </h5>

                            <div className="text-xs space-y-2 bg-[#FFFCF6] p-3.5 rounded-xl border border-[#E8E2D8]">
                              <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                                <span className="text-[#718096]">Course Credits:</span>
                                <span className="font-bold text-[#172A50]">{paper.credits} Credits</span>
                              </div>
                              <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                                <span className="text-[#718096]">Total Contact Hours:</span>
                                <span className="font-bold text-[#172A50]">{paper.hours} Hours</span>
                              </div>
                              <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                                <span className="text-[#718096]">Internal Assessment:</span>
                                <span className="font-bold text-[#172A50]">
                                  {paper.internalMarks > 0 ? `${paper.internalMarks} Marks` : "Nil (Direct Practical)"}
                                </span>
                              </div>
                              <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                                <span className="text-[#718096]">External Examination:</span>
                                <span className="font-bold text-[#172A50]">{paper.externalMarks} Marks</span>
                              </div>
                              <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                                <span className="text-[#718096]">Total Maximum Marks:</span>
                                <span className="font-black text-[#8B1745]">{paper.totalMarks} Marks</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-[#718096]">Duration of Exam:</span>
                                <span className="font-bold text-[#172A50]">{paper.examDuration}</span>
                              </div>
                            </div>

                            {paper.isExternalExam && (
                              <p className="text-[11px] text-amber-800 bg-amber-50 p-2.5 rounded-lg border border-amber-200 leading-relaxed">
                                *Evaluated by an external examiner designated by the Controller of Examinations (COE), Maharshi Dayanand University (MDU), Rohtak.
                              </p>
                            )}
                          </div>

                          {/* Right: Units or Electives Breakdown */}
                          <div className="lg:col-span-7">
                            {paper.units && paper.units.length > 0 && (
                              <div>
                                <h5 className="text-xs font-bold uppercase tracking-wider text-[#172A50] flex items-center gap-1.5 mb-3">
                                  <BookOpen className="w-3.5 h-3.5 text-[#D9AD54]" />
                                  <span>Key Syllabus Units &amp; Course Content</span>
                                </h5>
                                <div className="space-y-2">
                                  {paper.units.map((unit, uIdx) => (
                                    <div
                                      key={uIdx}
                                      className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex items-start gap-2.5 text-xs text-[#2D3748]"
                                    >
                                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                                      <span className="font-medium leading-relaxed">{unit}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {paper.electives && paper.electives.length > 0 && (
                              <div>
                                <h5 className="text-xs font-bold uppercase tracking-wider text-[#172A50] flex items-center gap-1.5 mb-3">
                                  <GraduationCap className="w-3.5 h-3.5 text-[#D9AD54]" />
                                  <span>Elective / Optional Subject Tracks</span>
                                </h5>
                                <div className="space-y-2">
                                  {paper.electives.map((elec, eIdx) => (
                                    <div
                                      key={eIdx}
                                      className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between text-xs"
                                    >
                                      <div className="flex items-center gap-2">
                                        <span className="font-mono font-bold text-slate-700 bg-white px-2 py-0.5 rounded border border-slate-200">
                                          {elec.code}
                                        </span>
                                        <span className="font-semibold text-[#172A50]">{elec.title}</span>
                                      </div>
                                      <span className="text-[11px] text-[#718096] bg-white px-2 py-0.5 rounded border">
                                        Select One
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {!paper.units && !paper.electives && (
                              <div>
                                <h5 className="text-xs font-bold uppercase tracking-wider text-[#172A50] flex items-center gap-1.5 mb-3">
                                  <School className="w-3.5 h-3.5 text-[#D9AD54]" />
                                  <span>Clinical &amp; Practical Field Objectives</span>
                                </h5>
                                <p className="text-xs sm:text-sm text-[#4A5568] leading-relaxed bg-[#FFFCF6] p-4 rounded-xl border border-[#E8E2D8]">
                                  {paper.description}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Special Highlight Callouts for Semester 3 & 4 Internships */}
            {activeTab === 3 && (
              <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-[#172A50] to-[#26345B] text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-md">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D9AD54] text-[#172A50] text-xs font-black uppercase tracking-wider">
                    <School className="w-3.5 h-3.5" />
                    <span>Flagship 10-Week Inclusive School Internship</span>
                  </div>
                  <h4 className="text-lg sm:text-xl font-bold">
                    Direct Hands-on Remedial Teaching &amp; Student Mentorship
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
                    Semester 3 provides 10 Credits (300 Hours, 250 Marks) of rigorous school placement where student-teachers design and deliver Individualized Education Plans (IEPs) for children with Specific Learning Disabilities.
                  </p>
                </div>
                <div className="shrink-0 text-center bg-white/10 p-4 rounded-xl border border-white/20">
                  <div className="text-2xl font-black text-[#D9AD54]">300 Hours</div>
                  <div className="text-[11px] text-slate-300 uppercase font-semibold">10 Credits Placement</div>
                </div>
              </div>
            )}

            {activeTab === 4 && (
              <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-[#8B1745] to-[#681033] text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-md">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#8B1745] text-xs font-black uppercase tracking-wider">
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>Dual Internship &amp; Professional Transition</span>
                  </div>
                  <h4 className="text-lg sm:text-xl font-bold">
                    Inclusive School (4 Credits) + Other Disability Special School (4 Credits)
                  </h4>
                  <p className="text-xs sm:text-sm text-rose-100 max-w-2xl">
                    Graduating semester develops cross-disability competence across Hearing Impairment, Intellectual Disability, and Autism centers, culminating in Employability Skills and RCI Central Rehabilitation Register (CRR) onboarding.
                  </p>
                </div>
                <div className="shrink-0 text-center bg-white/15 p-4 rounded-xl border border-white/20">
                  <div className="text-2xl font-black text-white">Dual School</div>
                  <div className="text-[11px] text-rose-200 uppercase font-semibold">Cross-Disability Focus</div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 4-Semester Master Summary Table */}
        <div className="mt-14 bg-white rounded-3xl border border-[#E8E2D8] p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h4 className="text-lg sm:text-xl font-bold text-[#172A50]">
                Four-Semester Credit &amp; Marks Distribution Matrix
              </h4>
              <p className="text-xs sm:text-sm text-[#718096]">
                Comprehensive 80-Credit framework under MDU Rohtak &amp; RCI 2024 regulations
              </p>
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Full-Time Regular Degree Program</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#172A50] text-white">
                  <th className="py-3 px-4 rounded-l-xl font-bold">Semester</th>
                  <th className="py-3 px-4 font-bold">Thematic Focus</th>
                  <th className="py-3 px-4 font-bold text-center">Total Credits</th>
                  <th className="py-3 px-4 font-bold text-center">Contact Hours</th>
                  <th className="py-3 px-4 rounded-r-xl font-bold text-center">Total Marks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E2D8]">
                {syllabus.semesters.map((s) => (
                  <tr key={s.semesterNumber} className="hover:bg-[#FFFCF6] transition-colors">
                    <td className="py-3.5 px-4 font-bold text-[#172A50]">{s.semesterName}</td>
                    <td className="py-3.5 px-4 text-[#4A5568]">{s.tagline}</td>
                    <td className="py-3.5 px-4 text-center font-bold text-[#D9AD54]">{s.credits} Credits</td>
                    <td className="py-3.5 px-4 text-center text-[#718096]">
                      {s.courses.reduce((acc, c) => acc + c.hours, 0)} Hours
                    </td>
                    <td className="py-3.5 px-4 text-center font-black text-[#172A50]">{s.totalMarks} Marks</td>
                  </tr>
                ))}
                <tr className="bg-slate-50 font-black text-[#172A50]">
                  <td className="py-3.5 px-4 rounded-l-xl text-[#8B1745]">Grand Total</td>
                  <td className="py-3.5 px-4 text-[#8B1745]">
                    2-Year Regular Bachelor of Education - Special Education (SLD)
                  </td>
                  <td className="py-3.5 px-4 text-center text-[#8B1745] font-black">{syllabus.totalCredits} Credits</td>
                  <td className="py-3.5 px-4 text-center text-slate-700">2,400 Total Hours</td>
                  <td className="py-3.5 px-4 rounded-r-xl text-center text-[#8B1745] font-black">
                    {syllabus.totalMarks} Marks
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E8E2D8] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#718096]">
            <div>
              Source: Official Syllabus for B.Ed. Spl. Ed. (SLD), Department of Education, Maharshi Dayanand University Rohtak (UG-BIOSSLD.pdf).
            </div>
            <div className="flex items-center gap-3">
              <a
                href="/docs/BEd_Spl_Ed_SLD_Syllabus_MDU_RCI.pdf"
                download="BEd_Spl_Ed_SLD_Syllabus_MDU_RCI.pdf"
                className="inline-flex items-center gap-1.5 font-bold text-[#172A50] hover:text-[#8B1745] transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-[#D9AD54]" />
                <span>Download Complete PDF (1.56 MB)</span>
              </a>
              <span className="text-slate-300">•</span>
              <span className="font-semibold text-[#172A50]">
                *Evaluation strictly aligned with RCI norms
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
