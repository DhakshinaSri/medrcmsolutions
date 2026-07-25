import { useRef } from "react";
import { motion, useInView } from "motion/react";

const TEAL = "#619E5F";
const BLUE = "#1C80B9";
const NAVY = "#164995";

/* ── content ── */
const INTRO_PARAGRAPHS = [
  "MedRCM Solutions is a healthcare services organization focused exclusively on improving the financial health of healthcare providers through efficient, accurate, and compliant revenue cycle management solutions.",
  "Our mission is to simplify the complex administrative processes that support healthcare delivery. By managing coding, billing, claims processing, payment reconciliation, accounts receivable, compliance monitoring, and revenue optimization, we enable healthcare organizations to improve operational efficiency while maximizing financial performance.",
  "Our team consists of experienced medical coders, certified billing professionals, healthcare consultants, compliance specialists, quality analysts, clinical documentation experts, technology professionals, and customer support teams who work together to deliver exceptional service.",
  "Every healthcare organization operates differently. Therefore, we design customized solutions that align with each client's specialty, workflow, payer mix, regulatory requirements, and operational goals. Whether supporting a single physician practice or a multi-specialty hospital network, our services are scalable, secure, and built around measurable outcomes.",
  "At MedRCM Solutions, we believe long-term success comes from building trusted partnerships based on transparency, accountability, quality, and continuous improvement.",
];

const MISSION_PARAGRAPHS = [
  "Our mission is to deliver accurate, compliant, and efficient revenue cycle management solutions that help healthcare organizations improve financial performance while maintaining the highest standards of patient-focused service.",
  "We are committed to simplifying complex healthcare administrative processes through skilled professionals, advanced technology, standardized workflows, and continuous quality improvement. By optimizing every stage of the revenue cycle—from patient registration to final reimbursement—we help healthcare providers reduce operational costs, improve cash flow, and focus on delivering outstanding patient care.",
  "Our mission is built upon integrity, excellence, innovation, and a commitment to creating long-term value for our clients through reliable healthcare business solutions.",
];

const VISION_PARAGRAPHS = [
  "Our vision is to become one of the most trusted healthcare revenue cycle management companies globally, recognized for delivering exceptional service, operational excellence, regulatory compliance, and innovative healthcare business solutions.",
  "We aspire to transform the financial operations of healthcare organizations by integrating advanced technology, data-driven decision-making, automation, and industry expertise into every aspect of revenue cycle management.",
  "Through continuous innovation, professional development, and customer-focused service, MedRCM Solutions aims to contribute to a stronger, more efficient, and financially sustainable healthcare ecosystem.",
];

const VALUES = [
  {
    name: "Excellence",
    desc: "We maintain the highest standards of accuracy, quality, and professionalism in every service we provide.",
    color: BLUE,
    index: 0,
  },
  {
    name: "Integrity",
    desc: "Honesty, transparency, and ethical business practices guide every client relationship.",
    color: TEAL,
    index: 1,
  },
  {
    name: "Compliance",
    desc: "We follow healthcare regulations, coding standards, and industry best practices to ensure reliable and compliant services.",
    color: NAVY,
    index: 2,
  },
  {
    name: "Customer Commitment",
    desc: "Our clients' success is our priority, and we are committed to delivering measurable business value.",
    color: BLUE,
    index: 3,
  },
  {
    name: "Continuous Improvement",
    desc: "We embrace innovation, learning, and process improvement to enhance service quality and operational efficiency.",
    color: TEAL,
    index: 4,
  },
  {
    name: "Teamwork",
    desc: "Collaboration and mutual respect enable us to deliver exceptional healthcare solutions.",
    color: NAVY,
    index: 5,
  },
];

