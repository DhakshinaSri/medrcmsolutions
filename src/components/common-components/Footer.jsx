import { Link } from "react-router-dom";
import { Mail, MapPin, Clock, Phone, ArrowUpRight } from "lucide-react";

const TEAL = "#619E5F";
const BLUE = "#1C80B9";
const NAVY = "#164995";
const DARK_BG = "#0B2247"; // Deeper navy background for footer contrast

const MENUS = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

const SERVICES_LINKS = [
  { name: "Medical Coding Services", path: "/services" },
  { name: "Medical Billing Services", path: "/services" },
  { name: "Revenue Cycle Management", path: "/services" },
  { name: "Accounts Receivable Management", path: "/services" },
  { name: "Clinical Documentation Improvement", path: "/services" },
  { name: "Medical Auditing & Compliance", path: "/services" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="relative text-white overflow-hidden pt-20 pb-8"
      style={{
        background: DARK_BG,
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* Subtle background grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
        aria-hidden="true"
      />

      {/* Top ambient color glow */}
      <div
        className="absolute top-0 right-1/4 pointer-events-none"
        style={{
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${BLUE}20, transparent 70%)`,
          filter: "blur(60px)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16">
        {/* ═══════════════════════════════════════
           TOP SECTION: Intro, Quick Links, Services
        ═══════════════════════════════════════ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Column 1: Intro (5 cols) */}
          <div className="lg:col-span-5">
            <Link to="/" className="inline-block mb-6">
              <span
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: "1.6rem",
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                }}
                className="text-white flex items-center gap-2"
              >
                MedRCM <span style={{ color: TEAL }}>Solutions</span>
              </span>
            </Link>
            <p
              className="text-white/70 text-sm sm:text-base leading-relaxed max-w-md"
              style={{ lineHeight: 1.8 }}
            >
              MedRCM Solutions is a healthcare services organization focused exclusively on improving the financial health of healthcare providers through efficient, accurate, and compliant revenue cycle management.
            </p>
          </div>

          {/* Column 2: Quick Links (3 cols) */}
          <div className="lg:col-span-3">
            <h3
              className="text-base font-bold uppercase tracking-wider mb-6 text-white"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Quick Links
              <span
                className="block h-[2px] w-8 mt-2 rounded-full"
                style={{ background: TEAL }}
              />
            </h3>
            <ul className="space-y-3 text-sm">
              {MENUS.map((menu) => (
                <li key={menu.name}>
                  <Link
                    to={menu.path}
                    className="text-white/75 hover:text-white transition-colors duration-200 inline-flex items-center gap-1 group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform duration-200">
                      {menu.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services List (4 cols) */}
          <div className="lg:col-span-4">
            <h3
              className="text-base font-bold uppercase tracking-wider mb-6 text-white"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Our Services
              <span
                className="block h-[2px] w-8 mt-2 rounded-full"
                style={{ background: BLUE }}
              />
            </h3>
            <ul className="space-y-3 text-sm">
              {SERVICES_LINKS.map((service, index) => (
                <li key={index}>
                  <Link
                    to={service.path}
                    className="text-white/75 hover:text-white transition-colors duration-200 inline-flex items-center gap-1 group"
                  >
                    <ArrowUpRight
                      size={14}
                      style={{ color: TEAL }}
                      className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200"
                    />
                    <span className="group-hover:translate-x-1 transition-transform duration-200">
                      {service.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ═══════════════════════════════════════
           MIDDLE SECTION: Address, Email, Hours
        ═══════════════════════════════════════ */}
        <div className="py-12 border-b border-white/10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Address */}
          <div className="flex items-start gap-4 p-5 rounded-2xl bg-white/[0.03] border border-white/5">
            <div
              className="p-3 rounded-xl flex-shrink-0"
              style={{ background: `${BLUE}20`, border: `1px solid ${BLUE}40` }}
            >
              <MapPin size={22} color={BLUE} />
            </div>
            <div>
              <h4
                className="text-sm font-bold uppercase tracking-wider text-white mb-1"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Our Location
              </h4>
              <p className="text-white/70 text-sm leading-relaxed">
                Address
              </p>
            </div>
          </div>

          {/* Email & Contact */}
          <div className="flex items-start gap-4 p-5 rounded-2xl bg-white/[0.03] border border-white/5">
            <div
              className="p-3 rounded-xl flex-shrink-0"
              style={{ background: `${TEAL}20`, border: `1px solid ${TEAL}40` }}
            >
              <Mail size={22} color={TEAL} />
            </div>
            <div>
              <h4
                className="text-sm font-bold uppercase tracking-wider text-white mb-1"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Email & Phone
              </h4>
              <p className="text-white/70 text-sm leading-relaxed">
                <a
                  href="mailto:info@medrcmsolutions.com"
                  className="hover:text-white transition-colors block"
                >
                  info@medrcmsolutions.in
                </a>
                <a
                  href="tel:+91XXXXXXXXXX"
                  className="hover:text-white transition-colors block mt-1"
                >
                  +91 XXXXX XXXXX
                </a>
              </p>
            </div>
          </div>

          {/* Business Hours */}
          <div className="flex items-start gap-4 p-5 rounded-2xl bg-white/[0.03] border border-white/5">
            <div
              className="p-3 rounded-xl flex-shrink-0"
              style={{ background: `${NAVY}40`, border: `1px solid ${BLUE}40` }}
            >
              <Clock size={22} color={BLUE} />
            </div>
            <div>
              <h4
                className="text-sm font-bold uppercase tracking-wider text-white mb-2"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Business Hours
              </h4>
              <ul className="text-white/70 text-xs sm:text-sm space-y-1">
                <li className="flex justify-between gap-4">
                  <span>Monday – Friday:</span>
                  <span className="font-semibold text-white/90">9:00 AM – 6:00 PM</span>
                </li>
                <li className="flex justify-between gap-4">
                  <span>Saturday:</span>
                  <span className="font-semibold text-white/90">9:00 AM – 1:00 PM</span>
                </li>
                <li className="flex justify-between gap-4">
                  <span>Sunday:</span>
                  <span className="font-semibold" style={{ color: TEAL }}>Closed</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════
           BOTTOM SECTION: Copyrights
        ═══════════════════════════════════════ */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {currentYear} MedRCM Solutions. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}