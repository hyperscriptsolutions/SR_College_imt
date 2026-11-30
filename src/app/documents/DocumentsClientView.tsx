"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  FileCheck,
  FileText,
  Download,
  ExternalLink,
  Eye,
  ShieldCheck,
  Building2,
  Sparkles,
  Search,
  Award,
  School,
  X,
  ChevronRight,
  Phone,
  CheckCircle2,
  Calendar,
  Layers,
} from "lucide-react";
import type { OfficialDocument } from "@/lib/dataStore";

interface DocumentsClientViewProps {
  documents: OfficialDocument[];
}

export default function DocumentsClientView({ documents }: DocumentsClientViewProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [previewingDoc, setPreviewingDoc] = useState<OfficialDocument | null>(null);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(documents.map((d) => d.category)));
    return ["All", ...cats];
  }, [documents]);

  const filteredDocs = useMemo(() => {
    return documents.filter((doc) => {
      const matchesCategory = activeCategory === "All" || doc.category === activeCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        doc.title.toLowerCase().includes(q) ||
        doc.authority.toLowerCase().includes(q) ||
        doc.orderNumber.toLowerCase().includes(q) ||
        doc.program.toLowerCase().includes(q) ||
        doc.description.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [documents, activeCategory, searchQuery]);

  const getAuthorityBadgeColor = (authority: string) => {
    if (authority.includes("RCI") || authority.includes("Rehabilitation")) {
      return "bg-amber-100 text-amber-900 border-amber-200";
    }
    if (authority.includes("NCTE")) {
      return "bg-blue-100 text-blue-900 border-blue-200";
    }
    if (authority.includes("MDU") || authority.includes("Dayanand")) {
      return "bg-purple-100 text-purple-900 border-purple-200";
    }
    return "bg-emerald-100 text-emerald-900 border-emerald-200";
  };

  return (
    <>
      {/* 1. Hero Section */}
      <section className="relative pt-32 sm:pt-40 pb-16 sm:pb-24 bg-[#172A50] text-white overflow-hidden border-b border-[#26345B]">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-white/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-[#D9AD54]/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center sm:text-left">
          {/* Breadcrumb */}
          <nav className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs text-slate-300 mb-6 backdrop-blur-xs">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-[#D9AD54]">/</span>
            <span className="text-white font-semibold">Official Documents</span>
          </nav>

          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D9AD54]/20 border border-[#D9AD54]/30 text-[#D9AD54] text-xs font-bold uppercase tracking-wider mb-4">
                <ShieldCheck className="w-4 h-4" />
                <span>Statutory Approvals &amp; Compliance</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight mb-4">
                Official Regulatory Documents &amp; <br className="hidden sm:inline" />
                <span className="text-[#D9AD54]">University Affiliation Orders</span>
              </h1>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                Direct statutory recognition orders, intake sanction letters, university affiliation certificates, and regulatory compliance documents from the <strong>Rehabilitation Council of India (RCI)</strong>, <strong>National Council for Teacher Education (NCTE)</strong>, and <strong>Maharshi Dayanand University (MDU), Rohtak</strong>.
              </p>
            </div>

            {/* Verification Stats Card */}
            <div className="w-full lg:w-auto shrink-0 bg-white/10 backdrop-blur-md border border-white/15 rounded-3xl p-6 text-white text-left shadow-xl">
              <div className="text-xs font-bold uppercase tracking-wider text-[#D9AD54] mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#D9AD54]" />
                <span>Regulatory Summary</span>
              </div>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <div className="text-xl font-black text-white">RCI Code</div>
                  <div className="text-[#D9AD54] font-semibold">HR059 (Approved)</div>
                </div>
                <div>
                  <div className="text-xl font-black text-white">NCTE Order</div>
                  <div className="text-slate-300 font-semibold">HR-1357 / 61919</div>
                </div>
                <div>
                  <div className="text-xl font-black text-white">MDU Affil.</div>
                  <div className="text-emerald-400 font-semibold">NAAC &lsquo;A+&rsquo; Accredited</div>
                </div>
                <div>
                  <div className="text-xl font-black text-white">Documents</div>
                  <div className="text-slate-300 font-semibold">{documents.length} Official Files</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Documents Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-[#FFFCF6] via-white to-[#FFFCF6] border-b border-[#E8E2D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Controls: Search & Category Tabs */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10 pb-6 border-b border-[#E8E2D8]">
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search by order no, title, authority..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E8E2D8] bg-white text-sm text-[#172A50] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#172A50]/20 focus:border-[#172A50]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Category Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    activeCategory === cat
                      ? "bg-[#172A50] text-white shadow-xs"
                      : "bg-white text-[#4A5568] hover:text-[#172A50] border border-[#E8E2D8] hover:border-[#D9AD54]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Results Count */}
          <div className="flex items-center justify-between text-xs text-slate-500 mb-6 font-medium">
            <span>
              Showing {filteredDocs.length} of {documents.length} verified official documents
            </span>
            <span>All PDF orders sourced directly from www.srcoe.com archives</span>
          </div>

          {/* Documents Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {filteredDocs.map((doc) => (
              <div
                key={doc.id}
                className="bg-white rounded-3xl border border-[#E8E2D8] p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar: Authority + Category + Size */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md border ${getAuthorityBadgeColor(
                        doc.authority
                      )}`}
                    >
                      {doc.authority.split("&")[0].trim()}
                    </span>
                    <span className="text-xs text-slate-500 font-semibold flex items-center gap-1.5">
                      <FileCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{doc.pages} {doc.pages === 1 ? "Page" : "Pages"} • {doc.fileSize}</span>
                    </span>
                  </div>

                  {/* Document Title */}
                  <h3 className="text-lg sm:text-xl font-black text-[#172A50] mb-2 leading-snug">
                    {doc.title}
                  </h3>

                  {/* Order & Date Details */}
                  <div className="p-3 rounded-2xl bg-[#FAFAF7] border border-[#E8E2D8] text-xs text-[#172A50] space-y-1.5 mb-3">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-slate-500 font-medium">Order / Ref No:</span>
                      <span className="font-bold text-right font-mono text-[11px]">{doc.orderNumber}</span>
                    </div>
                    {doc.intake && (
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-slate-500 font-medium">Sanctioned Intake:</span>
                        <span className="font-bold text-[#8B1745]">{doc.intake}</span>
                      </div>
                    )}
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-slate-500 font-medium">Date / Session:</span>
                      <span className="font-semibold">{doc.dated}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-[#4A5568] leading-relaxed mb-4">
                    {doc.description}
                  </p>
                </div>

                {/* Bottom Actions */}
                <div className="pt-4 border-t border-[#E8E2D8] flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewingDoc(doc)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#172A50] hover:bg-[#26345B] text-white text-xs font-bold transition shadow-2xs"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#D9AD54]" />
                    <span>Preview Document</span>
                  </button>

                  <a
                    href={doc.fileUrl}
                    download={doc.fileUrl.split("/").pop()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#D9AD54] hover:bg-[#c99e46] text-[#172A50] text-xs font-bold transition shadow-2xs"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF</span>
                  </a>

                  <a
                    href={doc.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl border border-[#E8E2D8] hover:bg-slate-50 text-slate-600 transition"
                    title="Open in new window"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  {doc.courseId && (
                    <Link
                      href={`/courses/${doc.courseId}`}
                      className="ml-auto text-xs font-bold text-[#8B1745] hover:underline flex items-center gap-0.5"
                    >
                      <span>Course Page</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          {filteredDocs.length === 0 && (
            <div className="text-center py-16 bg-white rounded-3xl border border-[#E8E2D8] p-8">
              <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h4 className="text-lg font-bold text-[#172A50] mb-1">No documents found</h4>
              <p className="text-xs text-slate-500 mb-4">
                No matching documents for &ldquo;{searchQuery}&rdquo;. Try another search term or reset filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All");
                }}
                className="px-4 py-2 rounded-xl bg-[#172A50] text-white text-xs font-bold"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Statutory Verification Box */}
          <div className="mt-12 p-6 rounded-3xl bg-[#172A50] text-white shadow-md border border-[#26345B]">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D9AD54] mb-1">
                  <ShieldCheck className="w-4 h-4 text-[#D9AD54]" />
                  <span>Public Inspection &amp; Statutory Compliance Notice</span>
                </div>
                <h4 className="text-base sm:text-lg font-bold text-white">
                  Preserved from Official College Domain (www.srcoe.com)
                </h4>
                <p className="text-xs text-slate-300 mt-1 max-w-3xl">
                  These regulatory documents are published in compliance with statutory disclosure norms of the Rehabilitation Council of India (RCI), National Council for Teacher Education (NCTE), and Maharshi Dayanand University (MDU), Rohtak. Original verification records can be physically inspected at the college administrative office.
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <a
                  href="tel:9896302035"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition border border-white/15"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D9AD54]" />
                  <span>Call 9896302035</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Modal PDF Viewer */}
      {previewingDoc && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl overflow-hidden shadow-2xl w-full max-w-5xl h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="bg-[#172A50] text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#D9AD54]/20 flex items-center justify-center text-[#D9AD54]">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-white line-clamp-1">
                    {previewingDoc.title}
                  </h4>
                  <div className="text-[11px] text-slate-300">
                    {previewingDoc.authority} • {previewingDoc.orderNumber}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={previewingDoc.fileUrl}
                  download={previewingDoc.fileUrl.split("/").pop()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#D9AD54] hover:bg-[#c99e46] text-[#172A50] text-xs font-bold transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>
                <a
                  href={previewingDoc.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition text-xs"
                  title="Open in new window"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewingDoc(null)}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
                  title="Close viewer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body: iFrame */}
            <div className="flex-1 bg-slate-900 relative">
              <iframe
                src={`${previewingDoc.fileUrl}#toolbar=1`}
                className="w-full h-full border-none"
                title={previewingDoc.title}
              />
            </div>

            {/* Modal Footer */}
            <div className="bg-[#FFFCF6] px-6 py-3 border-t border-[#E8E2D8] flex items-center justify-between text-xs text-slate-600">
              <span>{previewingDoc.validity}</span>
              <button
                type="button"
                onClick={() => setPreviewingDoc(null)}
                className="font-bold text-[#172A50] hover:underline"
              >
                Close Viewer
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
