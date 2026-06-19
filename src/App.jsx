import { useState, useEffect, useRef } from "react";

// ─── DESIGN TOKENS ────────────────────────────────────────────────
const C = {
  navy: "#0A1F6B",
  navyDark: "#060E38",
  navyMid: "#102280",
  gold: "#D4AF37",
  goldLight: "#F0CC55",
  accent: "#F5C400",
  cream: "#FDFAF3",
  white: "#FFFFFF",
  muted: "#64748b",
  lightBg: "#F8F6F0",
};

// ─── INLINE STYLES / HELPERS ──────────────────────────────────────
const fadeUp = `
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(32px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes floatA {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-18px) rotate(8deg); }
  }
  @keyframes floatB {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-12px) rotate(-6deg); }
  }
  @keyframes shimmer {
    0% { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  @keyframes pulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(212,175,55,0.5); }
    50% { box-shadow: 0 0 0 16px rgba(212,175,55,0); }
  }
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes slideDown {
    from { opacity: 0; transform: translateY(-16px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

// ─── LOGO COMPONENT (SVG recreation from image) ──────────────────
function SaraswatiLogo({ size = 80, dark = false }) {
  const fill = dark ? C.navy : C.gold;
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Outer circle */}
      <circle cx="100" cy="95" r="72" stroke={fill} strokeWidth="1.5" fill="none" />
      {/* Lotus top small */}
      <ellipse cx="100" cy="23" rx="8" ry="5" fill={fill} opacity="0.9" />
      <ellipse cx="94" cy="25" rx="5" ry="3" fill={fill} opacity="0.7" />
      <ellipse cx="106" cy="25" rx="5" ry="3" fill={fill} opacity="0.7" />
      {/* Divine figure silhouette */}
      <ellipse cx="100" cy="68" rx="18" ry="22" fill={fill} opacity="0.12" />
      {/* Head */}
      <ellipse cx="100" cy="52" rx="10" ry="11" fill={fill} opacity="0.9" />
      {/* Crown */}
      <path d="M90 44 Q100 35 110 44" stroke={fill} strokeWidth="1.5" fill="none" />
      <line x1="100" y1="35" x2="100" y2="39" stroke={fill} strokeWidth="1" />
      <line x1="94" y1="37" x2="93" y2="41" stroke={fill} strokeWidth="1" />
      <line x1="106" y1="37" x2="107" y2="41" stroke={fill} strokeWidth="1" />
      {/* Body */}
      <path d="M85 70 Q80 90 82 110 Q100 118 118 110 Q120 90 115 70 Q100 78 85 70Z" fill={fill} opacity="0.85" />
      {/* Veena (instrument) */}
      <path d="M78 75 Q68 88 70 105 Q72 112 78 110" stroke={fill} strokeWidth="2" fill="none" />
      <path d="M70 105 Q65 108 64 112" stroke={fill} strokeWidth="1.5" fill="none" />
      <circle cx="64" cy="113" r="3" fill={fill} />
      {/* Strings */}
      <line x1="70" y1="80" x2="78" y2="108" stroke={fill} strokeWidth="0.8" opacity="0.7" />
      <line x1="73" y1="79" x2="80" y2="107" stroke={fill} strokeWidth="0.8" opacity="0.7" />
      {/* Right arm */}
      <path d="M115 72 Q128 68 132 60" stroke={fill} strokeWidth="2" fill="none" />
      {/* Left arm holding mala */}
      <path d="M85 72 Q75 68 72 62" stroke={fill} strokeWidth="2" fill="none" />
      {/* Mala beads */}
      <path d="M72 62 Q70 68 71 76 Q72 82 70 86" stroke={fill} strokeWidth="1" fill="none" strokeDasharray="2,2" />
      {/* Big lotus base */}
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const x = 100 + 32 * Math.cos(rad);
        const y = 138 + 16 * Math.sin(rad);
        return (
          <ellipse
            key={i}
            cx={(100 + x) / 2}
            cy={(138 + y) / 2}
            rx="14"
            ry="6"
            transform={`rotate(${angle}, ${(100 + x) / 2}, ${(138 + y) / 2})`}
            fill={fill}
            opacity={i % 2 === 0 ? "0.85" : "0.55"}
          />
        );
      })}
      {/* Center lotus */}
      <ellipse cx="100" cy="130" rx="22" ry="10" fill={fill} opacity="0.95" />
      {/* Halo behind head */}
      <circle cx="100" cy="55" r="17" stroke={fill} strokeWidth="1" fill="none" opacity="0.5" />
    </svg>
  );
}


// ─── REAL LOGO IMAGE COMPONENT ────────────────────────────────────
// Place your actual logo at: public/images/logo.jpeg
function RealLogoImage({ size = 100, rounded = "50%" }) {
  return (
    <img
      src="/images/logo.png
      "
      alt="Saraswati Academy Logo"
      style={{
        width: size,
        height: size,
        objectFit: "contain",
        borderRadius: rounded,
        display: "block",
      }}
    />
  );
}

// ─── TRANSLUCENT LOGO CARD ────────────────────────────────────────
function TranslucentLogoCard({ size = 130, imageSize = 104 }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: "linear-gradient(145deg, rgba(255,255,255,0.10), rgba(212,175,55,0.08))",
        border: `1.5px solid rgba(212,175,55,0.38)`,
        boxShadow: `
          0 20px 60px rgba(0,0,0,0.28),
          inset 0 1px 0 rgba(255,255,255,0.18),
          0 0 45px rgba(212,175,55,0.16)
        `,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        animation: "pulse 3s ease-in-out infinite",
        overflow: "hidden",
        padding: 14,
      }}
    >
      <div
        style={{
          width: imageSize,
          height: imageSize,
          borderRadius: "50%",
          background: "rgba(6,14,56,0.36)",
          border: "1px solid rgba(212,175,55,0.22)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "inset 0 0 25px rgba(0,0,0,0.28)",
          overflow: "hidden",
        }}
      >
        <RealLogoImage size={imageSize - 8} />
      </div>
    </div>
  );
}

// ─── FLOATING PARTICLES ───────────────────────────────────────────
function Particles() {
  const items = [
    { top: "12%", left: "8%", size: 40, delay: "0s", dur: "6s", icon: "📚" },
    { top: "25%", left: "90%", size: 32, delay: "1s", dur: "7s", icon: "✏️" },
    { top: "60%", left: "5%", size: 28, delay: "2s", dur: "8s", icon: "🎓" },
    { top: "75%", left: "88%", size: 36, delay: "0.5s", dur: "6.5s", icon: "⭐" },
    { top: "45%", left: "92%", size: 24, delay: "1.5s", dur: "7.5s", icon: "🏆" },
    { top: "15%", left: "80%", size: 30, delay: "2.5s", dur: "9s", icon: "💡" },
  ];
  return (
    <>
      {items.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: p.top,
            left: p.left,
            fontSize: p.size,
            animation: `${i % 2 === 0 ? "floatA" : "floatB"} ${p.dur} ${p.delay} ease-in-out infinite`,
            opacity: 0.12,
            pointerEvents: "none",
            userSelect: "none",
            zIndex: 1,
          }}
        >
          {p.icon}
        </div>
      ))}
    </>
  );
}

// ─── USE INTERSECTION OBSERVER ────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function AnimatedSection({ children, delay = 0, className = "", style = {} }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ─── NAVBAR ──────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const links = [
    { label: "About", href: "#about" },
    { label: "Why Us", href: "#why" },
    { label: "Courses", href: "#courses" },
    { label: "Features", href: "#features" },
    { label: "Contact", href: "#contact" },
  ];

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: scrolled ? "0.6rem 2rem" : "1.1rem 2rem",
          background: scrolled
            ? "rgba(6,14,56,0.97)"
            : "transparent",
          backdropFilter: scrolled ? "blur(18px)" : "none",
          borderBottom: scrolled ? `1px solid rgba(212,175,55,0.18)` : "none",
          transition: "all 0.4s ease",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", cursor: "pointer" }} onClick={() => scrollTo("#hero")}>
          <RealLogoImage size={42} />
          <div>
            <div style={{ color: C.gold, fontWeight: 800, fontSize: "1rem", letterSpacing: "0.05em", lineHeight: 1.1 }}>
              SARASWATI
            </div>
            <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.65rem", letterSpacing: "0.15em", lineHeight: 1 }}>
              ACADEMY
            </div>
          </div>
        </div>

        {/* Desktop links */}
        <div style={{ display: "flex", gap: "2rem", alignItems: "center" }} className="desktop-nav">
          {links.map((l) => (
            <button
              key={l.label}
              onClick={() => scrollTo(l.href)}
              style={{
                background: "none",
                border: "none",
                color: "rgba(255,255,255,0.85)",
                fontSize: "0.85rem",
                fontWeight: 500,
                letterSpacing: "0.08em",
                cursor: "pointer",
                padding: "0.25rem 0",
                borderBottom: "1px solid transparent",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => { e.target.style.color = C.gold; e.target.style.borderBottomColor = C.gold; }}
              onMouseLeave={(e) => { e.target.style.color = "rgba(255,255,255,0.85)"; e.target.style.borderBottomColor = "transparent"; }}
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => window.open("https://wa.me/918815905238?text=Hi, I want to know about admissions at Saraswati Academy", "_blank")}
            style={{
              background: `linear-gradient(135deg, ${C.gold}, ${C.accent})`,
              border: "none",
              color: C.navyDark,
              fontWeight: 700,
              fontSize: "0.8rem",
              letterSpacing: "0.08em",
              padding: "0.55rem 1.4rem",
              borderRadius: "50px",
              cursor: "pointer",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={(e) => { e.target.style.transform = "scale(1.05)"; e.target.style.boxShadow = `0 4px 20px rgba(212,175,55,0.4)`; }}
            onMouseLeave={(e) => { e.target.style.transform = "scale(1)"; e.target.style.boxShadow = "none"; }}
          >
            Enroll Now
          </button>
        </div>

        {/* Hamburger */}
        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: "none", border: "none", cursor: "pointer", padding: "0.5rem" }}
        >
          <div style={{ width: 24, height: 2, background: C.gold, marginBottom: 5, transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translate(5px,5px)" : "none" }} />
          <div style={{ width: 24, height: 2, background: C.gold, marginBottom: 5, opacity: menuOpen ? 0 : 1, transition: "all 0.3s" }} />
          <div style={{ width: 24, height: 2, background: C.gold, transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translate(5px,-5px)" : "none" }} />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(6,14,56,0.97)",
            zIndex: 99,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "2rem",
            animation: "slideDown 0.3s ease",
          }}
        >
          <div style={{ position: "absolute", top: "1.5rem", right: "1.5rem" }}>
            <button onClick={() => setMenuOpen(false)} style={{ background: "none", border: "none", color: C.gold, fontSize: "1.5rem", cursor: "pointer" }}>✕</button>
          </div>
          <RealLogoImage size={70} />
          {links.map((l) => (
            <button
              key={l.label}
              onClick={() => scrollTo(l.href)}
              style={{
                background: "none",
                border: "none",
                color: "white",
                fontSize: "1.5rem",
                fontWeight: 600,
                letterSpacing: "0.12em",
                cursor: "pointer",
              }}
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => { window.open("https://wa.me/918815905238", "_blank"); setMenuOpen(false); }}
            style={{
              background: `linear-gradient(135deg, ${C.gold}, ${C.accent})`,
              border: "none",
              color: C.navyDark,
              fontWeight: 700,
              fontSize: "1rem",
              padding: "0.75rem 2rem",
              borderRadius: "50px",
              cursor: "pointer",
            }}
          >
            Enroll Now
          </button>
        </div>
      )}
    </>
  );
}

// ─── HERO ────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        background: `linear-gradient(135deg, ${C.navyDark} 0%, ${C.navy} 55%, #1a3080 100%)`,
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "7rem 2rem 4rem",
      }}
    >
      {/* Background grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(212,175,55,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(212,175,55,0.04) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          zIndex: 0,
        }}
      />
      {/* Glow orbs */}
      <div style={{ position: "absolute", top: "20%", left: "15%", width: 300, height: 300, borderRadius: "50%", background: `radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 70%)`, pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "absolute", bottom: "10%", right: "10%", width: 400, height: 400, borderRadius: "50%", background: `radial-gradient(circle, rgba(10,31,107,0.5) 0%, transparent 70%)`, pointerEvents: "none", zIndex: 0 }} />

      <Particles />

      <div style={{ position: "relative", zIndex: 2, textAlign: "center", maxWidth: 800 }}>
        {/* Logo */}
        <div
          style={{
            animation: "fadeIn 1s ease 0.2s both",
            marginBottom: "2rem",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <TranslucentLogoCard size={130} imageSize={104} />
        </div>

        {/* Badge */}
        <div style={{ animation: "fadeUp 0.8s ease 0.3s both" }}>
          <span
            style={{
              display: "inline-block",
              background: `linear-gradient(135deg, rgba(212,175,55,0.2), rgba(245,196,0,0.1))`,
              border: `1px solid rgba(212,175,55,0.4)`,
              color: C.goldLight,
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.2em",
              padding: "0.4rem 1.2rem",
              borderRadius: "50px",
              marginBottom: "1.5rem",
              textTransform: "uppercase",
            }}
          >
            ✦ Admissions Open 2025–26 ✦
          </span>
        </div>

        {/* Headline */}
        <h1
          style={{
            animation: "fadeUp 0.8s ease 0.5s both",
            color: C.white,
            fontSize: "clamp(2rem, 6vw, 3.8rem)",
            fontWeight: 800,
            lineHeight: 1.15,
            marginBottom: "1rem",
            letterSpacing: "-0.01em",
          }}
        >
          Saraswati Academy{" "}
          <span
            style={{
              background: `linear-gradient(135deg, ${C.gold}, ${C.accent}, ${C.goldLight})`,
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              animation: "shimmer 3s linear infinite",
            }}
          >
            Coaching Classes
          </span>
        </h1>

        <p
          style={{
            animation: "fadeUp 0.8s ease 0.65s both",
            color: "rgba(255,255,255,0.7)",
            fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
            marginBottom: "0.75rem",
            fontWeight: 400,
            letterSpacing: "0.03em",
          }}
        >
          Classes 1<sup>st</sup> to 12<sup>th</sup> · All Boards · All Subjects
        </p>

        {/* Free demo pill */}
        <div style={{ animation: "fadeUp 0.8s ease 0.75s both", marginBottom: "2.5rem" }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              background: `linear-gradient(135deg, ${C.gold}, ${C.accent})`,
              color: C.navyDark,
              fontWeight: 700,
              fontSize: "0.9rem",
              padding: "0.5rem 1.5rem",
              borderRadius: "50px",
              letterSpacing: "0.06em",
            }}
          >
            🎯 4 Days Free Demo Classes
          </span>
        </div>

        {/* CTAs */}
        <div
          style={{
            animation: "fadeUp 0.8s ease 0.9s both",
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={() => window.open("https://wa.me/918815905238?text=Hi! I'd like to apply for admission at Saraswati Academy.", "_blank")}
            style={{
              background: `linear-gradient(135deg, ${C.gold}, ${C.accent})`,
              border: "none",
              color: C.navyDark,
              fontWeight: 700,
              fontSize: "0.95rem",
              letterSpacing: "0.06em",
              padding: "0.9rem 2.2rem",
              borderRadius: "50px",
              cursor: "pointer",
              transition: "transform 0.2s, box-shadow 0.2s",
              boxShadow: `0 4px 30px rgba(212,175,55,0.35)`,
            }}
            onMouseEnter={(e) => { e.target.style.transform = "translateY(-2px) scale(1.03)"; e.target.style.boxShadow = `0 8px 40px rgba(212,175,55,0.5)`; }}
            onMouseLeave={(e) => { e.target.style.transform = "translateY(0) scale(1)"; e.target.style.boxShadow = `0 4px 30px rgba(212,175,55,0.35)`; }}
          >
            Apply for Admission →
          </button>
          <button
            onClick={() => window.open("tel:8815905238")}
            style={{
              background: "transparent",
              border: `1.5px solid rgba(212,175,55,0.5)`,
              color: C.gold,
              fontWeight: 600,
              fontSize: "0.95rem",
              letterSpacing: "0.06em",
              padding: "0.9rem 2.2rem",
              borderRadius: "50px",
              cursor: "pointer",
              transition: "all 0.2s",
              backdropFilter: "blur(10px)",
            }}
            onMouseEnter={(e) => { e.target.style.background = "rgba(212,175,55,0.1)"; e.target.style.borderColor = C.gold; }}
            onMouseLeave={(e) => { e.target.style.background = "transparent"; e.target.style.borderColor = "rgba(212,175,55,0.5)"; }}
          >
            📞 Call Now
          </button>
        </div>

        {/* Stats row */}
        <div
          style={{
            animation: "fadeUp 0.8s ease 1.1s both",
            marginTop: "4rem",
            display: "flex",
            gap: "2rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {[
            { val: "12+", label: "Years Experience" },
            { val: "500+", label: "Students Taught" },
            { val: "All Boards", label: "CBSE, MP, ICSE" },
            { val: "4 Days", label: "Free Demo Trial" },
          ].map((s, i) => (
            <div
              key={i}
              style={{
                textAlign: "center",
                padding: "1rem 1.5rem",
                background: "rgba(255,255,255,0.04)",
                borderRadius: 12,
                border: "1px solid rgba(212,175,55,0.12)",
                backdropFilter: "blur(8px)",
                minWidth: 110,
              }}
            >
              <div style={{ color: C.gold, fontSize: "1.4rem", fontWeight: 800, lineHeight: 1 }}>{s.val}</div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.72rem", marginTop: "0.3rem", letterSpacing: "0.05em" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.4rem",
          opacity: 0.4,
          animation: "fadeIn 1s ease 2s both",
        }}
      >
        <div style={{ width: 1, height: 50, background: `linear-gradient(to bottom, transparent, ${C.gold})` }} />
        <div style={{ color: C.gold, fontSize: "0.65rem", letterSpacing: "0.2em" }}>SCROLL</div>
      </div>
    </section>
  );
}

// ─── SECTION HEADER ───────────────────────────────────────────────
function SectionHeader({ eyebrow, title, subtitle, light = false }) {
  return (
    <div style={{ textAlign: "center", marginBottom: "4rem" }}>
      <div
        style={{
          display: "inline-block",
          color: C.gold,
          fontSize: "0.72rem",
          fontWeight: 700,
          letterSpacing: "0.25em",
          textTransform: "uppercase",
          marginBottom: "0.75rem",
          padding: "0.3rem 1rem",
          border: `1px solid rgba(212,175,55,0.3)`,
          borderRadius: "50px",
        }}
      >
        {eyebrow}
      </div>
      <h2
        style={{
          fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
          fontWeight: 800,
          color: light ? C.white : C.navyDark,
          lineHeight: 1.2,
          marginBottom: "1rem",
          letterSpacing: "-0.01em",
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p style={{ color: light ? "rgba(255,255,255,0.6)" : C.muted, fontSize: "1.05rem", maxWidth: 560, margin: "0 auto" }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

// ─── ABOUT ────────────────────────────────────────────────────────
function About() {
  const pillars = [
    { icon: "👨‍🏫", title: "Expert Faculty", desc: "Dedicated teachers with years of subject mastery, bringing clarity and passion to every class." },
    { icon: "🎯", title: "Individual Attention", desc: "Small batch sizes ensure every student gets the guidance they deserve — no child left behind." },
    { icon: "📊", title: "Regular Assessments", desc: "Consistent testing helps identify gaps early, keeping students on track throughout the year." },
    { icon: "👨‍👩‍👧", title: "Parent Updates", desc: "Transparent progress sharing keeps parents informed, involved, and confident in their child's journey." },
  ];

  return (
    <section id="about" style={{ background: C.cream, padding: "6rem 2rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <AnimatedSection>
          <SectionHeader
            eyebrow="Our Philosophy"
            title="Building Bright Futures"
            subtitle="At Saraswati Academy, we believe every student has the potential to excel. Our role is to nurture that potential with care, structure, and unwavering support."
          />
        </AnimatedSection>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {pillars.map((p, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div
                style={{
                  background: C.white,
                  borderRadius: 16,
                  padding: "2rem 1.75rem",
                  border: `1px solid rgba(10,31,107,0.07)`,
                  transition: "transform 0.3s, box-shadow 0.3s",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow = `0 20px 50px rgba(10,31,107,0.12)`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div style={{ fontSize: "2.2rem", marginBottom: "1rem" }}>{p.icon}</div>
                <h3 style={{ color: C.navy, fontWeight: 700, fontSize: "1.1rem", marginBottom: "0.6rem" }}>{p.title}</h3>
                <p style={{ color: C.muted, fontSize: "0.9rem", lineHeight: 1.6 }}>{p.desc}</p>
                <div style={{ marginTop: "1.25rem", width: 40, height: 3, background: `linear-gradient(90deg, ${C.gold}, ${C.accent})`, borderRadius: 2 }} />
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── WHY CHOOSE US ────────────────────────────────────────────────
function WhyUs() {
  const features = [
    { icon: "✅", title: "Attendance Tracking", desc: "Daily attendance is monitored and parents are notified instantly for any absence." },
    { icon: "📈", title: "Test Monitoring", desc: "Every test result is recorded and trended over time to identify improvement areas." },
    { icon: "📝", title: "Homework Management", desc: "Structured homework with systematic follow-up ensures consistent home practice." },
    { icon: "📱", title: "Parent Progress Reports", desc: "Digital progress profiles shared regularly, keeping families in the loop." },
    { icon: "🤝", title: "Personalized Attention", desc: "Each student's unique learning style is understood and accommodated." },
    { icon: "🎓", title: "Free Demo Classes", desc: "4 days of completely free classes before any commitment — experience the quality firsthand." },
  ];

  return (
    <section id="why" style={{ background: `linear-gradient(135deg, ${C.navyDark} 0%, ${C.navy} 100%)`, padding: "6rem 2rem", position: "relative", overflow: "hidden" }}>
      {/* Background pattern */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(rgba(212,175,55,0.05) 1px, transparent 1px)`, backgroundSize: "32px 32px", zIndex: 0 }} />

      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <AnimatedSection>
          <SectionHeader
            eyebrow="Why Saraswati Academy"
            title="Everything a Student Needs"
            subtitle="We've built a complete ecosystem around student success — tracking, accountability, and genuine care."
            light
          />
        </AnimatedSection>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.25rem" }}>
          {features.map((f, i) => (
            <AnimatedSection key={i} delay={i * 0.08}>
              <div
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(212,175,55,0.15)",
                  borderRadius: 16,
                  padding: "1.75rem",
                  backdropFilter: "blur(10px)",
                  transition: "all 0.3s",
                  display: "flex",
                  gap: "1.25rem",
                  alignItems: "flex-start",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(212,175,55,0.08)";
                  e.currentTarget.style.borderColor = "rgba(212,175,55,0.4)";
                  e.currentTarget.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                  e.currentTarget.style.borderColor = "rgba(212,175,55,0.15)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: `linear-gradient(135deg, rgba(212,175,55,0.2), rgba(245,196,0,0.1))`,
                    border: `1px solid rgba(212,175,55,0.3)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.3rem",
                    flexShrink: 0,
                  }}
                >
                  {f.icon}
                </div>
                <div>
                  <h3 style={{ color: C.white, fontWeight: 700, fontSize: "1rem", marginBottom: "0.4rem" }}>{f.title}</h3>
                  <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.85rem", lineHeight: 1.6 }}>{f.desc}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── COURSES ─────────────────────────────────────────────────────
function Courses() {
  const courses = [
    {
      range: "1st – 5th",
      label: "Foundation",
      color: `linear-gradient(135deg, #1e40af, #3b82f6)`,
      desc: "Building strong fundamentals in Maths, English, Hindi, and Environmental Studies with engaging, activity-based learning.",
      subjects: ["Mathematics", "English", "Hindi", "EVS", "Science"],
    },
    {
      range: "6th – 8th",
      label: "Middle School",
      color: `linear-gradient(135deg, #1e3a5f, #2563eb)`,
      desc: "Strengthening core concepts in all subjects with structured problem-solving and critical thinking skills.",
      subjects: ["Maths", "Science", "Social Studies", "English", "Hindi"],
    },
    {
      range: "9th & 10th",
      label: "Secondary",
      color: `linear-gradient(135deg, ${C.navyDark}, ${C.navy})`,
      desc: "Board-exam focused coaching with rigorous practice, model papers, and doubt-clearing sessions.",
      subjects: ["Mathematics", "Science", "SST", "English", "Hindi"],
      highlight: true,
    },
    {
      range: "11th & 12th",
      label: "Senior Secondary",
      color: `linear-gradient(135deg, #1a1040, #2d1b6e)`,
      desc: "Advanced preparation for board exams and competitive entrance tests with expert faculty guidance.",
      subjects: ["Physics", "Chemistry", "Biology", "Maths", "Commerce", "Arts"],
      highlight: true,
    },
  ];

  return (
    <section id="courses" style={{ background: C.lightBg, padding: "6rem 2rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <AnimatedSection>
          <SectionHeader
            eyebrow="Our Courses"
            title="Classes for Every Stage"
            subtitle="Comprehensive coaching from foundational years to board examinations, covering all boards and subjects."
          />
        </AnimatedSection>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.5rem" }}>
          {courses.map((c, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div
                style={{
                  borderRadius: 20,
                  overflow: "hidden",
                  boxShadow: c.highlight ? `0 8px 40px rgba(10,31,107,0.2)` : `0 4px 20px rgba(0,0,0,0.06)`,
                  transform: c.highlight ? "scale(1.02)" : "scale(1)",
                  transition: "transform 0.3s, box-shadow 0.3s",
                  border: c.highlight ? `2px solid rgba(212,175,55,0.5)` : "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px) scale(1.03)";
                  e.currentTarget.style.boxShadow = "0 20px 60px rgba(10,31,107,0.25)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = c.highlight ? "scale(1.02)" : "scale(1)";
                  e.currentTarget.style.boxShadow = c.highlight ? "0 8px 40px rgba(10,31,107,0.2)" : "0 4px 20px rgba(0,0,0,0.06)";
                }}
              >
                {/* Card top */}
                <div style={{ background: c.color, padding: "2rem 1.75rem 1.5rem" }}>
                  {c.highlight && (
                    <div style={{ display: "inline-block", background: `linear-gradient(135deg, ${C.gold}, ${C.accent})`, color: C.navyDark, fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.15em", padding: "0.25rem 0.75rem", borderRadius: "50px", marginBottom: "1rem" }}>
                      POPULAR
                    </div>
                  )}
                  <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.72rem", letterSpacing: "0.2em", fontWeight: 600, marginBottom: "0.4rem" }}>{c.label}</div>
                  <div style={{ color: C.gold, fontSize: "2.2rem", fontWeight: 800, lineHeight: 1 }}>Class {c.range}</div>
                </div>
                {/* Card body */}
                <div style={{ background: C.white, padding: "1.5rem 1.75rem 2rem" }}>
                  <p style={{ color: C.muted, fontSize: "0.875rem", lineHeight: 1.65, marginBottom: "1.25rem" }}>{c.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                    {c.subjects.map((s) => (
                      <span
                        key={s}
                        style={{
                          background: "rgba(10,31,107,0.06)",
                          color: C.navy,
                          fontSize: "0.72rem",
                          fontWeight: 600,
                          padding: "0.25rem 0.7rem",
                          borderRadius: "50px",
                          letterSpacing: "0.04em",
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <div style={{ marginTop: "1.5rem", color: "rgba(10,31,107,0.4)", fontSize: "0.72rem", letterSpacing: "0.12em", fontWeight: 600 }}>ALL BOARDS · ALL SUBJECTS</div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── DIGITAL FEATURES ─────────────────────────────────────────────
function DigitalFeatures() {
  const features = [
    { icon: "📋", title: "Attendance Management", desc: "Real-time attendance tracked daily. Instant notifications sent to parents for any absence." },
    { icon: "📊", title: "Test Marks Tracking", desc: "All test scores recorded digitally with trend analysis and subject-wise performance breakdown." },
    { icon: "📚", title: "Homework Tracking", desc: "Assignment completion monitored systematically. Regular follow-up ensures consistency." },
    { icon: "📱", title: "Shareable Progress Profile", desc: "A beautiful digital report card shareable with parents anytime, anywhere." },
    { icon: "📈", title: "Performance Analytics", desc: "Data-driven insights on student progress helping teachers personalize their approach." },
  ];

  return (
    <section id="features" style={{ background: C.cream, padding: "6rem 2rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <AnimatedSection>
          <SectionHeader
            eyebrow="Student Management System"
            title="Education Meets Technology"
            subtitle="Our digital infrastructure ensures complete transparency between students, parents, and teachers."
          />
        </AnimatedSection>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
          {features.map((f, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div
                style={{
                  background: C.white,
                  borderRadius: 18,
                  padding: "2rem",
                  border: `1px solid rgba(10,31,107,0.07)`,
                  transition: "all 0.3s",
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow = "0 20px 50px rgba(10,31,107,0.1)";
                  e.currentTarget.style.borderColor = "rgba(212,175,55,0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.borderColor = "rgba(10,31,107,0.07)";
                }}
              >
                {/* Corner accent */}
                <div style={{ position: "absolute", top: 0, right: 0, width: 80, height: 80, background: `linear-gradient(225deg, rgba(212,175,55,0.08) 0%, transparent 70%)`, borderRadius: "0 18px 0 0" }} />

                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 14,
                    background: `linear-gradient(135deg, ${C.navy}, ${C.navyMid})`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.5rem",
                    marginBottom: "1.25rem",
                  }}
                >
                  {f.icon}
                </div>
                <h3 style={{ color: C.navyDark, fontWeight: 700, fontSize: "1rem", marginBottom: "0.5rem" }}>{f.title}</h3>
                <p style={{ color: C.muted, fontSize: "0.875rem", lineHeight: 1.65 }}>{f.desc}</p>
                <div style={{ marginTop: "1.25rem", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e" }} />
                  <span style={{ color: "#22c55e", fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.08em" }}>ACTIVE SYSTEM</span>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ─────────────────────────────────────────────────
function Testimonials() {
  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Parent of Class 9 student",
      text: "The transparency here is unmatched. I get regular updates about my son's attendance, tests, and homework. His marks improved significantly within 3 months.",
      rating: 5,
    },
    {
      name: "Rahul Verma",
      role: "Class 10 student",
      text: "The teachers give personal attention to each student. I was weak in Maths but the structured approach here helped me score 92 in my boards.",
      rating: 5,
    },
    {
      name: "Sunita Patel",
      role: "Parent of Class 7 student",
      text: "The demo classes gave us a real sense of the quality before committing. The small batch size means my daughter is never lost in the crowd.",
      rating: 5,
    },
    {
      name: "Arjun Singh",
      role: "Class 12 student",
      text: "Excellent faculty for PCM. They cover both board exam patterns and competitive exam concepts simultaneously. Best coaching in Bhopal for science students.",
      rating: 5,
    },
  ];

  return (
    <section style={{ background: `linear-gradient(135deg, ${C.navyDark}, ${C.navy})`, padding: "6rem 2rem", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(rgba(212,175,55,0.04) 1px, transparent 1px)`, backgroundSize: "40px 40px" }} />
      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <AnimatedSection>
          <SectionHeader eyebrow="Testimonials" title="What Parents & Students Say" light />
        </AnimatedSection>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5rem" }}>
          {testimonials.map((t, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(212,175,55,0.15)",
                  borderRadius: 18,
                  padding: "2rem",
                  backdropFilter: "blur(12px)",
                  transition: "all 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                  e.currentTarget.style.transform = "translateY(-5px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                {/* Stars */}
                <div style={{ display: "flex", gap: "0.2rem", marginBottom: "1rem" }}>
                  {[...Array(t.rating)].map((_, si) => (
                    <span key={si} style={{ color: C.gold, fontSize: "0.9rem" }}>★</span>
                  ))}
                </div>
                {/* Quote mark */}
                <div style={{ color: C.gold, fontSize: "3rem", lineHeight: 0.8, marginBottom: "1rem", opacity: 0.4, fontFamily: "Georgia, serif" }}>"</div>
                <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.9rem", lineHeight: 1.7, marginBottom: "1.5rem", fontStyle: "italic" }}>{t.text}</p>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      background: `linear-gradient(135deg, ${C.gold}, ${C.accent})`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: C.navyDark,
                      fontWeight: 700,
                      fontSize: "0.9rem",
                      flexShrink: 0,
                    }}
                  >
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div style={{ color: C.white, fontWeight: 600, fontSize: "0.9rem" }}>{t.name}</div>
                    <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.75rem" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── ADMISSION PROCESS ────────────────────────────────────────────
function AdmissionProcess() {
  const steps = [
    {
      num: "01",
      title: "Reach Out on WhatsApp",
      desc: "Message us on WhatsApp with your child's name, class, and preferred subject. We'll respond promptly.",
      icon: "💬",
      action: "Message on WhatsApp",
      link: "https://wa.me/918815905238?text=Hi! I'd like to know more about Saraswati Academy.",
    },
    {
      num: "02",
      title: "Attend Free Demo Classes",
      desc: "Join 4 completely free demo sessions. Experience our teaching style, meet the faculty, and evaluate the fit.",
      icon: "🎓",
      action: null,
    },
    {
      num: "03",
      title: "Complete Admission",
      desc: "If you're happy with the experience, complete the simple enrollment process and join the Saraswati family.",
      icon: "✅",
      action: null,
    },
  ];

  return (
    <section style={{ background: C.lightBg, padding: "6rem 2rem" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <AnimatedSection>
          <SectionHeader
            eyebrow="Admission Process"
            title="3 Simple Steps to Get Started"
            subtitle="We've made joining Saraswati Academy as seamless as possible. Try before you commit."
          />
        </AnimatedSection>

        <div style={{ position: "relative" }}>
          {/* Timeline line */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 0,
              bottom: 0,
              width: 2,
              background: `linear-gradient(to bottom, ${C.gold}, rgba(212,175,55,0.1))`,
              transform: "translateX(-50%)",
            }}
            className="timeline-line"
          />

          {steps.map((s, i) => (
            <AnimatedSection key={i} delay={i * 0.15}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "2rem",
                  marginBottom: i < steps.length - 1 ? "3rem" : 0,
                  flexDirection: i % 2 === 0 ? "row" : "row-reverse",
                }}
                className="step-row"
              >
                {/* Card */}
                <div
                  style={{
                    flex: 1,
                    background: C.white,
                    borderRadius: 18,
                    padding: "2rem",
                    border: `1px solid rgba(10,31,107,0.08)`,
                    boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                    transition: "all 0.3s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = "0 12px 40px rgba(10,31,107,0.12)";
                    e.currentTarget.style.transform = "translateY(-4px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.05)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.75rem" }}>
                    <span style={{ fontSize: "1.75rem" }}>{s.icon}</span>
                    <div style={{ color: "rgba(10,31,107,0.2)", fontSize: "2rem", fontWeight: 900, lineHeight: 1 }}>{s.num}</div>
                  </div>
                  <h3 style={{ color: C.navyDark, fontWeight: 700, fontSize: "1.1rem", marginBottom: "0.5rem" }}>{s.title}</h3>
                  <p style={{ color: C.muted, fontSize: "0.875rem", lineHeight: 1.65, marginBottom: s.action ? "1.25rem" : 0 }}>{s.desc}</p>
                  {s.action && (
                    <button
                      onClick={() => window.open(s.link, "_blank")}
                      style={{
                        background: `linear-gradient(135deg, ${C.gold}, ${C.accent})`,
                        border: "none",
                        color: C.navyDark,
                        fontWeight: 700,
                        fontSize: "0.85rem",
                        padding: "0.6rem 1.4rem",
                        borderRadius: "50px",
                        cursor: "pointer",
                        letterSpacing: "0.04em",
                      }}
                    >
                      {s.action} →
                    </button>
                  )}
                </div>

                {/* Center dot */}
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: "50%",
                    background: `linear-gradient(135deg, ${C.gold}, ${C.accent})`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: C.navyDark,
                    fontWeight: 800,
                    fontSize: "1rem",
                    flexShrink: 0,
                    boxShadow: `0 4px 20px rgba(212,175,55,0.4)`,
                    zIndex: 1,
                  }}
                  className="step-dot"
                >
                  {i + 1}
                </div>

                {/* Spacer */}
                <div style={{ flex: 1 }} className="step-spacer" />
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT ─────────────────────────────────────────────────────
function Contact() {
  return (
    <section id="contact" style={{ background: `linear-gradient(135deg, ${C.navyDark}, ${C.navy})`, padding: "6rem 2rem" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <AnimatedSection>
          <SectionHeader eyebrow="Get in Touch" title="Start Your Journey Today" light />
        </AnimatedSection>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
          {/* Info */}
          <AnimatedSection delay={0.1}>
            <div>
              <RealLogoImage size={70} />
              <h3 style={{ color: C.white, fontWeight: 700, fontSize: "1.3rem", margin: "1.25rem 0 0.5rem" }}>Saraswati Academy</h3>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.875rem", marginBottom: "2rem" }}>
                Premium Coaching Classes for Classes 1st to 12th
              </p>

              {[
                { icon: "📍", label: "Address", val: "2nd Floor, Parashar Building, Bhopal" },
                { icon: "📞", label: "Primary", val: "8815905238", href: "tel:8815905238" },
                { icon: "📞", label: "Secondary", val: "8815905238", href: "tel:8815905238" },
                { icon: "📱", label: "WhatsApp", val: "8815905238", href: "https://wa.me/918815905238" },
              ].map((c, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(212,175,55,0.12)", border: "1px solid rgba(212,175,55,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem", flexShrink: 0 }}>
                    {c.icon}
                  </div>
                  <div>
                    <div style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase" }}>{c.label}</div>
                    {c.href ? (
                      <a href={c.href} style={{ color: C.white, fontWeight: 600, fontSize: "0.9rem", textDecoration: "none" }} onMouseEnter={(e) => e.target.style.color = C.gold} onMouseLeave={(e) => e.target.style.color = C.white}>{c.val}</a>
                    ) : (
                      <div style={{ color: C.white, fontWeight: 600, fontSize: "0.9rem" }}>{c.val}</div>
                    )}
                  </div>
                </div>
              ))}

              <div style={{ display: "flex", gap: "1rem", marginTop: "2rem", flexWrap: "wrap" }}>
                <button
                  onClick={() => window.open("https://wa.me/918815905238?text=Hi! I'd like to enquire about admissions.", "_blank")}
                  style={{
                    background: "#25d366",
                    border: "none",
                    color: "white",
                    fontWeight: 700,
                    fontSize: "0.875rem",
                    padding: "0.7rem 1.5rem",
                    borderRadius: "50px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    transition: "transform 0.2s",
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                  onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
                >
                  💬 WhatsApp Us
                </button>
                <button
                  onClick={() => window.open("tel:8815905238")}
                  style={{
                    background: "transparent",
                    border: "1.5px solid rgba(212,175,55,0.4)",
                    color: C.gold,
                    fontWeight: 600,
                    fontSize: "0.875rem",
                    padding: "0.7rem 1.5rem",
                    borderRadius: "50px",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(212,175,55,0.1)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
                >
                  📞 Call Now
                </button>
              </div>
            </div>
          </AnimatedSection>

          {/* Map placeholder */}
          <AnimatedSection delay={0.2}>
            <div
              style={{
                borderRadius: 18,
                overflow: "hidden",
                border: "1px solid rgba(212,175,55,0.2)",
                height: 380,
                background: "rgba(255,255,255,0.04)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "1rem",
                backdropFilter: "blur(10px)",
                cursor: "pointer",
                transition: "all 0.3s",
              }}
              onClick={() => window.open("https://www.google.com/maps/search/Parashar+Building+Bhopal", "_blank")}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(212,175,55,0.5)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(212,175,55,0.2)"; }}
            >
              <div style={{ fontSize: "3.5rem" }}>📍</div>
              <div style={{ color: C.white, fontWeight: 700, fontSize: "1rem" }}>2nd Floor, Parashar Building</div>
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem" }}>Bhopal, Madhya Pradesh</div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  background: `linear-gradient(135deg, ${C.gold}, ${C.accent})`,
                  color: C.navyDark,
                  fontWeight: 700,
                  fontSize: "0.8rem",
                  padding: "0.5rem 1.25rem",
                  borderRadius: "50px",
                  marginTop: "0.5rem",
                }}
              >
                Open in Maps →
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────
function Footer() {
  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  const links = [
    { label: "About", href: "#about" },
    { label: "Why Us", href: "#why" },
    { label: "Courses", href: "#courses" },
    { label: "Features", href: "#features" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer style={{ background: C.navyDark, borderTop: `1px solid rgba(212,175,55,0.1)`, padding: "3rem 2rem 2rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "2rem", marginBottom: "2.5rem" }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
              <RealLogoImage size={44} />
              <div>
                <div style={{ color: C.gold, fontWeight: 800, fontSize: "0.95rem", letterSpacing: "0.05em" }}>SARASWATI</div>
                <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.65rem", letterSpacing: "0.15em" }}>ACADEMY</div>
              </div>
            </div>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.8rem", lineHeight: 1.7 }}>
              Premium coaching for Classes 1st to 12th. Building futures with knowledge, discipline, and care.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <div style={{ color: C.gold, fontSize: "0.72rem", letterSpacing: "0.2em", fontWeight: 700, marginBottom: "1rem", textTransform: "uppercase" }}>Quick Links</div>
            {links.map((l) => (
              <button
                key={l.label}
                onClick={() => scrollTo(l.href)}
                style={{ display: "block", background: "none", border: "none", color: "rgba(255,255,255,0.5)", fontSize: "0.875rem", cursor: "pointer", marginBottom: "0.6rem", padding: 0, textAlign: "left", transition: "color 0.2s" }}
                onMouseEnter={(e) => e.target.style.color = C.gold}
                onMouseLeave={(e) => e.target.style.color = "rgba(255,255,255,0.5)"}
              >
                → {l.label}
              </button>
            ))}
          </div>

          {/* Contact */}
          <div>
            <div style={{ color: C.gold, fontSize: "0.72rem", letterSpacing: "0.2em", fontWeight: 700, marginBottom: "1rem", textTransform: "uppercase" }}>Contact</div>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.85rem", lineHeight: 1.7 }}>
              2nd Floor, Parashar Building<br />
              Bhopal, Madhya Pradesh<br /><br />
              <a href="tel:8815905238" style={{ color: C.gold, textDecoration: "none" }}>8815905238</a><br />
              <a href="tel:8815905238" style={{ color: C.gold, textDecoration: "none" }}>8815905238</a>
            </p>
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <div style={{ color: "rgba(255,255,255,0.25)", fontSize: "0.78rem" }}>
            © 2025 Saraswati Academy. All rights reserved.
          </div>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            {["Facebook", "Instagram", "YouTube"].map((s) => (
              <span key={s} style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.78rem", cursor: "pointer", transition: "color 0.2s" }}
                onMouseEnter={(e) => e.target.style.color = C.gold}
                onMouseLeave={(e) => e.target.style.color = "rgba(255,255,255,0.3)"}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── FLOATING WHATSAPP ────────────────────────────────────────────
function FloatingWhatsApp() {
  return (
    <button
      onClick={() => window.open("https://wa.me/918815905238?text=Hi! I want to know about Saraswati Academy admissions.", "_blank")}
      style={{
        position: "fixed",
        bottom: "2rem",
        right: "2rem",
        width: 60,
        height: 60,
        borderRadius: "50%",
        background: "#25d366",
        border: "none",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "1.75rem",
        boxShadow: "0 4px 20px rgba(37,211,102,0.4)",
        zIndex: 99,
        animation: "pulse 2.5s ease-in-out infinite",
        transition: "transform 0.2s",
      }}
      onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.1)"}
      onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
      title="Chat on WhatsApp"
    >
      💬
    </button>
  );
}

// ─── ROOT APP ─────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <style>{`
        ${fadeUp}
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; -webkit-font-smoothing: antialiased; }
        sup { font-size: 0.55em; vertical-align: super; }
        .desktop-nav { display: flex !important; }
        .hamburger { display: none !important; }
        .timeline-line { display: block; }
        .step-dot { display: flex; }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: block !important; }
          .timeline-line { display: none !important; }
          .step-row { flex-direction: column !important; }
          .step-dot { order: -1; }
          .step-spacer { display: none; }
        }
      `}</style>

      <Navbar />
      <Hero />
      <About />
      <WhyUs />
      <Courses />
      <DigitalFeatures />
      <Testimonials />
      <AdmissionProcess />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
