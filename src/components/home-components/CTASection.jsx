import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const GREEN = "#619E5F";
const BLUE  = "#1C80B9";
const NAVY  = "#164995";

export default function CTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      className="relative overflow-hidden py-24 lg:py-32"
      style={{
        background: `
          radial-gradient(ellipse at 12% 55%, ${GREEN}28 0%, transparent 52%),
          radial-gradient(ellipse at 88% 25%, ${BLUE}28 0%, transparent 52%),
          radial-gradient(ellipse at 52% 90%, ${NAVY}60 0%, transparent 50%),
          ${NAVY}
        `,
      }}
    >
      {/* Grid texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
        aria-hidden="true"
      />

      {/* Floating geometric accents */}
      <Orb top="10%" left="4%"  size={90}  color={GREEN} opacity={0.12} anim="ctaFloat1 7s ease-in-out infinite" />
      <Orb top="60%" left="2%"  size={48}  color={BLUE}  opacity={0.18} anim="ctaFloat2 5s ease-in-out 1s infinite" />
      <Orb top="15%" right="5%" size={120} color={BLUE}  opacity={0.1}  anim="ctaFloat2 8s ease-in-out 0.5s infinite" />
      <Orb top="65%" right="3%" size={56}  color={GREEN} opacity={0.16} anim="ctaFloat1 6s ease-in-out 2s infinite" />

      {/* Diamond accent shapes */}
      <Diamond top="20%" right="12%" size={28} color={GREEN} rot={20}  anim="ctaFloat1 5.5s ease-in-out infinite" />
      <Diamond top="72%" left="10%" size={20} color={BLUE}  rot={45}  anim="ctaFloat2 4.5s ease-in-out 1.5s infinite" />
      <Diamond top="40%" right="6%" size={14} color={GREEN} rot={30}  anim="ctaFloat1 6.5s ease-in-out 3s infinite" />

      {/* Horizontal rule lines decorative */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(to right, transparent, ${GREEN}40, ${BLUE}40, transparent)` }} aria-hidden="true" />
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: `linear-gradient(to right, transparent, ${BLUE}40, ${GREEN}40, transparent)` }} aria-hidden="true" />

      {/* Content */}
      <div ref={ref} className="relative z-10 max-w-4xl mx-auto px-6 lg:px-16 text-center">

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="flex items-center justify-center gap-4 mb-10"
        >
          <div className="h-px flex-1 max-w-[80px]" style={{ background: `linear-gradient(to right, transparent, ${GREEN}70)` }} aria-hidden="true" />
          <span className="text-[11px] font-bold tracking-[0.28em] uppercase" style={{ color: GREEN }}>
            MedRCM Solutions
          </span>
          <div className="h-px flex-1 max-w-[80px]" style={{ background: `linear-gradient(to left, transparent, ${GREEN}70)` }} aria-hidden="true" />
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: "clamp(2.2rem, 4.2vw, 4rem)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 1.08,
            color: "white",
            marginBottom: "1.5rem",
          }}
        >
          Ready to Optimize Your{" "}
          <span
            style={{
              color: GREEN,
              display: "inline-block",
              position: "relative",
            }}
          >
            Revenue Cycle?
            <svg
              aria-hidden="true"
              style={{ position: "absolute", bottom: "-6px", left: 0, width: "100%", height: "6px" }}
              viewBox="0 0 300 8"
              preserveAspectRatio="none"
            >
              <path d="M2,4 Q75,0 150,4 T298,4" stroke={BLUE} strokeWidth="2.5" fill="none" strokeLinecap="round" />
            </svg>
          </span>
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.22 }}
          style={{
            color: "rgba(255,255,255,0.78)",
            fontSize: "clamp(1rem, 1.2vw, 1.15rem)",
            lineHeight: 1.78,
            fontWeight: 500,
            maxWidth: "560px",
            margin: "0 auto 3rem",
          }}
        >
          Partner with our specialized team to streamline your financial operations,
          improve reimbursements, and focus on delivering exceptional patient care.
        </motion.p>

        {/* Buttons Nav using React Router Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.36 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          {/* Primary: Services Link */}
          <Link
            to="/services"
            className="cta-btn-primary group flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-white no-underline"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "1rem",
              background: GREEN,
              boxShadow: `0 0 0 0 ${GREEN}50`,
              transition: "transform 0.28s cubic-bezier(0.16,1,0.3,1), box-shadow 0.28s ease",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-3px) scale(1.03)";
              e.currentTarget.style.boxShadow = `0 12px 36px ${GREEN}55`;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "translateY(0) scale(1)";
              e.currentTarget.style.boxShadow = `0 0 0 0 ${GREEN}50`;
            }}
          >
            Our Services
            <ArrowRight
              size={18}
              strokeWidth={2.2}
              style={{ transition: "transform 0.25s ease" }}
              className="group-hover:translate-x-1"
            />
          </Link>

          {/* Secondary: Contact Link */}
          <Link
            to="/contact"
            className="cta-btn-secondary group flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-white no-underline"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "1rem",
              background: "transparent",
              border: "2px solid rgba(255,255,255,0.35)",
              transition: "transform 0.28s cubic-bezier(0.16,1,0.3,1), background 0.25s ease, border-color 0.25s ease, color 0.25s ease",
            }}
            onMouseEnter={e => {
              const el = e.currentTarget;
              el.style.transform = "translateY(-3px) scale(1.03)";
              el.style.background = "rgba(255,255,255,0.12)";
              el.style.borderColor = "rgba(255,255,255,0.65)";
            }}
            onMouseLeave={e => {
              const el = e.currentTarget;
              el.style.transform = "translateY(0) scale(1)";
              el.style.background = "transparent";
              el.style.borderColor = "rgba(255,255,255,0.35)";
            }}
          >
            Contact Us
            <ArrowRight
              size={18}
              strokeWidth={2.2}
              style={{ transition: "transform 0.25s ease" }}
              className="group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

        {/* Trust micro-line */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-8 text-xs font-semibold tracking-widest uppercase"
          style={{ color: "rgba(255,255,255,0.35)", letterSpacing: "0.18em" }}
        >
          Trusted · Compliant · Accurate · Reliable
        </motion.p>
      </div>

      <style>{`
        @keyframes ctaFloat1 {
          0%,100% { transform: translateY(0px) scale(1); }
          50%      { transform: translateY(-16px) scale(1.04); }
        }
        @keyframes ctaFloat2 {
          0%,100% { transform: translateY(0px) scale(1); }
          50%      { transform: translateY(-10px) scale(1.06); }
        }
      `}</style>
    </section>
  );
}

/* ── Decorative helpers ── */
function Orb({ top, left, right, size, color, opacity, anim }) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute", top, left, right,
        width: size, height: size,
        borderRadius: "50%",
        background: color,
        opacity,
        filter: `blur(${size * 0.55}px)`,
        animation: anim,
        pointerEvents: "none",
      }}
    />
  );
}

function Diamond({ top, left, right, size, color, rot, anim }) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute", top, left, right,
        width: size, height: size,
        border: `2px solid ${color}55`,
        background: `${color}14`,
        borderRadius: "5px",
        transform: `rotate(${rot}deg)`,
        animation: anim,
        pointerEvents: "none",
      }}
    />
  );
}