import { useInView, motion } from "framer-motion";
import { useRef, useState } from "react";
import { useBreakpoint } from "./useBreakpoint";
import { MagneticBtn } from "./MagneticBtn";
import { Link } from "react-router-dom";
import { SERVICES } from "../utils/servicesdata";
import { RAW_PROJECTS } from "../utils/projectdata";
import { slugify } from "../utils/slugify";

const PROJECT_NAMES = Object.fromEntries(
  RAW_PROJECTS.map((p) => [slugify(p.title), p.title.split(" - ")[0]])
);


/* ─── TOKENS ──────────────────────────────────────────────────────────────── */
const T = {
  bg: "#F2F1ED", // warm off‑white (unchanged)
  bgAlt: "#EBE9E4", // soft greige (unchanged)
  ink: "#1A1A1A", // softer near‑black, less harsh than #0A0A0A
  muted: "#8F8C83", // warmer grey with a hint of olive
  border: "#D9D5CE", // subtle warm border, slightly darker than bgAlt
  accent: "#2255FF", // brand blue (unchanged)
  white: "#FFFFFF", // pure white (unchanged)
};




/* ─── ANIMATION HELPERS ───────────────────────────────────────────────────── */
const clipReveal = {
  hidden: { clipPath: "inset(0 100% 0 0)", opacity: 0 },
  show: {
    clipPath: "inset(0 0% 0 0)",
    opacity: 1,
    transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] },
  },
};
const fadeSlide = (dir = 1) => ({
  hidden: { opacity: 0, y: 40 * dir },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
});
const stag = (d = 0.08) => ({
  hidden: {},
  show: { transition: { staggerChildren: d } },
});

function useAnimInView(once = true) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, margin: "-60px" });
  return [ref, inView];
}



const TICKER_ITEMS = [
  "Software Engineering",
  "AI Systems",
  "Cloud Architecture",
  "Cybersecurity",
  "Data Science",
  "Mobile Apps",
  "API Development",
  "Business Automation",
  "Technology Consulting",
];

/* ─── TICKER ──────────────────────────────────────────────────────────────── */
function Ticker() {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div
      style={{
        overflow: "hidden",
        borderTop: `1px solid ${T.border}`,
        borderBottom: `1px solid ${T.border}`,
        padding: "14px 0",
        background: T.bg,
      }}
    >
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 24, ease: "linear", repeat: Infinity }}
        style={{
          display: "flex",
          gap: 0,
          whiteSpace: "nowrap",
          width: "max-content",
        }}
      >
        {items.map((item, i) => (
          <span
            key={i}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 28,
              padding: "0 28px",
              fontFamily: "'Cabinet Grotesk', sans-serif",
              fontSize: 13,
              fontWeight: 500,
              color: T.muted,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            {item}
            <span
              style={{
                width: 4,
                height: 4,
                borderRadius: "50%",
                background: T.accent,
                display: "inline-block",
                flexShrink: 0,
              }}
            />
          </span>
        ))}
      </motion.div>
    </div>
  );
}









