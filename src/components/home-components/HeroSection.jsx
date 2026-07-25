import { useRef } from "react";
import { motion, useInView } from "motion/react";

const TEAL = "#25BBAE";
const BLUE = "#0B6FCE";
const NAVY = "#051131";

const SERVICES = [
  "Medical Coding Services",
  "Medical Billing Services",
  "Revenue Cycle Management",
  "Accounts Receivable Management",
  "Clinical Documentation Improvement (CDI)",
  "Medical Transcription",
  "Healthcare BPO Services",
  "Denial Management",
  "Insurance Verification",
  "Prior Authorization",
  "Healthcare Analytics",
  "Medical Auditing",
  "Healthcare Staffing Solutions",
  "Healthcare IT Consulting",
];

const ACCENT_CYCLE = [BLUE, TEAL, NAVY];

export default function HeroSection() {
  return (
    <>
      <style>{`
        @keyframes floatB {
          0%,100% { transform: translateY(0px) rotate(0deg); }
          50%      { transform: translateY(-10px) rotate(-3deg); }
        }
        @keyframes slideIn {
          from { stroke-dashoffset: 600; }
          to   { stroke-dashoffset: 0; }
        }
        .svc-card {
          transition: transform 0.32s cubic-bezier(0.16,1,0.3,1),
                      box-shadow 0.32s cubic-bezier(0.16,1,0.3,1);
        }
        .svc-card:hover {
          transform: perspective(700px) translateY(-6px) translateZ(14px);
          box-shadow: 0 24px 64px rgba(5,17,49,0.13), 0 4px 18px rgba(11,111,206,0.09);
        }
        .svc-card:hover .svc-line {
          width: 3.5rem;
        }
        .svc-line {
          transition: width 0.3s ease;
        }
        /* scrollbar hide */
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(11,111,206,0.3); border-radius: 2px; }
      `}</style>

      <div
        className="bg-white overflow-x-hidden"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        <HeroHeader />
        <AboutSection />
        <ServicesSection />
      </div>
    </>
  );
}