export default function AboutPage() {
  return (
    <>
      <style>{`
        @keyframes tiltFloat {
          0%,100% { transform: rotateY(-10deg) rotateX(7deg) translateY(0px); }
          50%      { transform: rotateY(-15deg) rotateX(11deg) translateY(-16px); }
        }
        @keyframes floatUp {
          0%,100% { transform: translateY(0px) rotate(0deg); }
          50%      { transform: translateY(-14px) rotate(5deg); }
        }
        @keyframes floatDown {
          0%,100% { transform: translateY(0px) rotate(0deg); }
          50%      { transform: translateY(-9px) rotate(-4deg); }
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes spinReverse {
          from { transform: rotate(0deg); }
          to   { transform: rotate(-360deg); }
        }
        @keyframes pulseRing {
          0%,100% { opacity: 0.35; transform: scale(1); }
          50%      { opacity: 0.65; transform: scale(1.06); }
        }
        @keyframes drawStroke {
          from { stroke-dashoffset: 1200; }
          to   { stroke-dashoffset: 0; }
        }
        .val-card {
          transition: transform 0.34s cubic-bezier(0.16,1,0.3,1),
                      box-shadow 0.34s cubic-bezier(0.16,1,0.3,1);
        }
        .val-card:hover {
          transform: perspective(620px) translateY(-7px) translateZ(14px);
          box-shadow: 0 28px 70px rgba(5,17,49,0.14), 0 5px 20px rgba(11,111,206,0.08);
        }
        .val-card:hover .val-bar {
          width: 3.5rem;
        }
        .val-bar { transition: width 0.3s ease; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(11,111,206,0.3); border-radius: 2px; }
      `}</style>

      <main className="bg-white overflow-x-hidden" style={{ fontFamily: "'DM Sans', sans-serif" }}>
        <IntroSection />
        <MissionSection />
        <VisionSection />
        <ValuesSection />
      </main>
    </>
  );
}

/* ═══════════════════════════════════════
   INTRO / HERO
═══════════════════════════════════════ */
function IntroSection() {
  const bodyRef = useRef(null);
  const bodyInView = useInView(bodyRef, { once: true, margin: "-60px" });

  return (
    <section className="relative bg-white min-h-screen flex items-center overflow-hidden py-28">
      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: `radial-gradient(circle, rgba(5,17,49,0.055) 1.5px, transparent 1.5px)`, backgroundSize: "44px 44px" }}
        aria-hidden="true"
      />

      {/* Right ambient glow */}
      <div
        className="absolute top-0 right-0 pointer-events-none"
        style={{ width: "560px", height: "560px", borderRadius: "50%", background: `radial-gradient(circle, ${TEAL}14, transparent 65%)`, filter: "blur(50px)" }}
        aria-hidden="true"
      />

      {/* Bottom-left glow */}
      <div
        className="absolute bottom-0 left-0 pointer-events-none"
        style={{ width: "400px", height: "400px", borderRadius: "50%", background: `radial-gradient(circle, ${BLUE}0e, transparent 65%)`, filter: "blur(40px)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-16">
        {/* ── Top: Eyebrow & Full-Width Headline ── */}
        <div className="w-full mb-12">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, x: -22 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="flex gap-[5px]">
              <span className="block w-7 h-[3px] rounded-full" style={{ background: TEAL }} />
              <span className="block w-4 h-[3px] rounded-full" style={{ background: BLUE }} />
              <span className="block w-2 h-[3px] rounded-full" style={{ background: NAVY }} />
            </div>
            <span className="text-[11px] font-bold tracking-[0.22em] uppercase" style={{ color: TEAL }}>
              About MedRCM Solutions
            </span>
          </motion.div>

          {/* Full-width Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 44 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(2.5rem, 4.8vw, 4.5rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.15,
              color: NAVY,
            }}
            className="w-full"
          >
            Dedicated to{" "}
            <span style={{ color: TEAL }}>Strengthening</span>{" "}
            Healthcare{" "}
            <span
              style={{
                background: `linear-gradient(120deg, ${BLUE}, ${TEAL})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Financial
            </span>{" "}
            <span
              className="inline-block relative"
              style={{ color: NAVY }}
            >
              Performance
              {/* Underline accent */}
              <span
                className="absolute -bottom-2 left-0 w-full h-[3px] rounded-full"
                style={{ background: `linear-gradient(to right, ${BLUE}, ${TEAL})` }}
                aria-hidden="true"
              />
            </span>
          </motion.h1>
        </div>

        {/* ── Bottom Content Layout: Paragraphs + Card Stack ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-14 lg:gap-20 items-center">
          {/* Paragraphs Grid */}
          <div ref={bodyRef} className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
            {INTRO_PARAGRAPHS.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 18 }}
                animate={bodyInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.65, delay: i * 0.09 }}
                className={i === 4 ? "md:col-span-2" : ""}
                style={{
                  color: NAVY,
                  fontSize: "clamp(1rem, 1.2vw, 1.1rem)",
                  fontWeight: 500,
                  lineHeight: 1.85,
                  paddingLeft: "1rem",
                  borderLeft: `2px solid ${i % 3 === 0 ? BLUE : i % 3 === 1 ? TEAL : NAVY}40`,
                }}
              >
                {para}
              </motion.p>
            ))}
          </div>

          {/* Card-stack 3-D visualization */}
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex items-center justify-center"
          >
            <CardStack3D />
          </motion.div>
        </div>
      </div>

      {/* Wave into Mission */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 1440 90" fill="none" preserveAspectRatio="none" className="w-full block" style={{ height: "90px" }}>
          <path d="M0,90 L0,42 Q360,0 720,44 Q1080,88 1440,28 L1440,90 Z" fill={NAVY} />
        </svg>
      </div>
    </section>
  );
}

