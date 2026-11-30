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
  Users,
  Compass,
} from "lucide-react";
import type { MedSldSyllabus } from "@/lib/dataStore";

interface MedSldSemesterSyllabusProps {
  syllabus: MedSldSyllabus;
}

export default function MedSldSemesterSyllabus({ syllabus }: MedSldSemesterSyllabusProps) {
  const [activeAreaCode, setActiveAreaCode] = useState<string>("Area A");
  const [showPdfViewer, setShowPdfViewer] = useState<boolean>(false);
  const [expandedCourseCode, setExpandedCourseCode] = useState<string | null>("A1");

  const activeArea = syllabus.areas.find((a) => a.code === activeAreaCode) || syllabus.areas[0];

  const toggleCourseExpand = (code: string) => {
    setExpandedCourseCode((prev) => (prev === code ? null : code));
  };

  const getAreaColor = (code: string) => {
    switch (code) {
      case "Area A":
        return "bg-blue-50 text-blue-800 border-blue-200";
      case "Area B":
        return "bg-amber-50 text-amber-800 border-amber-300";
      case "Area C":
        return "bg-purple-50 text-purple-800 border-purple-200";
      case "Area D":
        return "bg-rose-50 text-rose-800 border-rose-200";
      case "Area E":
        return "bg-emerald-50 text-emerald-800 border-emerald-200";
      case "Area F":
        return "bg-teal-50 text-teal-800 border-teal-200";
      case "Area G":
        return "bg-indigo-50 text-indigo-800 border-indigo-200";
      default:
        return "bg-slate-100 text-slate-800 border-slate-200";
    }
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
            M.Ed. Special Education (SLD) <br className="hidden sm:inline" />
            <span className="text-[#8B1745]">Curriculum &amp; Credit Framework</span>
          </h2>

          <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed max-w-3xl mx-auto mb-6">
            Framed under statutory norms of the <strong>Rehabilitation Council of India (RCI) 2024</strong> (aligned with NCrF 2023 &amp; NEP 2020), affiliated with <strong>Maharshi Dayanand University (MDU), Rohtak</strong>. Prepares Master Teacher Educators, diagnostic evaluators, and educational researchers in Specific Learning Disabilities.
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto">
            <div className="p-3.5 rounded-2xl bg-white border border-[#E8E2D8] shadow-2xs text-center">
              <div className="text-xl sm:text-2xl font-black text-[#172A50]">{syllabus.duration.split("(")[0]}</div>
              <div className="text-xs text-[#718096] font-medium mt-0.5">4 Semesters Regular</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white border border-[#E8E2D8] shadow-2xs text-center">
              <div className="text-xl sm:text-2xl font-black text-[#D9AD54]">{syllabus.seats}</div>
              <div className="text-xs text-[#718096] font-medium mt-0.5">{syllabus.facultyRatio.split("(")[0]}</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white border border-[#E8E2D8] shadow-2xs text-center">
              <div className="text-xl sm:text-2xl font-black text-[#8B1745]">{syllabus.totalCredits} Credits</div>
              <div className="text-xs text-[#718096] font-medium mt-0.5">{syllabus.totalHours} Total Hours</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white border border-[#E8E2D8] shadow-2xs text-center">
              <div className="text-xl sm:text-2xl font-black text-emerald-700">RCI CRR</div>
              <div className="text-xs text-[#718096] font-medium mt-0.5">Teacher Educator Reg.</div>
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
                    Official RCI 2024 Framework
                  </span>
                  <span className="text-xs text-slate-300">259 Pages • 2.14 MB</span>
                </div>
                <h4 className="text-base sm:text-lg font-bold text-white">
                  M.Ed. LD.pdf — RCI Norms, Regulations &amp; Master Syllabus
                </h4>
                <p className="text-xs text-slate-300 mt-0.5">
                  Complete official course syllabus, credits distribution, practicum modules &amp; dissertation guidelines.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0 w-full sm:w-auto">
              <a
                href="/docs/MEd_Spl_Ed_SLD_Syllabus_RCI.pdf"
                download="M.Ed_Spl_Ed_SLD_Syllabus_RCI.pdf"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#D9AD54] hover:bg-[#c99e46] text-[#172A50] text-xs font-bold transition shadow-sm"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </a>
              <a
                href="/docs/MEd_Spl_Ed_SLD_Syllabus_RCI.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition text-xs font-semibold"
                title="Open in new window"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => setShowPdfViewer((prev) => !prev)}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white transition text-xs font-semibold"
              >
                <Eye className="w-4 h-4 text-[#D9AD54]" />
                <span>{showPdfViewer ? "Hide PDF Reader" : "Preview PDF"}</span>
              </button>
            </div>
          </div>

          {/* Embedded PDF Viewer */}
          {showPdfViewer && (
            <div className="mt-4 max-w-4xl mx-auto rounded-3xl overflow-hidden border-2 border-[#172A50]/20 shadow-xl bg-slate-900 text-left">
              <div className="bg-[#172A50] text-white px-5 py-3 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 font-medium">
                  <FileText className="w-4 h-4 text-[#D9AD54]" />
                  <span>Viewing: M.Ed. LD.pdf (RCI Official Master Framework)</span>
                </div>
                <a
                  href="/docs/MEd_Spl_Ed_SLD_Syllabus_RCI.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D9AD54] hover:underline flex items-center gap-1"
                >
                  <span>Open Fullscreen</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="h-[650px] w-full bg-slate-800">
                <iframe
                  src="/docs/MEd_Spl_Ed_SLD_Syllabus_RCI.pdf#toolbar=1"
                  className="w-full h-full border-none"
                  title="M.Ed. Special Education (SLD) Official Syllabus Viewer"
                />
              </div>
              <div className="bg-slate-100 p-3 text-center text-xs text-slate-600 border-t border-slate-200">
                Notice: If the PDF does not display inside your browser,{" "}
                <a
                  href="/docs/MEd_Spl_Ed_SLD_Syllabus_RCI.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#172A50] font-bold underline"
                >
                  click here to download or open directly
                </a>
                .
              </div>
            </div>
          )}
        </div>

        {/* 80-Credit Comprehensive Curriculum Matrix */}
        <div className="mb-12 bg-white rounded-3xl border border-[#E8E2D8] p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-[#E8E2D8]">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#8B1745]/10 text-[#8B1745] text-xs font-bold uppercase tracking-wider mb-1">
                <Layers className="w-3.5 h-3.5" />
                <span>Credit Architecture &amp; Allocation</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#172A50]">
                80 Credits Distributed Across 7 Core Curriculum Areas
              </h3>
              <p className="text-xs sm:text-sm text-[#718096] mt-0.5">
                Aligned with National Credit and Qualifications Framework (NCrF) 2023 for Master&apos;s Level Professional Teacher Education.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-2xl font-black text-[#172A50]">80 Credits</div>
                <div className="text-xs text-[#718096]">2,400 Total Hours</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {syllabus.areas.map((area) => (
              <div
                key={area.code}
                onClick={() => setActiveAreaCode(area.code)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                  activeAreaCode === area.code
                    ? "bg-[#172A50] text-white border-[#172A50] shadow-md -translate-y-0.5"
                    : "bg-[#FAFAF7] hover:bg-white text-[#172A50] border-[#E8E2D8] hover:border-[#D9AD54]"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${
                      activeAreaCode === area.code
                        ? "bg-[#D9AD54] text-[#172A50]"
                        : "bg-[#172A50]/10 text-[#172A50]"
                    }`}
                  >
                    {area.code}
                  </span>
                  <span
                    className={`text-xs font-bold ${
                      activeAreaCode === area.code ? "text-[#D9AD54]" : "text-[#8B1745]"
                    }`}
                  >
                    {area.credits} Credits
                  </span>
                </div>
                <h4 className="text-sm font-bold line-clamp-2 mb-1">{area.title.split("(")[0]}</h4>
                <div
                  className={`text-[11px] ${
                    activeAreaCode === area.code ? "text-slate-300" : "text-slate-500"
                  }`}
                >
                  {area.courses.length} {area.courses.length === 1 ? "Course/Module" : "Courses"} • {area.hours} Contact Hours
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tab Navigation for Detailed Content */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar">
          {syllabus.areas.map((area) => (
            <button
              key={area.code}
              onClick={() => setActiveAreaCode(area.code)}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all flex items-center gap-2 shrink-0 ${
                activeAreaCode === area.code
                  ? "bg-[#172A50] text-white shadow-sm"
                  : "bg-white text-[#4A5568] hover:text-[#172A50] border border-[#E8E2D8] hover:border-[#D9AD54]"
              }`}
            >
              <span>{area.code}: {area.title.split("(")[0].trim()}</span>
              <span
                className={`px-2 py-0.5 rounded text-[10px] font-black ${
                  activeAreaCode === area.code
                    ? "bg-[#D9AD54] text-[#172A50]"
                    : "bg-slate-100 text-slate-700"
                }`}
              >
                {area.credits} Cr
              </span>
            </button>
          ))}
        </div>

        {/* Active Area Detailed View */}
        <div className="bg-white rounded-3xl border border-[#E8E2D8] p-6 sm:p-8 shadow-sm mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-6 border-b border-[#E8E2D8]">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-xs font-black px-2.5 py-0.5 rounded-md border ${getAreaColor(activeArea.code)}`}>
                  {activeArea.code}
                </span>
                <span className="text-xs text-slate-500 font-semibold">
                  {activeArea.credits} Credits • {activeArea.hours} Hours • {activeArea.courses.length} {activeArea.courses.length === 1 ? "Component" : "Components"}
                </span>
              </div>
              <h3 className="text-2xl font-black text-[#172A50]">{activeArea.title}</h3>
            </div>
          </div>

          {/* Courses List */}
          <div className="space-y-4">
            {activeArea.courses.map((course) => {
              const isExpanded = expandedCourseCode === course.code;
              return (
                <div
                  key={course.code}
                  className="rounded-2xl border border-[#E8E2D8] bg-[#FAFAF7] hover:bg-white transition-all overflow-hidden"
                >
                  <div
                    onClick={() => toggleCourseExpand(course.code)}
                    className="p-5 flex items-start justify-between gap-4 cursor-pointer select-none"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#172A50] text-[#D9AD54] flex items-center justify-center font-black text-sm shrink-0 mt-0.5">
                        {course.code}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="text-xs font-bold text-[#8B1745] bg-[#8B1745]/10 px-2 py-0.5 rounded">
                            {course.credits} Credits
                          </span>
                          <span className="text-xs text-slate-500 font-medium">
                            {course.hours} Contact Hours
                          </span>
                        </div>
                        <h4 className="text-base sm:text-lg font-bold text-[#172A50]">
                          {course.title}
                        </h4>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="p-2 rounded-lg text-slate-400 hover:text-[#172A50] transition shrink-0"
                    >
                      {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="px-5 pb-5 pt-2 border-t border-[#E8E2D8]/80 bg-white">
                      <p className="text-sm text-[#4A5568] leading-relaxed mb-4">
                        {course.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-slate-500 border-t border-slate-100">
                        <span className="flex items-center gap-1.5 text-[#172A50] font-semibold">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          RCI Standardized Syllabus
                        </span>
                        <span>•</span>
                        <span>Continuous Internal Assessment + University End-Semester Examination</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Regulations, Eligibility & CRR Registration Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Eligibility Criteria */}
          <div className="rounded-3xl bg-white border border-[#E8E2D8] p-6 shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-800 flex items-center justify-center mb-4">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-[#172A50] mb-2">Admission Eligibility</h4>
            <ul className="space-y-2.5 text-xs text-[#4A5568] leading-relaxed">
              {syllabus.eligibilityCriteria.map((crit, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{crit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Scheme of Examination & Attendance */}
          <div className="rounded-3xl bg-white border border-[#E8E2D8] p-6 shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center mb-4">
              <Award className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-[#172A50] mb-2">Scheme of Examination</h4>
            <div className="space-y-3 text-xs text-[#4A5568]">
              <div>
                <span className="font-bold text-[#172A50] block">Passing Standard:</span>
                <span>{syllabus.passingCriteria}</span>
              </div>
              <div>
                <span className="font-bold text-[#172A50] block">Working Days &amp; Attendance:</span>
                <span>{syllabus.minAttendance}</span>
              </div>
              <div>
                <span className="font-bold text-[#172A50] block">Faculty Ratio:</span>
                <span>{syllabus.facultyRatio}</span>
              </div>
            </div>
          </div>

          {/* CRR Professional Teacher Educator Registration */}
          <div className="rounded-3xl bg-gradient-to-br from-[#172A50] to-[#26345B] text-white p-6 shadow-sm border border-[#26345B]">
            <div className="w-10 h-10 rounded-xl bg-[#D9AD54]/20 text-[#D9AD54] flex items-center justify-center mb-4 border border-[#D9AD54]/30">
              <School className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-[#D9AD54] mb-2">{syllabus.certification.title}</h4>
            <p className="text-xs text-slate-200 leading-relaxed mb-4">
              {syllabus.certification.description}
            </p>
            <div className="p-3 rounded-xl bg-white/10 text-[11px] text-slate-300 border border-white/10">
              <strong>Career Opportunities:</strong> Assistant Professor in B.Ed./D.Ed. Spl. Ed. colleges, Master Diagnostic Assessor, Inclusive Education Coordinator, State Research Consultant.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
