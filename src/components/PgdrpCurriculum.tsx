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
  Download,
  ExternalLink,
  Eye,
  FileCheck,
  Stethoscope,
  HeartPulse,
  Users,
} from "lucide-react";
import type { PgdrpSyllabus } from "@/lib/dataStore";

interface PgdrpCurriculumProps {
  syllabus: PgdrpSyllabus;
}

export default function PgdrpCurriculum({ syllabus }: PgdrpCurriculumProps) {
  const [activeTab, setActiveTab] = useState<"groupA" | "groupB" | "clinical" | "regulations">("groupA");
  const [expandedPaper, setExpandedPaper] = useState<string | null>("Paper I");
  const [showPdfViewer, setShowPdfViewer] = useState<boolean>(false);

  const togglePaperExpand = (paperNumber: string) => {
    setExpandedPaper((prev) => (prev === paperNumber ? null : paperNumber));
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
            P.G.D.R.P. Clinical Curriculum <br className="hidden sm:inline" />
            <span className="text-[#8B1745]">&amp; Scheme of Examination</span>
          </h2>

          <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed max-w-3xl mx-auto mb-6">
            Framed under the statutory norms and regulations of the <strong>Rehabilitation Council of India (RCI)</strong>. Prepares certified rehabilitation psychologists and counselors with direct eligibility for Central Rehabilitation Register (CRR) registration.
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto">
            <div className="p-3.5 rounded-2xl bg-white border border-[#E8E2D8] shadow-2xs text-center">
              <div className="text-xl sm:text-2xl font-black text-[#172A50]">{syllabus.duration}</div>
              <div className="text-xs text-[#718096] font-medium mt-0.5">Full-Time Regular</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white border border-[#E8E2D8] shadow-2xs text-center">
              <div className="text-xl sm:text-2xl font-black text-[#D9AD54]">{syllabus.seats}</div>
              <div className="text-xs text-[#718096] font-medium mt-0.5">{syllabus.facultyRatio}</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white border border-[#E8E2D8] shadow-2xs text-center">
              <div className="text-xl sm:text-2xl font-black text-[#8B1745]">{syllabus.totalMarks} Marks</div>
              <div className="text-xs text-[#718096] font-medium mt-0.5">500 Grp A + 100 Grp B</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white border border-[#E8E2D8] shadow-2xs text-center">
              <div className="text-xl sm:text-2xl font-black text-emerald-700">RCI Certified</div>
              <div className="text-xs text-[#718096] font-medium mt-0.5">CRR Registration</div>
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
                    Official RCI Document
                  </span>
                  <span className="text-xs text-slate-300">18 Pages • 88.6 KB</span>
                </div>
                <h4 className="text-base sm:text-lg font-bold text-white">
                  PGDRP_Revised_032017.pdf — RCI Norms &amp; Regulations
                </h4>
                <p className="text-xs text-slate-300 mt-0.5">
                  Complete official curriculum &amp; course content issued by Rehabilitation Council of India.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0 w-full sm:w-auto">
              <a
                href="/docs/PGDRP_Revised_032017.pdf"
                download="PGDRP_Revised_RCI_Syllabus.pdf"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#D9AD54] hover:bg-[#c99d44] text-[#172A50] font-bold text-xs shadow-sm transition-all cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </a>

              <a
                href="/docs/PGDRP_Revised_032017.pdf"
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
                  <span>Document Reader: P.G.D.R.P. Official Syllabus (PGDRP_Revised_032017.pdf)</span>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href="/docs/PGDRP_Revised_032017.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#D9AD54] hover:underline flex items-center gap-1"
                  >
                    <span>Full Screen</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <button
                    onClick={() => setShowPdfViewer(false)}
                    className="ml-3 text-slate-300 hover:text-white text-xs font-bold px-2 py-1 rounded bg-white/10 cursor-pointer"
                  >
                    ✕ Close
                  </button>
                </div>
              </div>
              <iframe
                src="/docs/PGDRP_Revised_032017.pdf"
                className="w-full h-[650px] border-0"
                title="PGDRP Syllabus PDF Reader"
              />
            </div>
          )}
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          <button
            onClick={() => setActiveTab("groupA")}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all shadow-2xs cursor-pointer ${
              activeTab === "groupA"
                ? "bg-[#172A50] text-white shadow-md scale-102 border border-[#172A50]"
                : "bg-white text-[#4A5568] hover:bg-[#FFFCF6] hover:text-[#172A50] border border-[#E8E2D8]"
            }`}
          >
            <BookOpen className={`w-4 h-4 ${activeTab === "groupA" ? "text-[#D9AD54]" : "text-slate-400"}`} />
            <span>Group A: Theory &amp; Practical (500 M)</span>
          </button>

          <button
            onClick={() => setActiveTab("groupB")}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all shadow-2xs cursor-pointer ${
              activeTab === "groupB"
                ? "bg-[#172A50] text-white shadow-md scale-102 border border-[#172A50]"
                : "bg-white text-[#4A5568] hover:bg-[#FFFCF6] hover:text-[#172A50] border border-[#E8E2D8]"
            }`}
          >
            <FileText className={`w-4 h-4 ${activeTab === "groupB" ? "text-[#D9AD54]" : "text-slate-400"}`} />
            <span>Group B: Counseling Records (100 M)</span>
          </button>

          <button
            onClick={() => setActiveTab("clinical")}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all shadow-2xs cursor-pointer ${
              activeTab === "clinical"
                ? "bg-[#172A50] text-white shadow-md scale-102 border border-[#172A50]"
                : "bg-white text-[#4A5568] hover:bg-[#FFFCF6] hover:text-[#172A50] border border-[#E8E2D8]"
            }`}
          >
            <Stethoscope className={`w-4 h-4 ${activeTab === "clinical" ? "text-[#D9AD54]" : "text-slate-400"}`} />
            <span>Clinical Work &amp; Placement</span>
          </button>

          <button
            onClick={() => setActiveTab("regulations")}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all shadow-2xs cursor-pointer ${
              activeTab === "regulations"
                ? "bg-[#172A50] text-white shadow-md scale-102 border border-[#172A50]"
                : "bg-white text-[#4A5568] hover:bg-[#FFFCF6] hover:text-[#172A50] border border-[#E8E2D8]"
            }`}
          >
            <Award className={`w-4 h-4 ${activeTab === "regulations" ? "text-[#D9AD54]" : "text-slate-400"}`} />
            <span>Eligibility &amp; RCI Regulations</span>
          </button>
        </div>

        {/* Tab 1: Group A Content */}
        {activeTab === "groupA" && (
          <div className="bg-white border border-[#E8E2D8] rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E8E2D8] mb-8">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8B1745] mb-1">
                  <span>Examination Structure</span>
                  <span className="text-slate-300">•</span>
                  <span>Section 4.11 RCI Scheme</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-[#172A50]">
                  Group A: Theory Papers &amp; Clinical Practical
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3.5 py-1.5 rounded-xl bg-[#172A50]/5 border border-[#172A50]/10 text-[#172A50] text-xs font-bold">
                  4 Theory Papers (400 M)
                </span>
                <span className="px-3.5 py-1.5 rounded-xl bg-purple-50 border border-purple-200 text-purple-800 text-xs font-bold">
                  1 Practical &amp; Viva (100 M)
                </span>
                <span className="px-3.5 py-1.5 rounded-xl bg-[#D9AD54]/20 border border-[#D9AD54]/30 text-[#172A50] text-xs font-black">
                  Total: 500 Marks
                </span>
              </div>
            </div>

            {/* List of Courses */}
            <div className="space-y-4">
              {syllabus.groupA.courses.map((course, idx) => {
                const isExpanded = expandedPaper === course.paperNumber;
                const isPractical = course.paperNumber === "Practical";

                return (
                  <div
                    key={course.paperNumber}
                    className={`rounded-2xl border transition-all ${
                      isExpanded
                        ? "border-[#172A50]/30 bg-[#FFFCF6] shadow-xs"
                        : "border-[#E8E2D8] bg-white hover:border-slate-300"
                    }`}
                  >
                    <div
                      onClick={() => togglePaperExpand(course.paperNumber)}
                      className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer select-none"
                    >
                      <div className="flex items-start gap-3.5">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-xs shrink-0 mt-0.5 ${
                            isPractical ? "bg-[#8B1745] text-white" : "bg-[#172A50] text-[#D9AD54]"
                          }`}
                        >
                          {idx + 1}
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className="font-mono text-xs font-bold text-[#172A50] bg-slate-100 px-2.5 py-0.5 rounded-md border border-slate-200">
                              {course.paperNumber}
                            </span>
                            <span
                              className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                                isPractical
                                  ? "bg-purple-50 text-purple-700 border-purple-200"
                                  : "bg-blue-50 text-blue-700 border-blue-200"
                              }`}
                            >
                              {isPractical ? "Clinical Practical & Viva" : "Theory Paper"}
                            </span>
                            <span className="text-[11px] font-medium text-slate-600 bg-slate-50 px-2 py-0.5 rounded border">
                              {course.hours} Contact Hours
                            </span>
                          </div>

                          <h4 className="text-base sm:text-lg font-bold text-[#172A50] leading-snug">
                            {course.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-[#4A5568] mt-1 line-clamp-2 md:line-clamp-1">
                            {course.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between md:justify-end gap-3 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100">
                        <div className="flex items-center gap-2 text-xs">
                          <div className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 font-semibold">
                            {course.duration}
                          </div>
                          <div className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold">
                            70 Final + 30 Int = {course.totalMarks} M
                          </div>
                        </div>

                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition-colors">
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </div>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="px-4 sm:px-5 pb-5 pt-2 border-t border-[#E8E2D8]/70">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white p-5 rounded-xl border border-[#E8E2D8]">
                          {/* Marks Distribution */}
                          <div className="lg:col-span-5 space-y-3">
                            <h5 className="text-xs font-bold uppercase tracking-wider text-[#172A50] flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5 text-[#D9AD54]" />
                              <span>Assessment Scheme</span>
                            </h5>

                            <div className="text-xs space-y-2 bg-[#FFFCF6] p-3.5 rounded-xl border border-[#E8E2D8]">
                              <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                                <span className="text-[#718096]">Examination Duration:</span>
                                <span className="font-bold text-[#172A50]">{course.duration}</span>
                              </div>
                              <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                                <span className="text-[#718096]">Final Examination:</span>
                                <span className="font-bold text-[#172A50]">{course.finalMarks} Marks (70%)</span>
                              </div>
                              <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                                <span className="text-[#718096]">Internal Assessment:</span>
                                <span className="font-bold text-[#172A50]">{course.internalMarks} Marks (30%)</span>
                              </div>
                              <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                                <span className="text-[#718096]">Total Maximum Marks:</span>
                                <span className="font-black text-[#8B1745]">{course.totalMarks} Marks</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-[#718096]">Minimum Passing Marks:</span>
                                <span className="font-bold text-emerald-700">50% (50 Marks)</span>
                              </div>
                            </div>

                            <p className="text-[11px] text-[#718096] bg-slate-50 p-2.5 rounded-lg border leading-relaxed">
                              Evaluated by Board of Examination consisting of 1 Internal and 1 External RCI-registered faculty member.
                            </p>
                          </div>

                          {/* Units or Clinical Description */}
                          <div className="lg:col-span-7">
                            {course.units ? (
                              <div>
                                <h5 className="text-xs font-bold uppercase tracking-wider text-[#172A50] flex items-center gap-1.5 mb-3">
                                  <BookOpen className="w-3.5 h-3.5 text-[#D9AD54]" />
                                  <span>Curriculum Units (5 Units per Paper)</span>
                                </h5>
                                <div className="space-y-2">
                                  {course.units.map((unit, uIdx) => (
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
                            ) : (
                              <div>
                                <h5 className="text-xs font-bold uppercase tracking-wider text-[#172A50] flex items-center gap-1.5 mb-3">
                                  <Stethoscope className="w-3.5 h-3.5 text-[#D9AD54]" />
                                  <span>Practical Clinical Evaluation Protocol</span>
                                </h5>
                                <p className="text-xs sm:text-sm text-[#4A5568] leading-relaxed bg-[#FFFCF6] p-4 rounded-xl border border-[#E8E2D8] mb-3">
                                  {course.description}
                                </p>
                                <div className="p-3 rounded-lg bg-purple-50 border border-purple-200 text-xs text-purple-900 font-medium">
                                  Includes client assessment, problem formulation, selection of intervention techniques, and comprehensive viva-voce before external examiners.
                                </div>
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
          </div>
        )}

        {/* Tab 2: Group B Content */}
        {activeTab === "groupB" && (
          <div className="bg-white border border-[#E8E2D8] rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E8E2D8] mb-8">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8B1745] mb-1">
                  <span>Mandatory Clinical Dossier</span>
                  <span className="text-slate-300">•</span>
                  <span>100 Marks</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-[#172A50]">
                  Group B: Submission of Five Worked-Out Counseling Records
                </h3>
              </div>

              <span className="px-4 py-2 rounded-xl bg-[#D9AD54]/20 border border-[#D9AD54]/30 text-[#172A50] text-xs font-black">
                100 Total Marks (No Internal Split)
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-sm text-[#4A5568] leading-relaxed">
                  As per RCI Regulations Section 4.7, every trainee is required to prepare and submit <strong>five fully worked-out rehabilitation counseling records</strong>. These comprehensive case files demonstrate complete professional case formulation, problem areas elicited, therapeutic techniques utilized, and step-by-step counseling processes.
                </p>

                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#172A50]">
                    Required Case Distribution:
                  </h4>
                  {syllabus.groupB.submissions[0].breakdown.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-[#FFFCF6] border border-[#E8E2D8] flex items-start gap-3 shadow-2xs"
                    >
                      <div className="w-6 h-6 rounded-lg bg-[#172A50] text-[#D9AD54] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </div>
                      <span className="text-xs sm:text-sm text-[#263238] font-semibold leading-relaxed">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#FFFCF6] border border-[#E8E2D8] rounded-2xl p-6 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#172A50] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Submission &amp; Passing Guidelines</span>
                </h4>

                <div className="text-xs space-y-2.5 text-[#4A5568]">
                  <div className="flex justify-between pb-2 border-b border-slate-200">
                    <span>Total Marks:</span>
                    <span className="font-bold text-[#172A50]">100 Marks</span>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-slate-200">
                    <span>Passing Standard:</span>
                    <span className="font-bold text-emerald-700">50% Minimum (50 Marks)</span>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-slate-200">
                    <span>Evaluation:</span>
                    <span className="font-bold text-[#172A50]">Board of Examiners</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 leading-relaxed">
                  <strong>Important:</strong> A candidate failing in Group B has to resubmit five fresh fully worked-out counseling records during the supplementary examination.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Clinical Work & Placement */}
        {activeTab === "clinical" && (
          <div className="bg-white border border-[#E8E2D8] rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm">
            <div className="pb-6 border-b border-[#E8E2D8] mb-8">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8B1745] mb-1">
                <span>Section 4.8 &amp; 4.4 RCI Norms</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-[#172A50]">
                Minimum Prescribed Clinical Work &amp; Extra-Institutional Placement
              </h3>
              <p className="text-xs sm:text-sm text-[#718096] mt-1">
                Supervised clinical hours conducted at S.R. College rehabilitation labs and partnered specialty centers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
              {syllabus.clinicalRequirements.map((req, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-[#FFFCF6] border border-[#E8E2D8] flex items-start gap-4 shadow-2xs"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#172A50] text-[#D9AD54] flex items-center justify-center shrink-0">
                    <HeartPulse className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-sm font-bold text-[#172A50]">{req.title}</h4>
                      {req.cases && (
                        <span className="px-2 py-0.5 rounded-full text-[11px] font-black bg-emerald-100 text-emerald-800">
                          {req.cases} Cases
                        </span>
                      )}
                      {req.duration && (
                        <span className="px-2 py-0.5 rounded-full text-[11px] font-black bg-[#D9AD54]/30 text-[#172A50]">
                          {req.duration}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#718096] leading-relaxed">{req.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-5 rounded-2xl bg-[#172A50] text-white flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D9AD54] text-[#172A50] text-xs font-black uppercase tracking-wider">
                  <span>1-Month External Specialty Center Posting</span>
                </div>
                <h4 className="text-base sm:text-lg font-bold">Extra-Institutional Supervised Experience</h4>
                <p className="text-xs text-slate-300 max-w-2xl">
                  During the third quarter of training, candidates are placed in external specialty centers (hospitals, inclusive schools, de-addiction centers, or child guidance clinics) to build domain specialization.
                </p>
              </div>
              <div className="shrink-0 text-center bg-white/10 p-3.5 rounded-xl border border-white/20">
                <div className="text-xl font-black text-[#D9AD54]">3rd Quarter</div>
                <div className="text-[10px] text-slate-300 uppercase font-semibold">External Placement</div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Eligibility & RCI Regulations */}
        {activeTab === "regulations" && (
          <div className="bg-white border border-[#E8E2D8] rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm">
            <div className="pb-6 border-b border-[#E8E2D8] mb-8">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8B1745] mb-1">
                <span>RCI Statutory Regulations</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-[#172A50]">
                Eligibility, Attendance &amp; Certification
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Entry Qualifications */}
              <div className="p-6 rounded-2xl bg-[#FFFCF6] border border-[#E8E2D8] space-y-3">
                <h4 className="text-sm font-bold text-[#172A50] flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-[#D9AD54]" />
                  <span>Prescribed Entry Requirements (Section 4.2)</span>
                </h4>
                <div className="space-y-2 text-xs text-[#4A5568]">
                  {syllabus.eligibilityCriteria.map((crit, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{crit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Attendance & Passing Rules */}
              <div className="p-6 rounded-2xl bg-[#FFFCF6] border border-[#E8E2D8] space-y-3">
                <h4 className="text-sm font-bold text-[#172A50] flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#D9AD54]" />
                  <span>Attendance &amp; Examination Norms</span>
                </h4>
                <div className="space-y-2 text-xs text-[#4A5568]">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>80% Minimum Attendance</strong> required to appear in the qualifying examination.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>15 Days Maximum Leave</strong> permitted during the entire 1-year training period.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>50% Passing Marks</strong> in each theory paper, practical exam, and clinical dossier.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>3 Years / 3 Attempts</strong> maximum timeframe to clear all program requirements.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Certification Card */}
            <div className="mt-6 p-6 rounded-2xl bg-gradient-to-r from-[#8B1745] to-[#681033] text-white space-y-2 shadow-md">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D9AD54]">
                <Award className="w-4 h-4" />
                <span>Statutory License &amp; Registration</span>
              </div>
              <h4 className="text-lg font-bold text-white">{syllabus.certification.title}</h4>
              <p className="text-xs sm:text-sm text-rose-100 leading-relaxed">
                {syllabus.certification.description}
              </p>
            </div>
          </div>
        )}

        {/* Master Examination Table */}
        <div className="mt-14 bg-white rounded-3xl border border-[#E8E2D8] p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h4 className="text-lg sm:text-xl font-bold text-[#172A50]">
                P.G.D.R.P. Comprehensive Scheme of Examination (600 Marks)
              </h4>
              <p className="text-xs sm:text-sm text-[#718096]">
                Reference: Section 4.11 RCI Curriculum Framework (Revised 03/2017)
              </p>
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Full-Time 1-Year Clinical Program</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#172A50] text-white">
                  <th className="py-3 px-4 rounded-l-xl font-bold">Paper / Code</th>
                  <th className="py-3 px-4 font-bold">Course Title</th>
                  <th className="py-3 px-4 font-bold text-center">Duration</th>
                  <th className="py-3 px-4 font-bold text-center">Final Exam</th>
                  <th className="py-3 px-4 font-bold text-center">Internal Assmt.</th>
                  <th className="py-3 px-4 rounded-r-xl font-bold text-center">Total Marks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E2D8]">
                {syllabus.groupA.courses.map((c) => (
                  <tr key={c.paperNumber} className="hover:bg-[#FFFCF6] transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-[#172A50]">{c.paperNumber}</td>
                    <td className="py-3.5 px-4 font-semibold text-[#2D3748]">{c.title}</td>
                    <td className="py-3.5 px-4 text-center text-[#718096]">{c.duration}</td>
                    <td className="py-3.5 px-4 text-center font-bold text-[#172A50]">{c.finalMarks}</td>
                    <td className="py-3.5 px-4 text-center text-[#718096]">{c.internalMarks}</td>
                    <td className="py-3.5 px-4 text-center font-black text-[#8B1745]">{c.totalMarks}</td>
                  </tr>
                ))}
                <tr className="hover:bg-[#FFFCF6] transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-[#8B1745]">Group B</td>
                  <td className="py-3.5 px-4 font-semibold text-[#2D3748]">
                    Submission of 5 Fully Worked-Out Counseling Records
                  </td>
                  <td className="py-3.5 px-4 text-center text-[#718096]">Dossier</td>
                  <td className="py-3.5 px-4 text-center font-bold text-[#172A50]">100</td>
                  <td className="py-3.5 px-4 text-center text-[#718096]">None</td>
                  <td className="py-3.5 px-4 text-center font-black text-[#8B1745]">100</td>
                </tr>
                <tr className="bg-slate-50 font-black text-[#172A50]">
                  <td className="py-3.5 px-4 rounded-l-xl text-[#8B1745]">Grand Total</td>
                  <td className="py-3.5 px-4 text-[#8B1745]">
                    4 Theory Papers + 1 Practical/Viva + 1 Clinical Dossier
                  </td>
                  <td className="py-3.5 px-4 text-center text-slate-700">1 Year</td>
                  <td className="py-3.5 px-4 text-center text-slate-700">450 Marks</td>
                  <td className="py-3.5 px-4 text-center text-slate-700">150 Marks</td>
                  <td className="py-3.5 px-4 rounded-r-xl text-center text-[#8B1745] font-black">
                    600 Marks
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E8E2D8] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#718096]">
            <div>
              Source: Official RCI Curriculum PGDRP_Revised_032017.pdf.
            </div>
            <div className="flex items-center gap-3">
              <a
                href="/docs/PGDRP_Revised_032017.pdf"
                download="PGDRP_Revised_RCI_Syllabus.pdf"
                className="inline-flex items-center gap-1.5 font-bold text-[#172A50] hover:text-[#8B1745] transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-[#D9AD54]" />
                <span>Download Official PDF (88.6 KB)</span>
              </a>
              <span className="text-slate-300">•</span>
              <span className="font-semibold text-[#172A50]">
                *50% Passing Marks in Each Head
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