function CardStack3D() {
  const stackCards = [
    { bg: `${TEAL}22`, border: `1.5px solid ${TEAL}50`, tx: 24, ty: 24, z: -60 },
    { bg: `${BLUE}38`, border: `1.5px solid ${BLUE}50`, tx: 16, ty: 16, z: -40 },
    { bg: BLUE,        border: "none",                   tx: 8,  ty: 8,  z: -20 },
    { bg: NAVY,        border: "none",                   tx: 0,  ty: 0,  z: 0   },
  ];

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: "320px", height: "360px" }}
    >
      {/* Ambient glow behind stack */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: `radial-gradient(ellipse, ${BLUE}18, transparent 70%)`, transform: "scale(1.3)", borderRadius: "50%" }}
        aria-hidden="true"
      />

      {/* Perspective container — does the floating tilt */}
      <div
        style={{ perspective: "1000px", width: "260px", height: "180px", position: "relative" }}
      >
        <div
          style={{
            width: "100%", height: "100%",
            transformStyle: "preserve-3d",
            animation: "tiltFloat 9s ease-in-out infinite",
            position: "relative",
          }}
        >
          {stackCards.map((card, i) => (
            <div
              key={i}
              style={{
                position: "absolute", inset: 0,
                background: card.bg,
                border: card.border,
                borderRadius: "20px",
                transform: `translateX(${card.tx}px) translateY(${card.ty}px) translateZ(${card.z}px)`,
                boxShadow: i === 3 ? `0 30px 80px rgba(5,17,49,0.35), 0 10px 30px rgba(11,111,206,0.2)` : "none",
              }}
            />
          ))}

          {/* Decorative lines on top card */}
          <div
            style={{
              position: "absolute", inset: 0,
              borderRadius: "20px",
              padding: "24px",
              display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "flex-start",
            }}
          >
            {[{ w: "60%", opacity: 1 }, { w: "80%", opacity: 0.6 }, { w: "40%", opacity: 0.35 }].map((line, li) => (
              <div
                key={li}
                style={{
                  width: line.w, height: "3px",
                  background: TEAL, borderRadius: "2px",
                  opacity: line.opacity,
                  marginBottom: li < 2 ? "8px" : 0,
                }}
                aria-hidden="true"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Floating accent shapes */}
      <div style={{ position: "absolute", top: "8%", right: "4%", width: 36, height: 36, border: `2px solid ${TEAL}70`, background: `${TEAL}15`, borderRadius: "8px", transform: "rotate(22deg)", animation: "floatUp 5.5s ease-in-out infinite" }} aria-hidden="true" />
      <div style={{ position: "absolute", bottom: "12%", left: "6%", width: 22, height: 22, background: `${BLUE}28`, border: `1.5px solid ${BLUE}70`, borderRadius: "50%", animation: "floatDown 4.2s ease-in-out 1.3s infinite" }} aria-hidden="true" />
      <div style={{ position: "absolute", top: "65%", right: "8%", width: 16, height: 16, background: `${NAVY}40`, borderRadius: "4px", transform: "rotate(45deg)", animation: "floatUp 7s ease-in-out 2.5s infinite" }} aria-hidden="true" />
    </div>
  );
}

