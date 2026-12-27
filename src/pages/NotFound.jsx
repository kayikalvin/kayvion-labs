import { Link } from "react-router-dom";
import SEO from "../components/SEO";

const T = {
  bg: "#F2F1ED",
  ink: "#1A1A1A",
  muted: "#8F8C83",
  border: "#D9D5CE",
  accent: "#2255FF",
  white: "#FFFFFF",
};

// Rendered for any URL that doesn't match a page (and for unknown project
// slugs). Prerendered to dist/404.html, which Vercel serves with a 404 status.
export default function NotFound() {
  return (
    <section
      style={{
        minHeight: "70vh",
        background: T.bg,
        display: "flex",
        alignItems: "center",
        padding: "120px clamp(20px,5vw,40px) 80px",
      }}
    >
      <SEO
        title="Page not found"
        description="The page you were looking for doesn't exist. Browse Kayvion Labs' services and projects instead."
        path="/404"
        noindex
      />
      <style>{`@import url('https://api.fontshare.com/v2/css?f[]=clash-display@600,700&f[]=cabinet-grotesk@400,500,700&display=swap');`}</style>

      <div style={{ maxWidth: 1280, margin: "0 auto", width: "100%" }}>
        <p
          style={{
            fontFamily: "'Cabinet Grotesk', sans-serif",
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: T.muted,
            marginBottom: 20,
          }}
        >
          Error 404
        </p>
        <h1
          style={{
            fontFamily: "'Clash Display', sans-serif",
            fontSize: "clamp(44px, 8vw, 112px)",
            fontWeight: 700,
            letterSpacing: "-3px",
            lineHeight: 0.95,
            color: T.ink,
            margin: "0 0 24px",
          }}
        >
          Page not found<span style={{ color: T.accent }}>.</span>
        </h1>
        <p
          style={{
            fontFamily: "'Cabinet Grotesk', sans-serif",
            fontSize: "clamp(15px,1.6vw,18px)",
            lineHeight: 1.65,
            color: T.muted,
            maxWidth: 520,
            marginBottom: 40,
          }}
        >
          This link may be old or mistyped. Here's where you can go instead.
        </p>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          {[
            { to: "/", label: "Back to home", primary: true },
            { to: "/projects", label: "See our projects" },
            { to: "/get-a-quote", label: "Get a quote" },
          ].map((l) => (
            <Link
              key={l.to}
              to={l.to}
              style={{
                fontFamily: "'Cabinet Grotesk', sans-serif",
                fontSize: 15,
                fontWeight: 700,
                textDecoration: "none",
                padding: "14px 26px",
                borderRadius: 999,
                background: l.primary ? T.ink : "transparent",
                color: l.primary ? T.white : T.ink,
                border: `1px solid ${l.primary ? T.ink : T.border}`,
              }}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
