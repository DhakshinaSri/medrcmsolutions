import { useRef } from "react";
import { motion, useInView } from "motion/react";
import * as Accordion from "@radix-ui/react-accordion";
import {
  Code2, FileText, RefreshCw, DollarSign, AlertCircle,
  FileSearch, CheckCircle, BarChart3, Users,
  Star, Shield, Zap, Settings, Lock, Heart,
  ChevronDown, Building2,
} from "lucide-react";

const GREEN = "#619E5F";
const BLUE = "#1C80B9";
const NAVY = "#164995";
const ACCENT_CYCLE = [BLUE, GREEN, NAVY];

/* ── Data ─────────────────────────────────── */
const SERVICES = [
  {
    id: "coding",
    num: "01",
    name: "Medical Coding Services",
    Icon: Code2,
    color: BLUE,
    desc: "Accurate medical coding forms the foundation of an effective revenue cycle. Our experienced coding professionals assign appropriate diagnostic and procedural codes while maintaining compliance with industry standards and payer guidelines.",
    listLabel: "Specialties We Support",
    items: [
      "Evaluation & Management","Internal Medicine","Cardiology","Orthopedics",
      "General Surgery","Pediatrics","Obstetrics & Gynecology","Neurology",
      "Oncology","Gastroenterology","Dermatology","Radiology",
      "Emergency Medicine","Anesthesia","Pathology","Ophthalmology",
    ],
  },
  {
    id: "billing",
    num: "02",
    name: "Medical Billing Services",
    Icon: FileText,
    color: GREEN,
    desc: "Our medical billing solutions streamline billing workflows, improve claim accuracy, accelerate reimbursements, and enhance financial performance.",
    listLabel: "Services include",
    items: [
      "Charge Entry","Claims Submission","Payment Posting","Insurance Follow-Up",
      "Patient Billing","Billing Reconciliation","Electronic Claims Processing","Financial Reporting",
    ],
  },
  {
    id: "rcm",
    num: "03",
    name: "Revenue Cycle Management",
    Icon: RefreshCw,
    color: NAVY,
    desc: "We provide end-to-end revenue cycle services covering every stage of the patient financial journey.",
    listLabel: "Our RCM services include",
    items: [
      "Patient Registration","Insurance Verification","Prior Authorization","Medical Coding",
      "Charge Capture","Claims Processing","Payment Posting","Accounts Receivable Management",
      "Denial Management","Revenue Analytics",
    ],
  },
  {
    id: "ar",
    num: "04",
    name: "Accounts Receivable Management",
    Icon: DollarSign,
    color: BLUE,
    desc: "We help healthcare organizations improve cash flow by reducing outstanding receivables and accelerating collections.",
    listLabel: "Services include",
    items: [
      "AR Follow-Up","Aging Analysis","Insurance Collections","Patient Collections",
      "Claim Status Tracking","Payment Resolution","Outstanding Claims Recovery",
    ],
  },
  {
    id: "denial",
    num: "05",
    name: "Denial Management",
    Icon: AlertCircle,
    color: GREEN,
    desc: "Our specialists identify denial trends, resolve claim issues, implement corrective actions, and reduce future denials.",
    listLabel: "Services include",
    items: [
      "Denial Analysis","Appeals Management","Root Cause Analysis",
      "Documentation Review","Corrective Action Planning","Performance Reporting",
    ],
  },
  {
    id: "cdi",
    num: "06",
    name: "Clinical Documentation Improvement (CDI)",
    Icon: FileSearch,
    color: NAVY,
    desc: "We assist healthcare providers in improving clinical documentation quality to support accurate coding, compliance, reimbursement, and patient care.",
    listLabel: "Our CDI services include",
    items: [
      "Documentation Review","Physician Education","Clinical Query Management",
      "Coding Accuracy Improvement","Documentation Audits",
    ],
  },
  {
    id: "audit",
    num: "07",
    name: "Medical Auditing & Compliance",
    Icon: CheckCircle,
    color: BLUE,
    desc: "Maintaining compliance is essential for healthcare organizations.",
    listLabel: "Our auditing services include",
    items: [
      "Coding Audits","Billing Audits","Documentation Audits",
      "Compliance Reviews","Risk Assessment","Regulatory Guidance",
    ],
  },
  {
    id: "analytics",
    num: "08",
    name: "Healthcare Analytics & Reporting",
    Icon: BarChart3,
    color: GREEN,
    desc: "We provide actionable business intelligence through customized reports and performance dashboards.",
    listLabel: "Reports include",
    items: [
      "Revenue Performance","Denial Trends","Collection Performance","Coding Accuracy",
      "Financial KPIs","Productivity Metrics","AR Aging Reports",
    ],
  },
  {
    id: "staffing",
    num: "09",
    name: "Healthcare Staffing Solutions",
    Icon: Users,
    color: NAVY,
    desc: "We provide trained healthcare professionals to support hospitals, clinics, healthcare BPOs, and medical organizations.",
    listLabel: "Staffing includes",
    items: [
      "Medical Coders","Medical Billers","AR Analysts","Claims Specialists",
      "Healthcare Process Executives","Clinical Documentation Specialists",
      "Quality Analysts","Team Leaders",
    ],
  },
];

