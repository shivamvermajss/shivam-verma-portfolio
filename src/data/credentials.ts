import { VerifiedCredential, CredentialFilterId } from "@/types/portfolio";

export interface CredentialFilterOption {
  id: CredentialFilterId;
  label: string;
}

export const CREDENTIAL_FILTERS: CredentialFilterOption[] = [
  { id: "all", label: "ALL" },
  { id: "ai", label: "AI & CLOUD" },
  { id: "full-stack", label: "FULL STACK" },
  { id: "software-engineering", label: "SOFTWARE ENG" },
  { id: "security", label: "SECURITY" },
];

/**
 * AUTHORITATIVE VERIFIED CREDENTIALS DATASET
 * Sourced directly from verified certificate documentation in public/certificates/.
 * Zero synthetic claims, fabricated credential IDs, or unbacked skills.
 */
export const credentialsData: VerifiedCredential[] = [
  {
    id: "oracle-ai-foundations",
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issuer: "Oracle",
    issuerShort: "Oracle",
    type: "Professional Certification",
    category: "Professional Certification",
    domain: "ai",
    issueDate: "November 05, 2025",
    date: "Nov 2025",
    fileUrl: "/certificates/oracle-ai.pdf",
    credentialId: "103093690OCI25AICFA",
    skills: ["AI Foundations", "Cloud Architecture", "Generative AI"],
    featured: true,
    isPriority: true,
  },
  {
    id: "infosys-python",
    title: "Python Certification – Infosys Springboard",
    issuer: "Infosys Springboard",
    issuerShort: "Infosys Springboard",
    recipient: "Shivam Verma",
    type: "Course Certification",
    category: "Course Certification",
    domain: "software-engineering",
    date: "Certified",
    skills: ["Python", "Programming Fundamentals", "Problem Solving"],
    featured: false,
  },
  {
    id: "forage-jpmorgan-swe",
    title: "Software Engineering Job Simulation – Forage",
    issuer: "Forage",
    issuerOrganization: "JPMorgan Chase & Co.",
    issuerShort: "Forage · JPMorgan Chase & Co.",
    type: "Certificate of Completion",
    category: "Job Simulation",
    domain: "software-engineering",
    issueDate: "November 15, 2025",
    date: "Nov 2025",
    fileUrl: "/certificates/jpmorgan.pdf",
    enrolmentCode: "8bTch9bZ3i4yuY2a9",
    userVerificationCode: "gSW8MoYhEMPtwL7Nc",
    skills: ["REST APIs", "Kafka", "H2 Database"],
    featured: false,
  },
];