/* ─────────────────────────────────────────
   HERO HEADER (Centered Layout)
───────────────────────────────────────── */
function HeroHeader() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
      {/* Dot-grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(5,17,49,0.055) 1.5px, transparent 1.5px)`,
          backgroundSize: "44px 44px",
        }}
      />

      {/* Top ambient glow */}
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          width: "700px",
          height: "700px",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${BLUE}12 0%, transparent 65%)`,
        }}
      />

      {/* Floating organic shape */}
      <div
        className="absolute -top-12 right-10 pointer-events-none hidden lg:block"
        style={{
          width: "480px",
          height: "480px",
          background: `linear-gradient(135deg, ${TEAL}09, ${BLUE}0b)`,
          borderRadius: "30% 70% 60% 40% / 45% 35% 65% 55%",
          animation: "floatB 9s ease-in-out infinite",
        }}
      />

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 lg:px-16 py-24 text-center flex flex-col items-center justify-center">
        {/* Eyebrow indicator */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="flex items-center gap-3 mb-9 justify-center"
        >
          <div className="flex gap-[5px] items-center">
            <span className="block w-7 h-[3px] rounded-full" style={{ background: TEAL }} />
            <span className="block w-4 h-[3px] rounded-full" style={{ background: BLUE }} />
            <span className="block w-2 h-[3px] rounded-full" style={{ background: NAVY }} />
          </div>
          <span
            className="text-[11px] font-bold tracking-[0.22em] uppercase"
            style={{ color: TEAL }}
          >
            MedRCM Solutions
          </span>
          <div className="flex gap-[5px] items-center">
            <span className="block w-2 h-[3px] rounded-full" style={{ background: NAVY }} />
            <span className="block w-4 h-[3px] rounded-full" style={{ background: BLUE }} />
            <span className="block w-7 h-[3px] rounded-full" style={{ background: TEAL }} />
          </div>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: "clamp(2.6rem, 5.2vw, 4.8rem)",
            fontWeight: 800,
            letterSpacing: "-0.035em",
            lineHeight: 1.08,
            color: NAVY,
          }}
          className="mb-8"
        >
          Optimizing{" "}
          <span className="relative inline-block" style={{ color: BLUE }}>
            Healthcare
            {/* Teal underline squiggle */}
            <svg
              aria-hidden="true"
              className="absolute -bottom-2 left-0 w-full"
              viewBox="0 0 220 10"
              preserveAspectRatio="none"
              style={{ height: "7px" }}
            >
              <path
                d="M2,5 Q55,1 110,5 T218,5"
                stroke={TEAL}
                strokeWidth="2.8"
                fill="none"
                strokeLinecap="round"
                style={{ animation: "slideIn 1s 0.6s ease both", strokeDasharray: 600 }}
              />
            </svg>
          </span>{" "}
          Revenue.
          <br />
          <span style={{ color: TEAL }}>Empowering</span>{" "}
          <span
            className="relative inline-block px-4 text-white mt-2 sm:mt-0"
            style={{
              background: NAVY,
              borderRadius: "10px",
              paddingTop: "0.1em",
              paddingBottom: "0.1em",
            }}
          >
            Better Care.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          style={{
            color: `${NAVY}85`,
            fontSize: "clamp(1rem, 1.4vw, 1.25rem)",
            lineHeight: 1.72,
            maxWidth: "680px",
          }}
          className="mx-auto"
        >
          Transforming Healthcare Revenue Cycle Management Through Expertise
          and Innovation
        </motion.p>

        {/* Decorative gradient rule */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.65 }}
          style={{ transformOrigin: "center" }}
          className="mt-10 h-[2px] w-48 mx-auto"
          aria-hidden="true"
        >
          <div
            className="h-full rounded-full"
            style={{
              background: `linear-gradient(to right, transparent, ${TEAL}, ${BLUE}, transparent)`,
            }}
          />
        </motion.div>
      </div>

      {/* Wave transition into About section */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 90"
          fill="none"
          preserveAspectRatio="none"
          className="w-full block"
          style={{ height: "90px" }}
        >
          <path
            d="M0,90 L0,42 Q360,0 720,44 Q1080,88 1440,28 L1440,90 Z"
            fill={NAVY}
          />
        </svg>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   ABOUT
───────────────────────────────────────── */
function AboutSection() {
  const headRef = useRef(null);
  const bodyRef = useRef(null);
  const headInView = useInView(headRef, { once: true, margin: "-80px" });
  const bodyInView = useInView(bodyRef, { once: true, margin: "-80px" });

  const paragraphs = [
    "We partner with hospitals, physician practices, ambulatory care centers, diagnostic laboratories, healthcare organizations, insurance companies, and medical service providers to streamline financial operations, improve reimbursement accuracy, reduce claim denials, and strengthen overall revenue performance.",
    "Healthcare organizations today face increasing administrative complexity, changing payer requirements, evolving regulations, and growing financial pressures. At MedRCM Solutions, we combine experienced healthcare professionals, standardized workflows, advanced technology, and industry best practices to deliver reliable, compliant, and cost-effective revenue cycle solutions that allow healthcare providers to focus on delivering exceptional patient care.",
    "Our commitment to quality, accuracy, compliance, and continuous improvement makes us a trusted partner for healthcare organizations seeking operational excellence and sustainable financial growth.",
  ];

  return (
    <section
      className="relative py-28 lg:py-36 overflow-hidden"
      style={{ background: NAVY }}
    >
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(37,187,174,0.04) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(37,187,174,0.04) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
        aria-hidden="true"
      />

      {/* Ambient glow top-right */}
      <div
        className="absolute top-0 right-0 pointer-events-none"
        style={{
          width: "550px",
          height: "550px",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${BLUE}22, transparent 70%)`,
          filter: "blur(50px)",
        }}
        aria-hidden="true"
      />

      {/* Ambient glow bottom-left */}
      <div
        className="absolute bottom-0 left-0 pointer-events-none"
        style={{
          width: "380px",
          height: "380px",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${TEAL}18, transparent 70%)`,
          filter: "blur(40px)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16">
        {/* Eyebrow */}
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 28 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-[2px] rounded-full" style={{ background: TEAL }} />
            <span
              className="text-[11px] font-bold tracking-[0.22em] uppercase"
              style={{ color: TEAL }}
            >
              About MedRCM Solutions
            </span>
          </div>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.35fr] gap-14 lg:gap-24">
          {/* Left: Pull-quote paragraph */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={headInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.12 }}
          >

            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "clamp(1.25rem, 2.2vw, 1.8rem)",
                fontWeight: 700,
                lineHeight: 1.38,
                color: "white",
                letterSpacing: "-0.015em",
              }}
            >
              MedRCM Solutions is a specialized healthcare business solutions
              company providing comprehensive Revenue Cycle Management (RCM),
              Medical Coding, Medical Billing, Clinical Documentation Improvement
              (CDI), Healthcare Business Process Outsourcing (BPO), Accounts
              Receivable Management, and Healthcare Technology Services.
            </p>
          </motion.div>

          {/* Right: Paragraphs 2–4 */}
          <div ref={bodyRef} className="flex flex-col gap-8">
            {paragraphs.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 22 }}
                animate={bodyInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.14 }}
                style={{
                  color: "rgba(255,255,255,0.72)",
                  fontSize: "clamp(0.95rem, 1.15vw, 1.08rem)",
                  lineHeight: 1.9,
                  paddingLeft: "1.5rem",
                  borderLeft: `2px solid ${i === 2 ? TEAL : "rgba(255,255,255,0.12)"}`,
                }}
              >
                {para}
              </motion.p>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom wave into white */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 88"
          fill="none"
          preserveAspectRatio="none"
          className="w-full block"
          style={{ height: "88px" }}
        >
          <path
            d="M0,0 Q360,88 720,44 Q1080,0 1440,56 L1440,88 L0,88 Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   SERVICES
───────────────────────────────────────── */
function ServicesSection() {
  const headRef = useRef(null);
  const gridRef = useRef(null);
  const headInView = useInView(headRef, { once: true, margin: "-80px" });
  const gridInView = useInView(gridRef, { once: true, margin: "-80px" });

  return (
    <section className="relative bg-white pt-20 pb-32 overflow-hidden">
      {/* Faint dot texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(11,111,206,0.045) 1.5px, transparent 1.5px)`,
          backgroundSize: "36px 36px",
        }}
        aria-hidden="true"
      />

      {/* Diagonal teal slash accent (decorative) */}
      <div
        className="absolute top-0 left-0 pointer-events-none overflow-hidden"
        style={{ width: "340px", height: "340px" }}
        aria-hidden="true"
      >
        <div
          style={{
            position: "absolute",
            top: "-120px",
            left: "-120px",
            width: "340px",
            height: "340px",
            background: `linear-gradient(135deg, ${TEAL}0a, ${BLUE}06)`,
            borderRadius: "50%",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16">
        {/* Heading */}
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          {/* Decorative pills */}
          <div className="flex items-center gap-2 mb-6" aria-hidden="true">
            <div className="w-2 h-2 rounded-full" style={{ background: TEAL }} />
            <div className="w-2 h-2 rounded-full" style={{ background: BLUE }} />
            <div className="w-2 h-2 rounded-full" style={{ background: NAVY }} />
          </div>

          <h2
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(2.4rem, 4vw, 3.8rem)",
              fontWeight: 800,
              letterSpacing: "-0.035em",
              color: NAVY,
              lineHeight: 1.08,
            }}
          >
            Our Core{" "}
            <span
              className="relative inline-block"
              style={{ color: BLUE }}
            >
              Services
              {/* Underline bar */}
              <span
                className="absolute -bottom-2 left-0 h-1 rounded-full"
                style={{ width: "100%", background: `linear-gradient(to right, ${TEAL}, ${BLUE})` }}
                aria-hidden="true"
              />
            </span>
          </h2>
        </motion.div>

        {/* Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {SERVICES.map((name, i) => (
            <ServiceCard key={name} name={name} index={i} visible={gridInView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ name, index, visible }) {
  const num = String(index + 1).padStart(2, "0");
  const accent = ACCENT_CYCLE[index % 3];

  /* Stagger by row (4 cols on xl) */
  const col = index % 4;
  const row = Math.floor(index / 4);
  const delay = row * 0.08 + col * 0.05;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.25, 1, 0.5, 1] }}
      className="h-full"
    >
      <div
        className="svc-card group relative bg-white h-full"
        style={{
          borderRadius: "18px",
          border: "1px solid rgba(5,17,49,0.075)",
          overflow: "hidden",
        }}
      >
        {/* Top accent bar */}
        <div
          className="absolute top-0 left-6 right-6 h-[3px] rounded-b-full"
          style={{ background: accent }}
          aria-hidden="true"
        />

        {/* Ghost number watermark */}
        <div
          className="absolute bottom-2 right-4 select-none pointer-events-none font-extrabold"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: "5.5rem",
            lineHeight: 1,
            color: `${accent}07`,
            fontWeight: 800,
          }}
          aria-hidden="true"
        >
          {num}
        </div>

        <div className="relative p-6 lg:p-7 pt-7">
          {/* Number badge */}
          <div
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-white font-bold mb-5"
            style={{
              background: accent,
              fontFamily: "'DM Mono', 'JetBrains Mono', monospace",
              fontSize: "0.72rem",
            }}
          >
            {num}
          </div>

          {/* Service name */}
          <h3
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              color: NAVY,
              fontWeight: 600,
              fontSize: "clamp(0.9rem, 1vw, 1.05rem)",
              lineHeight: 1.45,
            }}
          >
            {name}
          </h3>

          {/* Animated bottom line */}
          <div
            className="svc-line mt-5 h-[2.5px] rounded-full w-8"
            style={{
              background: `linear-gradient(to right, ${accent}, ${accent}50)`,
            }}
            aria-hidden="true"
          />
        </div>
      </div>
    </motion.div>
  );
}