/* ═══════════════════════════════════════
   MISSION
═══════════════════════════════════════ */
function MissionSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative py-28 lg:py-36 overflow-hidden" style={{ background: NAVY }}>
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(11,111,206,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(11,111,206,0.06) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
        aria-hidden="true"
      />

      {/* Glow spots */}
      <div className="absolute top-1/4 left-1/4 pointer-events-none" style={{ width: "400px", height: "400px", borderRadius: "50%", background: `radial-gradient(circle, ${BLUE}20, transparent 70%)`, filter: "blur(60px)" }} aria-hidden="true" />
      <div className="absolute bottom-1/4 right-1/4 pointer-events-none" style={{ width: "320px", height: "320px", borderRadius: "50%", background: `radial-gradient(circle, ${TEAL}16, transparent 70%)`, filter: "blur(50px)" }} aria-hidden="true" />

      <div ref={ref} className="relative z-10 max-w-5xl mx-auto px-6 lg:px-16">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-4 mb-12"
        >
          <div className="h-px flex-1" style={{ background: `linear-gradient(to right, transparent, ${TEAL}60)` }} aria-hidden="true" />
          <span className="text-[11px] font-bold tracking-[0.28em] uppercase" style={{ color: TEAL }}>Our Mission</span>
          <div className="h-px flex-1" style={{ background: `linear-gradient(to left, transparent, ${TEAL}60)` }} aria-hidden="true" />
        </motion.div>

        {/* Giant decorative quote mark */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-center mb-6"
          aria-hidden="true"
        >
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "8rem",
              lineHeight: 0.7,
              color: TEAL,
              opacity: 0.25,
              display: "block",
              fontWeight: 800,
            }}
          >
            "
          </span>
        </motion.div>

        {/* Mission statement — the first paragraph, large */}
        <motion.p
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, delay: 0.2 }}
          className="text-center mb-16"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: "clamp(1.25rem, 2vw, 1.65rem)",
            fontWeight: 600,
            lineHeight: 1.55,
            color: "white",
            letterSpacing: "-0.01em",
          }}
        >
          {MISSION_PARAGRAPHS[0]}
        </motion.p>

        {/* Horizontal divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={inView ? { scaleX: 1, opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.4 }}
          className="mb-14"
          style={{ transformOrigin: "center" }}
          aria-hidden="true"
        >
          <div className="flex items-center gap-4">
            <div className="h-px flex-1" style={{ background: `linear-gradient(to right, transparent, rgba(255,255,255,0.15))` }} />
            <div className="flex gap-1.5">
              {[BLUE, TEAL, BLUE].map((c, i) => (
                <div key={i} className="w-1.5 h-1.5 rounded-full" style={{ background: c }} />
              ))}
            </div>
            <div className="h-px flex-1" style={{ background: `linear-gradient(to left, transparent, rgba(255,255,255,0.15))` }} />
          </div>
        </motion.div>

        {/* Remaining paragraphs — 2-column */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {MISSION_PARAGRAPHS.slice(1).map((para, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 22 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.5 + i * 0.15 }}
              className="relative"
            >
              {/* Numbered dot */}
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold mb-5"
                style={{ background: i === 0 ? BLUE : TEAL, fontFamily: "monospace" }}
                aria-hidden="true"
              >
                0{i + 2}
              </div>
              <p style={{ color: "#ffffff", fontWeight: 500, fontSize: "clamp(1rem, 1.2vw, 1.1rem)", lineHeight: 1.88 }}>
                {para}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Wave into Vision */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 1440 88" fill="none" preserveAspectRatio="none" className="w-full block" style={{ height: "88px" }}>
          <path d="M0,88 L0,44 Q360,0 720,44 Q1080,88 1440,30 L1440,88 Z" fill={BLUE} />
        </svg>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════
   VISION
═══════════════════════════════════════ */
function VisionSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative py-28 lg:py-36 overflow-hidden" style={{ background: BLUE }}>
      {/* Subtle noise overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
        aria-hidden="true"
      />

      {/* Decorative concentric circles — top right */}
      <ConcentricCircles />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20 items-center">

          {/* ── Left: Heading block ── */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="h-px w-8" style={{ background: "rgba(255,255,255,0.6)" }} aria-hidden="true" />
              <span className="text-[11px] font-bold tracking-[0.28em] uppercase text-white opacity-80">Our Vision</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 36 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "clamp(2.2rem, 3.5vw, 3.6rem)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                color: "white",
              }}
              className="mb-10"
            >
              A Globally{" "}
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
                Trusted
              </span>
              <br />
              Healthcare Partner
            </motion.h2>

            {/* Decorative separator */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={inView ? { scaleX: 1, opacity: 1 } : {}}
              transition={{ duration: 1, delay: 0.35 }}
              style={{ transformOrigin: "left" }}
              aria-hidden="true"
            >
              <div className="h-[3px] w-24 rounded-full" style={{ background: "rgba(255,255,255,0.4)" }} />
            </motion.div>
          </div>

          {/* ── Right: Paragraphs ── */}
          <div className="flex flex-col gap-7">
            {VISION_PARAGRAPHS.map((para, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 28 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.72, delay: 0.15 + i * 0.14 }}
                className="flex gap-5 items-start"
              >
                {/* Step dot + connecting line */}
                <div className="flex flex-col items-center flex-shrink-0 pt-1">
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ background: "white", opacity: i === 0 ? 1 : 0.55 }}
                    aria-hidden="true"
                  />
                  {i < VISION_PARAGRAPHS.length - 1 && (
                    <div className="w-px flex-1 mt-2" style={{ background: "rgba(255,255,255,0.25)", minHeight: "24px" }} aria-hidden="true" />
                  )}
                </div>
                <p
                  style={{
                    color: "#ffffff",
                    fontSize: "clamp(1rem, 1.2vw, 1.1rem)",
                    lineHeight: 1.87,
                    fontWeight: i === 0 ? 600 : 500,
                  }}
                >
                  {para}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Wave into Values */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 1440 88" fill="none" preserveAspectRatio="none" className="w-full block" style={{ height: "88px" }}>
          <path d="M0,0 Q360,88 720,44 Q1080,0 1440,60 L1440,88 L0,88 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}

function ConcentricCircles() {
  const rings = [
    { r: 280, dasharray: "1760", delay: "0s", anim: "spinSlow 40s linear infinite", color: "rgba(255,255,255,0.07)" },
    { r: 210, dasharray: "1320", delay: "0.5s", anim: "spinReverse 30s linear infinite", color: "rgba(255,255,255,0.1)" },
    { r: 140, dasharray: "880",  delay: "1s",   anim: "spinSlow 22s linear infinite",  color: "rgba(255,255,255,0.13)" },
    { r: 70,  dasharray: "440",  delay: "1.5s", anim: "spinReverse 14s linear infinite", color: "rgba(255,255,255,0.18)" },
  ];

  return (
    <div
      className="absolute -top-32 -right-32 pointer-events-none"
      aria-hidden="true"
      style={{ width: "660px", height: "660px" }}
    >
      <svg viewBox="0 0 660 660" fill="none" className="w-full h-full">
        {rings.map((ring, i) => (
          <circle
            key={i}
            cx="330" cy="330"
            r={ring.r}
            stroke={ring.color}
            strokeWidth="1"
            strokeDasharray={ring.dasharray}
            strokeDashoffset="0"
            fill="none"
            style={{ animation: ring.anim, transformOrigin: "330px 330px" }}
          />
        ))}
        {/* Center glow dot */}
        <circle cx="330" cy="330" r="12" fill="rgba(255,255,255,0.25)" style={{ animation: "pulseRing 3s ease-in-out infinite" }} />
      </svg>
    </div>
  );
}

/* ═══════════════════════════════════════
   CORE VALUES
═══════════════════════════════════════ */
function ValuesSection() {
  const headRef = useRef(null);
  const gridRef = useRef(null);
  const headInView = useInView(headRef, { once: true, margin: "-60px" });
  const gridInView = useInView(gridRef, { once: true, margin: "-60px" });

  return (
    <section className="relative bg-white pt-20 pb-32 overflow-hidden">
      {/* Faint dot texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: `radial-gradient(circle, rgba(11,111,206,0.04) 1.5px, transparent 1.5px)`, backgroundSize: "38px 38px" }}
        aria-hidden="true"
      />

      {/* Large navy accent blob — bottom right */}
      <div
        className="absolute -bottom-20 -right-20 pointer-events-none"
        style={{ width: "500px", height: "500px", borderRadius: "50%", background: `radial-gradient(circle, ${NAVY}08, transparent 70%)`, filter: "blur(40px)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16">
        {/* Section heading */}
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          {/* Decorative dots */}
          <div className="flex items-center gap-2 mb-6" aria-hidden="true">
            <div className="w-2 h-2 rounded-full" style={{ background: BLUE }} />
            <div className="w-2 h-2 rounded-full" style={{ background: TEAL }} />
            <div className="w-2 h-2 rounded-full" style={{ background: NAVY }} />
          </div>

          <h2
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(2.3rem, 3.8vw, 3.6rem)",
              fontWeight: 800,
              letterSpacing: "-0.035em",
              lineHeight: 1.08,
              color: NAVY,
            }}
          >
            Our Core{" "}
            <span className="relative inline-block" style={{ color: BLUE }}>
              Values
              <span
                className="absolute -bottom-2 left-0 w-full h-[3px] rounded-full"
                style={{ background: `linear-gradient(to right, ${TEAL}, ${BLUE})` }}
                aria-hidden="true"
              />
            </span>
          </h2>
        </motion.div>

        {/* Values grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {VALUES.map((val, i) => (
            <ValueCard key={val.name} value={val} index={i} visible={gridInView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ValueCard({ value, index, visible }) {
  const col = index % 3;
  const row = Math.floor(index / 3);
  const delay = row * 0.1 + col * 0.07;
  const num = String(index + 1).padStart(2, "0");
  const accent = value.color;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.25, 1, 0.5, 1] }}
      className="h-full"
    >
      <div
        className="val-card group relative bg-white h-full"
        style={{
          borderRadius: "20px",
          border: "1px solid rgba(5,17,49,0.08)",
          overflow: "hidden",
        }}
      >
        {/* Top accent bar — full width */}
        <div className="absolute top-0 left-0 right-0 h-[4px]" style={{ background: accent }} aria-hidden="true" />

        {/* Ghost number watermark */}
        <div
          className="absolute bottom-3 right-4 select-none pointer-events-none"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: "7rem", lineHeight: 1,
            color: `${accent}06`, fontWeight: 800,
          }}
          aria-hidden="true"
        >
          {num}
        </div>

        <div className="relative p-7 pt-8">
          {/* Icon circle */}
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center mb-6"
            style={{ background: `${accent}14`, border: `1.5px solid ${accent}30` }}
            aria-hidden="true"
          >
            <ValueIcon name={value.name} color={accent} />
          </div>

          {/* Name */}
          <h3
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              color: NAVY,
              fontWeight: 700,
              fontSize: "clamp(1rem, 1.15vw, 1.15rem)",
              letterSpacing: "-0.01em",
              lineHeight: 1.3,
              marginBottom: "12px",
            }}
          >
            {value.name}
          </h3>

          {/* Description */}
          <p
            style={{
              color: NAVY,
              fontSize: "clamp(0.95rem, 1.1vw, 1.05rem)",
              fontWeight: 500,
              lineHeight: 1.8,
            }}
          >
            {value.desc}
          </p>

          {/* Animated bottom bar */}
          <div
            className="val-bar mt-6 h-[2.5px] rounded-full w-8"
            style={{ background: `linear-gradient(to right, ${accent}, ${accent}50)` }}
            aria-hidden="true"
          />
        </div>
      </div>
    </motion.div>
  );
}

/* Minimal SVG icons per value */
function ValueIcon({ name, color }) {
  const s = { width: 20, height: 20, stroke: color, strokeWidth: 1.8, fill: "none", strokeLinecap: "round", strokeLinejoin: "round" };

  if (name === "Excellence") {
    return (
      <svg {...s} viewBox="0 0 24 24">
        <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
      </svg>
    );
  }
  if (name === "Integrity") {
    return (
      <svg {...s} viewBox="0 0 24 24">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    );
  }
  if (name === "Compliance") {
    return (
      <svg {...s} viewBox="0 0 24 24">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
      </svg>
    );
  }
  if (name === "Customer Commitment") {
    return (
      <svg {...s} viewBox="0 0 24 24">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    );
  }
  if (name === "Continuous Improvement") {
    return (
      <svg {...s} viewBox="0 0 24 24">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
      </svg>
    );
  }
  // Teamwork
  return (
    <svg {...s} viewBox="0 0 24 24">
      <circle cx="12" cy="5" r="3" />
      <path d="M12 8v8M8 12H4a2 2 0 00-2 2v2M16 12h4a2 2 0 012 2v2M8 20h8" />
    </svg>
  );
}