const INDUSTRIES = [
  "Multispecialty Hospitals","Physician Practices","Specialty Clinics",
  "Diagnostic Laboratories","Imaging Centers","Ambulatory Surgery Centers",
  "Rehabilitation Centers","Healthcare BPO Companies","Medical Colleges",
  "Health Insurance Organizations","Telemedicine Providers","Healthcare Technology Companies",
];

const WHY_CHOOSE = [
  { title: "Specialized Healthcare Expertise", desc: "Our professionals possess deep knowledge of healthcare revenue cycle processes, coding standards, and payer requirements.", Icon: Star, color: BLUE },
  { title: "Accuracy & Compliance", desc: "We maintain rigorous quality assurance processes to ensure coding accuracy, billing compliance, and regulatory adherence.", Icon: Shield, color: GREEN },
  { title: "Technology-Enabled Operations", desc: "We leverage modern healthcare technology and automation to improve productivity and operational efficiency.", Icon: Zap, color: NAVY },
  { title: "Customized Service Models", desc: "Every healthcare organization has unique operational requirements. We tailor our services to match your workflows and objectives.", Icon: Settings, color: BLUE },
  { title: "Data Security", desc: "We follow strict information security practices to safeguard sensitive healthcare and financial information.", Icon: Lock, color: GREEN },
  { title: "Long-Term Partnership", desc: "We focus on building trusted relationships through consistent performance, transparency, and continuous improvement.", Icon: Heart, color: NAVY },
];

const PROCESS_STEPS = [
  "Client Consultation","Workflow Assessment","Process Planning","Service Implementation",
  "Quality Assurance","Performance Monitoring","Continuous Improvement","Ongoing Client Support",
];

/* ── Root ─────────────────────────────────── */
export default function ServicesPage() {
  return (
    <>
      <style>{`
        /* Radix Accordion height animation */
        .acc-content {
          overflow: hidden;
        }
        .acc-content[data-state="open"] {
          animation: accOpen 0.34s cubic-bezier(0.16,1,0.3,1);
        }
        .acc-content[data-state="closed"] {
          animation: accClose 0.26s cubic-bezier(0.4,0,1,1);
        }
        @keyframes accOpen {
          from { height: 0; opacity: 0; }
          to   { height: var(--radix-accordion-content-height); opacity: 1; }
        }
        @keyframes accClose {
          from { height: var(--radix-accordion-content-height); opacity: 1; }
          to   { height: 0; opacity: 0; }
        }
        /* Chevron rotate */
        .acc-trigger[data-state="open"] .acc-chevron {
          transform: rotate(180deg);
        }
        .acc-chevron {
          transition: transform 0.3s ease;
          flex-shrink: 0;
        }
        /* Why-choose / industry cards */
        .feat-card {
          transition: transform 0.32s cubic-bezier(0.16,1,0.3,1),
                      box-shadow 0.32s cubic-bezier(0.16,1,0.3,1);
        }
        .feat-card:hover {
          transform: perspective(640px) translateY(-6px) translateZ(12px);
          box-shadow: 0 24px 60px rgba(22,73,149,0.13);
        }
        .feat-card:hover .feat-bar { width: 3.5rem; }
        .feat-bar { transition: width 0.3s ease; }
        /* Floating dot grid BG */
        @keyframes floatA {
          0%,100% { transform: translateY(0px) rotate(0deg); }
          50%      { transform: translateY(-14px) rotate(5deg); }
        }
        @keyframes floatB {
          0%,100% { transform: translateY(0px); }
          50%      { transform: translateY(-10px); }
        }
        /* Process step connector */
        @keyframes drawLine {
          from { width: 0; }
          to   { width: 100%; }
        }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(28,128,185,0.3); border-radius: 2px; }
      `}</style>

      <main className="bg-white overflow-x-hidden" style={{ fontFamily: "'DM Sans', sans-serif" }}>
        <HeroSection />
        <ServicesSection />
        <IndustriesSection />
        <WhyChooseSection />
        <WorkProcessSection />
      </main>
    </>
  );
}

