import React from "react";
import type { Metadata } from "next";
import PublicLayout from "@/components/PublicLayout";
import { getOfficialDocuments } from "@/lib/dataStore";
import DocumentsClientView from "./DocumentsClientView";

export const metadata: Metadata = {
  title: "Official Approvals & Regulatory Documents | S.R. College of Education, Rohtak",
  description:
    "Verified statutory approvals, university affiliation letters, and regulatory orders from RCI, NCTE, and MDU Rohtak for S.R. College of Education, IMT Rohtak.",
};

export default function DocumentsPage() {
  const documents = getOfficialDocuments();

  return (
    <PublicLayout>
      <DocumentsClientView documents={documents} />
    </PublicLayout>
  );
}
