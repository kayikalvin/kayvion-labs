import { useRef } from "react";
import { useInView, motion } from "framer-motion";
import { useBreakpoint } from "./useBreakpoint";
import { FAQS } from "../utils/faqdata";

/* ─── TOKENS (same as the other homepage sections) ──────────────────────── */
const T = {
  bg: "#F2F1ED",
  ink: "#1A1A1A",
  muted: "#8F8C83",
  border: "#D9D5CE",
  accent: "#2255FF",
};

const fadeSlide = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};
const clipReveal = {
  hidden: { clipPath: "inset(0 100% 0 0)", opacity: 0 },
  show: {
    clipPath: "inset(0 0% 0 0)",
    opacity: 1,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

// Answers live in native <details> elements, so the full text is in the HTML
// (for search engines and AI crawlers) even when a question is collapsed.
export default function FAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const { isTablet } = useBreakpoint();

  return (
    <section
      id="faq"
      style={{ background: T.bg, padding: "clamp(72px,10vw,120px) 0" }}
    >
      <style>{`
        .kv-faq summary { list-style: none; }
        .kv-faq summary::-webkit-details-marker { display: none; }
        .kv-faq .kv-faq-icon { transition: transform 0.3s ease; }
        .kv-faq details[open] .kv-faq-icon { transform: rotate(45deg); }
        .kv-faq summary:hover .kv-faq-q { color: ${T.accent}; }
        .kv-faq summary:focus-visible { outline: 2px solid ${T.accent}; outline-offset: 4px; }
      `}</style>

      <motion.div
        ref={ref}
        initial="hidden"
        animate={inView ? "show" : "hidden"}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 clamp(20px,5vw,40px)",
          display: "grid",
          gridTemplateColumns: isTablet ? "1fr" : "minmax(0,1fr) minmax(0,1.6fr)",
          gap: isTablet ? 40 : 80,
          alignItems: "start",
        }}
      >
        <div style={{ position: isTablet ? "static" : "sticky", top: 120 }}>
          <motion.p
            variants={fadeSlide}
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
            FAQ
          </motion.p>
          <motion.h2
            variants={clipReveal}
            style={{
              fontFamily: "'Clash Display', sans-serif",
              fontSize: "clamp(28px,5vw,64px)",
              fontWeight: 700,
              letterSpacing: isTablet ? "-1.5px" : "-2px",
              color: T.ink,
              lineHeight: 1.04,
              marginBottom: 20,
            }}
          >
            Questions,
            <br />
            answered.
          </motion.h2>
          <motion.p
            variants={fadeSlide}
            style={{
              fontFamily: "'Cabinet Grotesk', sans-serif",
              fontSize: 16,
              color: T.muted,
              lineHeight: 1.7,
              maxWidth: 380,
            }}
          >
            Something else on your mind? Email info@kayvionlabs.com and you'll
            hear back within one business day.
          </motion.p>
        </div>

        <div className="kv-faq" style={{ borderTop: `1px solid ${T.border}` }}>
          {FAQS.map((f) => (
            <motion.details
              key={f.q}
              variants={fadeSlide}
              style={{ borderBottom: `1px solid ${T.border}` }}
            >
              <summary
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 24,
                  padding: "24px 0",
                  cursor: "pointer",
                }}
              >
                <h3
                  className="kv-faq-q"
                  style={{
                    margin: 0,
                    fontFamily: "'Clash Display', sans-serif",
                    fontSize: "clamp(17px,1.8vw,22px)",
                    fontWeight: 600,
                    letterSpacing: "-0.4px",
                    lineHeight: 1.3,
                    color: T.ink,
                    transition: "color 0.3s",
                  }}
                >
                  {f.q}
                </h3>
                <span
                  className="kv-faq-icon"
                  aria-hidden="true"
                  style={{
                    flexShrink: 0,
                    fontFamily: "'Cabinet Grotesk', sans-serif",
                    fontSize: 28,
                    lineHeight: 1,
                    color: T.accent,
                  }}
                >
                  +
                </span>
              </summary>
              <p
                style={{
                  margin: 0,
                  padding: "0 48px 28px 0",
                  fontFamily: "'Cabinet Grotesk', sans-serif",
                  fontSize: 16,
                  lineHeight: 1.7,
                  color: T.muted,
                  maxWidth: 680,
                }}
              >
                {f.a}
              </p>
            </motion.details>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