/* ═══════════════════════════════════════
   HERO
═══════════════════════════════════════ */
function HeroSection() {
  return (
    <section
      className="relative overflow-hidden flex items-center"
      style={{ background: NAVY, minHeight: "360px" }}
    >
      {/* Grid texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(97,158,95,0.07) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(97,158,95,0.07) 1px, transparent 1px)`,
          backgroundSize: "56px 56px",
        }}
        aria-hidden="true"
      />

      {/* Right glow */}
      <div
        className="absolute top-0 right-0 pointer-events-none"
        style={{ width: "560px", height: "560px", borderRadius: "50%", background: `radial-gradient(circle, ${BLUE}28, transparent 65%)`, filter: "blur(50px)" }}
        aria-hidden="true"
      />
      {/* Left teal glow */}
      <div
        className="absolute bottom-0 left-0 pointer-events-none"
        style={{ width: "360px", height: "360px", borderRadius: "50%", background: `radial-gradient(circle, ${GREEN}18, transparent 65%)`, filter: "blur(40px)" }}
        aria-hidden="true"
      />

      {/* Floating geometric accents */}
      <div style={{ position: "absolute", top: "18%", right: "8%", width: 44, height: 44, border: `2px solid ${GREEN}60`, background: `${GREEN}12`, borderRadius: "10px", transform: "rotate(22deg)", animation: "floatA 6s ease-in-out infinite" }} aria-hidden="true" />
      <div style={{ position: "absolute", bottom: "22%", right: "20%", width: 22, height: 22, background: `${BLUE}30`, border: `1.5px solid ${BLUE}60`, borderRadius: "50%", animation: "floatB 4s ease-in-out 1s infinite" }} aria-hidden="true" />
      <div style={{ position: "absolute", top: "55%", left: "8%", width: 16, height: 16, background: `${GREEN}40`, borderRadius: "4px", transform: "rotate(40deg)", animation: "floatA 7s ease-in-out 2s infinite" }} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-16 py-20 lg:py-24">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55 }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="flex gap-[5px]">
            <span className="block w-7 h-[3px] rounded-full" style={{ background: GREEN }} />
            <span className="block w-4 h-[3px] rounded-full" style={{ background: BLUE }} />
            <span className="block w-2 h-[3px] rounded-full" style={{ background: "rgba(255,255,255,0.5)" }} />
          </div>
          <span className="text-[11px] font-bold tracking-[0.22em] uppercase" style={{ color: GREEN }}>
            MedRCM Solutions
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-end">
          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(2.8rem, 5vw, 4.6rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.06,
              color: "white",
            }}
          >
            Our{" "}
            <span
              className="relative inline-block"
              style={{ color: GREEN }}
            >
              Services
              <span
                className="absolute -bottom-2 left-0 w-full h-[3px] rounded-full"
                style={{ background: `linear-gradient(to right, ${GREEN}, ${BLUE})` }}
                aria-hidden="true"
              />
            </span>
          </motion.h1>

          {/* Service count pill strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap gap-2 lg:justify-end"
          >
            {SERVICES.map((s, i) => (
              <span
                key={s.id}
                className="text-[11px] font-semibold px-3 py-1.5 rounded-full"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  color: "rgba(255,255,255,0.7)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  animation: `floatB ${3.5 + i * 0.3}s ease-in-out ${i * 0.1}s infinite`,
                }}
              >
                {s.name}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Wave transition */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 1440 72" fill="none" preserveAspectRatio="none" className="w-full block" style={{ height: "72px" }}>
          <path d="M0,72 L0,36 Q360,0 720,36 Q1080,72 1440,24 L1440,72 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════
   SERVICES ACCORDION
═══════════════════════════════════════ */
function ServicesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="relative bg-white py-20 lg:py-28 overflow-hidden">
      {/* Faint dot texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: `radial-gradient(circle, rgba(28,128,185,0.045) 1.5px, transparent 1.5px)`, backgroundSize: "38px 38px" }}
        aria-hidden="true"
      />

      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-6 lg:px-16">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="mb-14"
        >
          <div className="flex items-center gap-2 mb-5" aria-hidden="true">
            <div className="w-2 h-2 rounded-full" style={{ background: BLUE }} />
            <div className="w-2 h-2 rounded-full" style={{ background: GREEN }} />
            <div className="w-2 h-2 rounded-full" style={{ background: NAVY }} />
          </div>
          <h2
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(2rem, 3.4vw, 3.2rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: NAVY,
              lineHeight: 1.1,
            }}
          >
            Specialized{" "}
            <span style={{ color: BLUE }}>Healthcare Services</span>
          </h2>
        </motion.div>

        {/* Accordion */}
        <Accordion.Root type="single" defaultValue="coding" collapsible>
          <div className="flex flex-col gap-3">
            {SERVICES.map((svc, i) => (
              <motion.div
                key={svc.id}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.045, ease: [0.25, 1, 0.5, 1] }}
              >
                <Accordion.Item value={svc.id}>
                  <Accordion.Header>
                    <Accordion.Trigger
                      className="acc-trigger w-full text-left"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "16px",
                        padding: "20px 24px",
                        background: "white",
                        border: `1px solid rgba(22,73,149,0.09)`,
                        borderRadius: "16px",
                        cursor: "pointer",
                        transition: "background 0.2s ease, border-color 0.2s ease",
                        width: "100%",
                      }}
                    >
                      {/* Colored icon badge */}
                      <div
                        className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center"
                        style={{ background: `${svc.color}16`, border: `1.5px solid ${svc.color}35` }}
                        aria-hidden="true"
                      >
                        <svc.Icon size={20} color={svc.color} strokeWidth={1.8} />
                      </div>


                      {/* Name */}
                      <span
                        className="flex-1 font-semibold text-base lg:text-lg"
                        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: NAVY, letterSpacing: "-0.01em" }}
                      >
                        {svc.name}
                      </span>

                      {/* Chevron */}
                      <ChevronDown
                        className="acc-chevron flex-shrink-0"
                        size={20}
                        color={`${NAVY}70`}
                      />
                    </Accordion.Trigger>
                  </Accordion.Header>

                  <Accordion.Content className="acc-content">
                    <div
                      style={{
                        border: `1px solid rgba(22,73,149,0.09)`,
                        borderTop: "none",
                        borderRadius: "0 0 16px 16px",
                        background: `${svc.color}04`,
                        padding: "28px 24px 28px",
                      }}
                    >
                      {/* Top accent bar */}
                      <div
                        className="h-[2px] rounded-full mb-6"
                        style={{ background: `linear-gradient(to right, ${svc.color}, ${svc.color}30)`, width: "80px" }}
                        aria-hidden="true"
                      />

                      {/* Two-column layout: desc + items */}
                      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-8 lg:gap-12">
                        {/* Description */}
                        <div>
                          <p
                            style={{
                              color: NAVY,
                              fontSize: "clamp(0.95rem, 1.1vw, 1.05rem)",
                              lineHeight: 1.85,
                              fontWeight: 500,
                            }}
                          >
                            {svc.desc}
                          </p>
                        </div>

                        {/* Items */}
                        <div>
                          <p
                            className="text-xs font-bold tracking-[0.18em] uppercase mb-4"
                            style={{ color: svc.color }}
                          >
                            {svc.listLabel}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {svc.items.map((item) => (
                              <span
                                key={item}
                                className="text-sm font-medium px-3 py-1.5 rounded-lg"
                                style={{
                                  background: `${svc.color}10`,
                                  color: NAVY,
                                  border: `1px solid ${svc.color}28`,
                                  fontWeight: 500,
                                }}
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Accordion.Content>
                </Accordion.Item>
              </motion.div>
            ))}
          </div>
        </Accordion.Root>
      </div>

      {/* Wave into Industries */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none" className="w-full block" style={{ height: "80px" }}>
          <path d="M0,80 L0,38 Q360,0 720,40 Q1080,80 1440,26 L1440,80 Z" fill={NAVY} />
        </svg>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════
   INDUSTRIES WE SERVE
═══════════════════════════════════════ */
function IndustriesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden" style={{ background: NAVY }}>
      {/* Texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(97,158,95,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(97,158,95,0.05) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
        aria-hidden="true"
      />
      {/* Glow spots */}
      <div className="absolute top-0 right-1/4 pointer-events-none" style={{ width: "400px", height: "400px", borderRadius: "50%", background: `radial-gradient(circle, ${BLUE}20, transparent 70%)`, filter: "blur(55px)" }} aria-hidden="true" />
      <div className="absolute bottom-0 left-1/4 pointer-events-none" style={{ width: "340px", height: "340px", borderRadius: "50%", background: `radial-gradient(circle, ${GREEN}15, transparent 70%)`, filter: "blur(45px)" }} aria-hidden="true" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-[2px] rounded-full" style={{ background: GREEN }} />
            <span className="text-[11px] font-bold tracking-[0.22em] uppercase" style={{ color: GREEN }}>
              Industries We Serve
            </span>
          </div>
          <h2
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(2rem, 3.4vw, 3.2rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "white",
              lineHeight: 1.1,
            }}
          >
            Our services{" "}
            <span style={{ color: GREEN }}>support</span>
          </h2>
        </motion.div>

        {/* Industry grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {INDUSTRIES.map((industry, i) => {
            const accent = ACCENT_CYCLE[i % 3];
            const col = i % 4;
            const row = Math.floor(i / 4);
            return (
              <motion.div
                key={industry}
                initial={{ opacity: 0, y: 22 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: row * 0.08 + col * 0.05 }}
              >
                <div
                  className="feat-card group relative flex items-start gap-4 p-5 rounded-2xl"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  {/* Icon */}
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: `${accent}20`, border: `1.5px solid ${accent}40` }}
                    aria-hidden="true"
                  >
                    <Building2 size={18} color={accent} strokeWidth={1.8} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p
                      className="font-semibold text-sm leading-snug"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "white", fontWeight: 600 }}
                    >
                      {industry}
                    </p>
                    {/* Bottom accent */}
                    <div className="feat-bar mt-3 h-[2px] rounded-full w-6" style={{ background: accent }} aria-hidden="true" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Wave into Why Choose */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none" className="w-full block" style={{ height: "80px" }}>
          <path d="M0,0 Q360,80 720,40 Q1080,0 1440,56 L1440,80 L0,80 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════
   WHY CHOOSE MEDRCM