/* ─── EXPANDED DESCRIPTION (details, who it's for, example work) ─────────── */
function ServiceExtra({ service, compact = false }) {
  const label = {
    fontFamily: "'Cabinet Grotesk', sans-serif",
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: T.ink,
    marginBottom: 6,
  };
  const text = {
    fontFamily: "'Cabinet Grotesk', sans-serif",
    fontSize: compact ? 15 : 16,
    color: T.muted,
    lineHeight: 1.7,
    maxWidth: 560,
  };
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: compact ? 16 : 20,
        marginTop: compact ? 0 : 24,
        marginBottom: compact ? 22 : 0,
      }}
    >
      <p style={{ ...text, margin: 0 }}>{service.details}</p>
      <div>
        <p style={{ ...label, margin: "0 0 6px" }}>Good fit for</p>
        <p style={{ ...text, margin: 0 }}>{service.forWho}</p>
      </div>
      {service.examples.length > 0 && (
        <div>
          <p style={{ ...label, margin: "0 0 8px" }}>Example work</p>
          <ul
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "flex",
              flexWrap: "wrap",
              gap: 8,
            }}
          >
            {service.examples.map((slug) => (
              <li key={slug}>
                <Link
                  to={`/projects/${slug}`}
                  style={{
                    display: "inline-block",
                    fontFamily: "'Cabinet Grotesk', sans-serif",
                    fontSize: 13,
                    fontWeight: 600,
                    color: T.accent,
                    textDecoration: "none",
                    border: `1px solid ${T.border}`,
                    borderRadius: 100,
                    padding: "6px 14px",
                  }}
                >
                  {PROJECT_NAMES[slug] || slug} →
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function Services() {
  const [active, setActive] = useState(0);
  const [openIdx, setOpenIdx] = useState(null); // accordion for mobile
  const [ref, inView] = useAnimInView();
  const { isTablet } = useBreakpoint();

  const toggleAccordion = (i) => setOpenIdx(openIdx === i ? null : i);

  return (
    <section id="services" style={{ background: T.bg, padding: "120px 0 0" }}>
      <Ticker />
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "100px clamp(20px,5vw,40px)",
        }}
      >
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          variants={stag(0.1)}
        >
          <motion.p
            variants={fadeSlide()}
            style={{
              fontFamily: "'Cabinet Grotesk', sans-serif",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: T.muted,
              textTransform: "uppercase",
              marginBottom: 14,
            }}
          >
            What we do
          </motion.p>
          <motion.h2
            variants={clipReveal}
            style={{
              fontFamily: "'Clash Display', sans-serif",
              fontSize: "clamp(28px,5vw,72px)",
              fontWeight: 700,
              letterSpacing: isTablet ? "-1.5px" : "-2.5px",
              color: T.ink,
              marginBottom: 72,
              lineHeight: 1.02,
              maxWidth: 700,
            }}
          >
            A full spectrum of ICT capability
          </motion.h2>
        </motion.div>

        {isTablet ? (
          /* ── Mobile / Tablet: Accordion ── */
          <div style={{ borderTop: `1px solid ${T.border}` }}>
            {SERVICES.map((s, i) => (
              <div key={i} style={{ borderBottom: `1px solid ${T.border}` }}>
                <button
                  onClick={() => toggleAccordion(i)}
                  aria-expanded={openIdx === i}
                  aria-controls={`service-panel-${s.id}`}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    background: "none",
                    border: "none",
                    padding: "20px 4px",
                    cursor: "pointer",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{ display: "flex", gap: 14, alignItems: "center" }}
                  >
                    <span
                      style={{
                        fontFamily: "'Cabinet Grotesk', sans-serif",
                        fontSize: 11,
                        color: openIdx === i ? T.accent : T.muted,
                        fontWeight: 600,
                        letterSpacing: "0.08em",
                      }}
                    >
                      {s.id}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Clash Display', sans-serif",
                        fontSize: 17,
                        fontWeight: 600,
                        color: openIdx === i ? T.ink : T.muted,
                        letterSpacing: "-0.3px",
                      }}
                    >
                      {s.title}
                    </span>
                  </div>
                  <motion.span
                    animate={{ rotate: openIdx === i ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    style={{
                      fontSize: 22,
                      color: T.accent,
                      lineHeight: 1,
                      flexShrink: 0,
                      marginLeft: 12,
                    }}
                  >
                    +
                  </motion.span>
                </button>
                {/* Always rendered (just collapsed) so every service's text is in the HTML */}
                    <motion.div
                      id={`service-panel-${s.id}`}
                      initial={false}
                      animate={
                        openIdx === i
                          ? { height: "auto", opacity: 1 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      style={{ overflow: "hidden" }}
                      aria-hidden={openIdx !== i}
                    >
                      <div style={{ padding: "0 4px 24px" }}>
                        <p
                          style={{
                            fontFamily: "'Cabinet Grotesk', sans-serif",
                            fontSize: 16,
                            color: T.muted,
                            lineHeight: 1.72,
                            marginBottom: 20,
                          }}
                        >
                          {s.body}
                        </p>
                        <ServiceExtra service={s} compact />
                        <button
                          onClick={() =>
                            document
                              .getElementById("contact")
                              ?.scrollIntoView({ behavior: "smooth" })
                          }
                          style={{
                            background: "none",
                            border: `1.5px solid ${T.border}`,
                            color: T.ink,
                            padding: "10px 22px",
                            borderRadius: 100,
                            fontFamily: "'Cabinet Grotesk', sans-serif",
                            fontWeight: 700,
                            fontSize: 14,
                            cursor: "pointer",
                          }}
                        >
                          Discuss this service →
                        </button>
                      </div>
                    </motion.div>
              </div>
            ))}
          </div>
        ) : (
          /* ── Desktop: Tab panel ── */
          <div
            style={{
              display: "flex",
              gap: 0,
              borderTop: `1px solid ${T.border}`,
            }}
          >
            {/* Left index */}
            <div
              style={{
                width: "40%",
                flexShrink: 0,
                borderRight: `1px solid ${T.border}`,
              }}
            >
              {SERVICES.map((s, i) => (
                <motion.button
                  key={i}
                  data-hover
                  onClick={() => setActive(i)}
                  whileHover={{ x: 6 }}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    background: active === i ? T.bgAlt : "transparent",
                    border: "none",
                    borderBottom: `1px solid ${T.border}`,
                    padding: "22px 28px 22px 24px",
                    cursor: "none",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    transition: "background 0.2s",
                    borderLeft:
                      active === i
                        ? `3px solid ${T.accent}`
                        : "3px solid transparent",
                  }}
                >
                  <div
                    style={{ display: "flex", gap: 16, alignItems: "center" }}
                  >
                    <span
                      style={{
                        fontFamily: "'Cabinet Grotesk', sans-serif",
                        fontSize: 11,
                        color: active === i ? T.accent : T.muted,
                        fontWeight: 600,
                        letterSpacing: "0.08em",
                      }}
                    >
                      {s.id}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Clash Display', sans-serif",
                        fontSize: 16,
                        fontWeight: 600,
                        color: active === i ? T.ink : T.muted,
                        letterSpacing: "-0.3px",
                      }}
                    >
                      {s.title}
                    </span>
                  </div>
                  <motion.span
                    animate={{
                      x: active === i ? 0 : -4,
                      opacity: active === i ? 1 : 0,
                    }}
                    style={{ color: T.accent, fontSize: 18 }}
                  >
                    →
                  </motion.span>
                </motion.button>
              ))}
            </div>
            {/* Right content */}
            <div
              style={{
                flex: 1,
                padding: "48px 52px",
                minHeight: 400,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              {/* All panels are rendered (inactive ones hidden) so every
                  service's text is in the HTML for search engines and AI. */}
              {SERVICES.map((svc, i) => (
                <motion.div
                  key={svc.id}
                  hidden={active !== i}
                  initial={false}
                  animate={active === i ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div
                    style={{
                      fontFamily: "'Clash Display', sans-serif",
                      fontSize: 11,
                      fontWeight: 600,
                      letterSpacing: "0.12em",
                      color: T.accent,
                      textTransform: "uppercase",
                      marginBottom: 20,
                    }}
                  >
                    {svc.id} /{" "}
                    {SERVICES.length.toString().padStart(2, "0")}
                  </div>
                  <h3
                    style={{
                      fontFamily: "'Clash Display', sans-serif",
                      fontSize: "clamp(28px,3.5vw,52px)",
                      fontWeight: 700,
                      letterSpacing: "-1.5px",
                      color: T.ink,
                      marginBottom: 24,
                      lineHeight: 1.08,
                    }}
                  >
                    {svc.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Cabinet Grotesk', sans-serif",
                      fontSize: 18,
                      color: T.muted,
                      lineHeight: 1.72,
                      maxWidth: 480,
                    }}
                  >
                    {svc.body}
                  </p>
                  <ServiceExtra service={svc} />
                  <div style={{ marginTop: 36 }}>
                    <MagneticBtn
                      onClick={() =>
                        document
                          .getElementById("contact")
                          ?.scrollIntoView({ behavior: "smooth" })
                      }
                    >
                      Discuss this service
                    </MagneticBtn>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

