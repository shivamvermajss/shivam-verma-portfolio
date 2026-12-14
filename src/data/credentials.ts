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
 * Mapped directly to verified certificate PDFs in public/certificates/.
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
    id: "infosys-ethical-hacking",
    title: "Complete Ethical Hacking Course with Case Studies",
    issuer: "Infosys Springboard",
    issuerShort: "Infosys Springboard",
    recipient: "Shivam Verma",
    type: "Course Certification",
    category: "Course Certification",
    domain: "security",
    completionDate: "May 16, 2024",
    issueDate: "May 29, 2024",
    date: "May 2024",
    verificationUrl: "https://verify.onwingspan.com",
    fileUrl: "/certificates/infosys.pdf",
    skills: ["Ethical Hacking", "Cybersecurity", "Case Studies"],
    featured: false,
  },
  {
    id: "forage-jpmorgan-swe",
    title: "Software Engineering Job Simulation",
    issuer: "Forage",
    issuerOrganization: "JPMorgan Chase & Co.",
    issuerShort: "Forage · JPMorgan Chase",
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