═══════════════════════════════════════ */
function WhyChooseSection() {
  const headRef = useRef(null);
  const gridRef = useRef(null);
  const headInView = useInView(headRef, { once: true, margin: "-60px" });
  const gridInView = useInView(gridRef, { once: true, margin: "-60px" });

  return (
    <section className="relative bg-white py-24 lg:py-32 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: `radial-gradient(circle, rgba(22,73,149,0.04) 1.5px, transparent 1.5px)`, backgroundSize: "38px 38px" }}
        aria-hidden="true"
      />
      <div className="absolute -bottom-20 -right-20 pointer-events-none" style={{ width: "480px", height: "480px", borderRadius: "50%", background: `radial-gradient(circle, ${GREEN}08, transparent 70%)`, filter: "blur(40px)" }} aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16">
        {/* Heading */}
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 28 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="mb-14"
        >
          <div className="flex items-center gap-2 mb-5" aria-hidden="true">
            <div className="w-2 h-2 rounded-full" style={{ background: GREEN }} />
            <div className="w-2 h-2 rounded-full" style={{ background: BLUE }} />
            <div className="w-2 h-2 rounded-full" style={{ background: NAVY }} />
          </div>
          <h2
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(2rem, 3.4vw, 3.2rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: NAVY,
              lineHeight: 1.1,
            }}
          >
            Why Choose{" "}
            <span
              className="relative inline-block"
              style={{ color: BLUE }}
            >
              MedRCM Solutions
              <span className="absolute -bottom-2 left-0 w-full h-[3px] rounded-full" style={{ background: `linear-gradient(to right, ${GREEN}, ${BLUE})` }} aria-hidden="true" />
            </span>
          </h2>
        </motion.div>

        {/* Cards */}
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE.map((item, i) => {
            const col = i % 3;
            const row = Math.floor(i / 3);
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 28 }}
                animate={gridInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: row * 0.08 + col * 0.06, ease: [0.25, 1, 0.5, 1] }}
                className="h-full"
              >
                <div
                  className="feat-card group relative bg-white h-full"
                  style={{ borderRadius: "20px", border: "1px solid rgba(22,73,149,0.08)", overflow: "hidden" }}
                >
                  {/* Top bar */}
                  <div className="absolute top-0 left-0 right-0 h-[4px]" style={{ background: item.color }} aria-hidden="true" />

                  {/* Ghost number */}
                  <div
                    className="absolute bottom-2 right-3 select-none pointer-events-none font-extrabold"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "6rem", lineHeight: 1, color: `${item.color}06`, fontWeight: 800 }}
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>

                  <div className="relative p-7 pt-8">
                    {/* Icon */}
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                      style={{ background: `${item.color}14`, border: `1.5px solid ${item.color}30` }}
                      aria-hidden="true"
                    >
                      <item.Icon size={22} color={item.color} strokeWidth={1.8} />
                    </div>

                    {/* Title */}
                    <h3
                      style={{
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        color: NAVY,
                        fontWeight: 700,
                        fontSize: "clamp(1rem, 1.15vw, 1.12rem)",
                        letterSpacing: "-0.01em",
                        lineHeight: 1.3,
                        marginBottom: "12px",
                      }}
                    >
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p
                      style={{
                        color: NAVY,
                        fontSize: "clamp(0.92rem, 1vw, 1rem)",
                        lineHeight: 1.82,
                        fontWeight: 500,
                      }}
                    >
                      {item.desc}
                    </p>

                    {/* Animated bar */}
                    <div className="feat-bar mt-6 h-[2.5px] rounded-full w-8" style={{ background: `linear-gradient(to right, ${item.color}, ${item.color}50)` }} aria-hidden="true" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Wave into Work Process */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none" className="w-full block" style={{ height: "80px" }}>
          <path d="M0,80 L0,38 Q360,0 720,40 Q1080,80 1440,24 L1440,80 Z" fill={BLUE} />
        </svg>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════
   WORK PROCESS
