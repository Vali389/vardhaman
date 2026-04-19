import valuationImg from "@/assets/service-valuation.jpg";
import engineeringImg from "@/assets/service-engineering.jpg";
import laboratoryImg from "@/assets/service-laboratory.jpg";
import pmcImg from "@/assets/service-pmc.jpg";

export type ServiceAccent = "gold" | "teal" | "terracotta" | "emerald" | "royal";

export type Service = {
  slug: string;
  title: string;
  tagline: string;
  short: string;
  image: string;
  icon: string;
  accent: ServiceAccent;
  description: string;
  offerings: string[];
  process: { step: string; detail: string }[];
  popular?: boolean;
};

export const services: Service[] = [
  {
    slug: "valuation-services",
    title: "Valuation Services",
    tagline: "Reliable, IBBI-compliant asset valuations",
    short:
      "Real estate, plant & machinery and statutory valuation reports trusted by banks, courts and government bodies.",
    image: valuationImg,
    icon: "Search",
    accent: "gold",
    popular: true,
    description:
      "Our IBBI-registered valuers deliver defensible, methodology-driven valuations for land, buildings, plant, machinery and intangible assets. Reports comply with bank, legal, insurance and statutory requirements across India.",
    offerings: [
      "Real Estate (Land & Building) Valuation",
      "Asset & Plant Machinery Valuation",
      "Bank, Legal & Government Valuations",
      "IBBI & Statutory Reports",
      "Insurance & Fair Market Value",
      "Mortgage & Securitisation Valuation",
    ],
    process: [
      { step: "Site Inspection", detail: "Detailed physical inspection and data capture." },
      { step: "Market Analysis", detail: "Comparable analysis and depreciation modelling." },
      { step: "Report Drafting", detail: "Methodology-backed report compliant with statutes." },
      { step: "Delivery & Defense", detail: "Stakeholder presentation and queries handled." },
    ],
  },
  {
    slug: "design-engineering",
    title: "Design & Engineering",
    tagline: "End-to-end architectural & MEP solutions",
    short:
      "Architectural, structural and MEP design with detailed project reports — from concept sketches to construction-ready drawings.",
    image: engineeringImg,
    icon: "Compass",
    accent: "teal",
    popular: true,
    description:
      "A multi-disciplinary studio delivering architectural, structural and MEP services for residential, commercial, industrial and institutional projects. We balance aesthetics, code compliance and constructability.",
    offerings: [
      "Architectural & Structural Design",
      "MEP Design (Mechanical, Electrical, Plumbing)",
      "Detailed Project Reports (DPR)",
      "Technical Consultancy",
      "Site Planning & Master Layouts",
      "BIM Coordination & Drawings",
    ],
    process: [
      { step: "Briefing", detail: "Understand vision, constraints and statutory needs." },
      { step: "Concept Design", detail: "Iterative sketches and 3D massing." },
      { step: "Detailed Engineering", detail: "GFC drawings across all disciplines." },
      { step: "Tender & Support", detail: "BOQs, tendering and construction support." },
    ],
  },
  {
    slug: "laboratory-nabl",
    title: "Laboratory (NABL)",
    tagline: "NABL-accredited material & environmental testing",
    short:
      "Concrete, steel, soil, water and environmental testing in our NABL-accredited laboratory with verified results.",
    image: laboratoryImg,
    icon: "FlaskConical",
    accent: "emerald",
    popular: true,
    description:
      "Our NABL-accredited lab supports infrastructure and real-estate projects with reliable material, geotechnical and environmental testing — backed by trained chemists and calibrated instrumentation.",
    offerings: [
      "Material Testing (Concrete, Steel, Soil)",
      "Geotechnical Investigations",
      "Environmental Testing (Water, Soil)",
      "Quality Control & Compliance",
      "Non-Destructive Testing (NDT)",
      "Mix Design & Cube Testing",
    ],
    process: [
      { step: "Sampling", detail: "Field sampling per IS / ASTM standards." },
      { step: "Lab Testing", detail: "Calibrated equipment, trained analysts." },
      { step: "Reporting", detail: "NABL-compliant test reports issued." },
      { step: "Advisory", detail: "Interpretation and corrective recommendations." },
    ],
  },
  {
    slug: "project-management",
    title: "Project Management (PMC)",
    tagline: "On-time, on-budget construction delivery",
    short:
      "Construction supervision, QA/QC, progress monitoring and contract administration for projects of every scale.",
    image: pmcImg,
    icon: "ClipboardList",
    accent: "terracotta",
    description:
      "End-to-end Project Management Consultancy ensuring quality, cost and time discipline. We bring rigour to scheduling, contractor coordination, safety and reporting.",
    offerings: [
      "Construction Supervision",
      "Quality Assurance & Control (QA/QC)",
      "Progress Monitoring & Reporting",
      "Contract Administration",
      "Safety & HSE Oversight",
      "Cost & Schedule Control",
    ],
    process: [
      { step: "Planning", detail: "WBS, schedules and quality plans." },
      { step: "Mobilisation", detail: "Team and contractor coordination." },
      { step: "Execution", detail: "Daily supervision, QA/QC, safety." },
      { step: "Handover", detail: "Snagging, documentation and closeout." },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