═══════════════════════════════════════ */
function WorkProcessSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const ROW1 = PROCESS_STEPS.slice(0, 4);
  const ROW2 = PROCESS_STEPS.slice(4);

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden" style={{ background: BLUE }}>
      {/* Texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
          backgroundSize: "52px 52px",
        }}
        aria-hidden="true"
      />

      {/* Decorative rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" style={{ width: "700px", height: "700px" }}>
        {[340, 270, 200].map((r, i) => (
          <div key={i} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: r, height: r, borderRadius: "50%", border: `1px solid rgba(255,255,255,${0.04 + i * 0.02})` }} />
          </div>
        ))}
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="mb-16 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-12" style={{ background: "rgba(255,255,255,0.4)" }} aria-hidden="true" />
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-white opacity-80">Our Work Process</span>
            <div className="h-px w-12" style={{ background: "rgba(255,255,255,0.4)" }} aria-hidden="true" />
          </div>
          <h2
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(2rem, 3.4vw, 3.2rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "white",
              lineHeight: 1.1,
            }}
          >
            How We{" "}
            <span
              style={{
                display: "inline-block",
                background: "rgba(255,255,255,0.15)",
                borderRadius: "10px",
                paddingLeft: "0.35em",
                paddingRight: "0.35em",
                backdropFilter: "blur(8px)",
              }}
            >
              Work
            </span>
          </h2>
        </motion.div>

        {/* Step rows */}
        <div className="space-y-6 lg:space-y-8">
          {[ROW1, ROW2].map((row, rowIdx) => (
            <div key={rowIdx} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
              {row.map((step, colIdx) => {
                const globalIdx = rowIdx * 4 + colIdx;
                const isLast = colIdx === row.length - 1;
                return (
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, y: 24 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.55, delay: rowIdx * 0.2 + colIdx * 0.08 }}
                    className="relative"
                  >

                    <div
                      style={{
                        background: "rgba(255,255,255,0.1)",
                        border: "1px solid rgba(255,255,255,0.18)",
                        borderRadius: "18px",
                        padding: "24px 20px",
                        backdropFilter: "blur(8px)",
                        position: "relative",
                      }}
                    >
                      {/* Step number circle */}
                      <div
                        className="w-14 h-14 rounded-full flex items-center justify-center mb-5 mx-auto"
                        style={{
                          background: globalIdx % 2 === 0 ? GREEN : "rgba(255,255,255,0.15)",
                          border: `2px solid ${globalIdx % 2 === 0 ? GREEN : "rgba(255,255,255,0.3)"}`,
                          fontFamily: "'Plus Jakarta Sans', sans-serif",
                          fontSize: "1.4rem",
                          fontWeight: 800,
                          color: "white",
                        }}
                        aria-hidden="true"
                      >
                        {globalIdx + 1}
                      </div>

                      {/* Step name */}
                      <p
                        className="text-center font-semibold"
                        style={{
                          fontFamily: "'Plus Jakarta Sans', sans-serif",
                          color: "white",
                          fontSize: "clamp(0.9rem, 1vw, 1rem)",
                          fontWeight: 600,
                          lineHeight: 1.4,
                        }}
                      >
                        {step}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}