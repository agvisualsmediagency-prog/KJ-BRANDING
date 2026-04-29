import { useState, useEffect, useRef } from "react";

const SECTIONS = [
  "Cover",
  "Brand Essence",
  "Logo System",
  "Color Palette",
  "Typography",
  "Photography",
  "Social Media",
  "Voice & Tone",
  "Applications",
];

// Color definitions
const colors = {
  obsidian: "#1A1A1A",
  charcoal: "#2C2C2C",
  warmStone: "#C4B5A0",
  sandstone: "#D4C5B0",
  ivory: "#F5F0EA",
  cream: "#FAF7F3",
  gold: "#B8956A",
  deepGold: "#9A7B55",
  forest: "#3A4A3A",
  sage: "#7A8A72",
  white: "#FFFFFF",
  warmGray: "#8A8178",
  lightWarm: "#E8E0D6",
};

export default function BrandGuideline() {
  const [activeSection, setActiveSection] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [hoveredColor, setHoveredColor] = useState(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);

  const scrollToSection = (index) => {
    setActiveSection(index);
    const el = document.getElementById(`section-${index}`);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      style={{
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        background: colors.cream,
        color: colors.obsidian,
        minHeight: "100vh",
        position: "relative",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Outfit:wght@200;300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap');
        
        * { box-sizing: border-box; margin: 0; padding: 0; }
        
        .nav-pill { 
          transition: all 0.4s cubic-bezier(0.25, 0.1, 0.25, 1); 
          cursor: pointer;
        }
        .nav-pill:hover { 
          color: ${colors.gold} !important; 
        }
        
        .section-enter {
          opacity: 0;
          transform: translateY(40px);
          animation: slideUp 0.8s cubic-bezier(0.25, 0.1, 0.25, 1) forwards;
        }
        
        @keyframes slideUp {
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        
        @keyframes lineGrow {
          from { width: 0; }
          to { width: 60px; }
        }
        
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        
        .color-swatch {
          transition: all 0.3s ease;
          cursor: pointer;
        }
        .color-swatch:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 40px rgba(0,0,0,0.15);
        }
        
        .type-sample {
          transition: all 0.3s ease;
        }
        .type-sample:hover {
          transform: translateX(8px);
        }
        
        .app-card {
          transition: all 0.4s cubic-bezier(0.25, 0.1, 0.25, 1);
        }
        .app-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 60px rgba(0,0,0,0.08);
        }
        
        .gold-line {
          animation: lineGrow 1s cubic-bezier(0.25, 0.1, 0.25, 1) forwards;
          animation-delay: 0.5s;
          width: 0;
        }
        
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: ${colors.cream}; }
        ::-webkit-scrollbar-thumb { background: ${colors.warmStone}; border-radius: 2px; }
      `}</style>

      {/* Fixed Nav */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: `${colors.cream}ee`,
          backdropFilter: "blur(20px)",
          borderBottom: `1px solid ${colors.lightWarm}`,
          padding: "14px 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 600,
            fontSize: 16,
            letterSpacing: "0.15em",
            color: colors.obsidian,
          }}
        >
          KJ LUXURY HOMES
        </div>
        <div style={{ display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap", justifyContent: "flex-end" }}>
          {SECTIONS.map((s, i) => (
            <span
              key={i}
              className="nav-pill"
              onClick={() => scrollToSection(i)}
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: 11,
                fontWeight: activeSection === i ? 500 : 300,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: activeSection === i ? colors.gold : colors.warmGray,
                borderBottom: activeSection === i ? `1px solid ${colors.gold}` : "1px solid transparent",
                paddingBottom: 2,
              }}
            >
              {s}
            </span>
          ))}
        </div>
      </nav>

      {/* ═══════════ COVER ═══════════ */}
      <section
        id="section-0"
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          background: `linear-gradient(165deg, ${colors.obsidian} 0%, ${colors.charcoal} 40%, #3A352E 100%)`,
          position: "relative",
          overflow: "hidden",
          padding: "80px 32px",
        }}
      >
        {/* Texture overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.03,
            background: `repeating-linear-gradient(45deg, transparent, transparent 2px, ${colors.white} 2px, ${colors.white} 3px)`,
          }}
        />
        {/* Gold accent line */}
        <div
          style={{
            width: 1,
            height: loaded ? 80 : 0,
            background: `linear-gradient(to bottom, transparent, ${colors.gold})`,
            marginBottom: 40,
            transition: "height 1.2s cubic-bezier(0.25, 0.1, 0.25, 1)",
            transitionDelay: "0.3s",
          }}
        />
        <div
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(30px)",
            transition: "all 1s cubic-bezier(0.25, 0.1, 0.25, 1)",
            transitionDelay: "0.6s",
          }}
        >
          <div
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: 11,
              letterSpacing: "0.35em",
              color: colors.gold,
              fontWeight: 300,
              marginBottom: 32,
              textTransform: "uppercase",
            }}
          >
            Brand Identity Guidelines — 2026
          </div>
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(48px, 8vw, 96px)",
              fontWeight: 400,
              color: colors.white,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              marginBottom: 24,
            }}
          >
            KJ Luxury
            <br />
            <span style={{ fontStyle: "italic", color: colors.gold }}>Homes</span>
          </h1>
          <div
            style={{
              width: 60,
              height: 1,
              background: colors.gold,
              margin: "0 auto 32px",
            }}
          />
          <p
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: 14,
              fontWeight: 300,
              color: colors.warmStone,
              letterSpacing: "0.08em",
              maxWidth: 420,
              lineHeight: 1.8,
            }}
          >
            Atlanta's Premier Custom Home Builder
            <br />
            Where Craftsmanship Meets Elevated Living
          </p>
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 40,
            fontFamily: "'Outfit', sans-serif",
            fontSize: 10,
            letterSpacing: "0.3em",
            color: colors.warmGray,
            fontWeight: 300,
            opacity: loaded ? 0.5 : 0,
            transition: "opacity 1s ease 1.5s",
          }}
        >
          SCROLL TO EXPLORE
        </div>
      </section>

      {/* ═══════════ BRAND ESSENCE ═══════════ */}
      <section id="section-1" style={{ padding: "120px 32px", maxWidth: 900, margin: "0 auto" }}>
        <SectionLabel>01 — Brand Essence</SectionLabel>
        <h2 style={{ ...h2Style, marginBottom: 48 }}>
          We don't just build homes.
          <br />
          <span style={{ fontStyle: "italic", color: colors.gold }}>We craft legacies.</span>
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, marginBottom: 64 }}>
          <EssenceCard title="Mission">
            To be the trusted name in custom-built luxury homes in Atlanta — delivering exceptional craftsmanship, personalized service, and enduring quality that transforms families' visions into architectural realities.
          </EssenceCard>
          <EssenceCard title="Vision">
            To elevate the standard of luxury residential construction in the Southeast, creating homes that are as investment-worthy as they are beautiful — spaces where design, nature, and life converge seamlessly.
          </EssenceCard>
        </div>

        <div
          style={{
            background: colors.obsidian,
            padding: "56px 48px",
            borderRadius: 2,
            marginBottom: 64,
          }}
        >
          <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, letterSpacing: "0.3em", color: colors.gold, marginBottom: 20, textTransform: "uppercase", fontWeight: 400 }}>
            Brand Positioning
          </div>
          <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 400, color: colors.white, lineHeight: 1.6, fontStyle: "italic" }}>
            "KJ Luxury Homes exists at the intersection of Four Seasons–caliber hospitality and architectural mastery — where every home is a private retreat designed to move you."
          </p>
        </div>

        <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, letterSpacing: "0.3em", color: colors.warmGray, marginBottom: 24, textTransform: "uppercase", fontWeight: 400 }}>
          Brand Pillars
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
          {[
            { num: "I", title: "Craftsmanship", desc: "Obsessive attention to material, finish, and detail." },
            { num: "II", title: "Trust", desc: "20+ years of delivered promises and transparent process." },
            { num: "III", title: "Personalization", desc: "Every home is a one-of-one, built around your life." },
            { num: "IV", title: "Elevated Living", desc: "Design that doesn't just look beautiful — it feels right." },
          ].map((p, i) => (
            <div key={i} style={{ borderTop: `1px solid ${colors.lightWarm}`, paddingTop: 20 }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: colors.gold, marginBottom: 8, fontStyle: "italic" }}>{p.num}</div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 13, fontWeight: 500, letterSpacing: "0.05em", marginBottom: 8, color: colors.obsidian }}>{p.title}</div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 12, fontWeight: 300, color: colors.warmGray, lineHeight: 1.6 }}>{p.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════ LOGO SYSTEM ═══════════ */}
      <section id="section-2" style={{ padding: "120px 32px", background: colors.ivory }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <SectionLabel>02 — Logo System</SectionLabel>
          <h2 style={{ ...h2Style, marginBottom: 56 }}>
            A mark of <span style={{ fontStyle: "italic", color: colors.gold }}>distinction.</span>
          </h2>

          {/* Primary Logo */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, marginBottom: 56 }}>
            <div style={{ background: colors.white, padding: 48, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 2, border: `1px solid ${colors.lightWarm}` }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 42, fontWeight: 600, letterSpacing: "0.08em", color: colors.obsidian, lineHeight: 1 }}>
                  KJ
                </div>
                <div style={{ width: 40, height: 1, background: colors.gold, margin: "10px auto" }} />
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 9, letterSpacing: "0.4em", fontWeight: 400, color: colors.warmGray, textTransform: "uppercase" }}>
                  Luxury Homes
                </div>
              </div>
            </div>
            <div style={{ background: colors.obsidian, padding: 48, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 2 }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 42, fontWeight: 600, letterSpacing: "0.08em", color: colors.cream, lineHeight: 1 }}>
                  KJ
                </div>
                <div style={{ width: 40, height: 1, background: colors.gold, margin: "10px auto" }} />
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 9, letterSpacing: "0.4em", fontWeight: 400, color: colors.warmStone, textTransform: "uppercase" }}>
                  Luxury Homes
                </div>
              </div>
            </div>
          </div>

          {/* Logo Variations */}
          <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, letterSpacing: "0.3em", color: colors.warmGray, marginBottom: 24, textTransform: "uppercase", fontWeight: 400 }}>
            Logo Variations
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, marginBottom: 56 }}>
            {/* Horizontal */}
            <div style={{ background: colors.white, padding: "32px 24px", borderRadius: 2, border: `1px solid ${colors.lightWarm}`, textAlign: "center" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16 }}>
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 600, letterSpacing: "0.08em" }}>KJ</span>
                <span style={{ width: 1, height: 24, background: colors.gold, display: "inline-block" }} />
                <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 9, letterSpacing: "0.35em", fontWeight: 400, color: colors.warmGray, textTransform: "uppercase" }}>Luxury Homes</span>
              </div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 9, color: colors.warmGray, marginTop: 16, letterSpacing: "0.1em" }}>Horizontal</div>
            </div>
            {/* Icon Only */}
            <div style={{ background: colors.white, padding: "32px 24px", borderRadius: 2, border: `1px solid ${colors.lightWarm}`, textAlign: "center" }}>
              <div style={{ width: 56, height: 56, background: colors.obsidian, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto", borderRadius: 1 }}>
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 600, color: colors.gold, letterSpacing: "0.08em" }}>KJ</span>
              </div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 9, color: colors.warmGray, marginTop: 16, letterSpacing: "0.1em" }}>Icon Mark</div>
            </div>
            {/* Monogram */}
            <div style={{ background: colors.white, padding: "32px 24px", borderRadius: 2, border: `1px solid ${colors.lightWarm}`, textAlign: "center" }}>
              <div style={{ width: 56, height: 56, border: `1px solid ${colors.gold}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto" }}>
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 500, color: colors.obsidian, letterSpacing: "0.1em" }}>KJ</span>
              </div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 9, color: colors.warmGray, marginTop: 16, letterSpacing: "0.1em" }}>Watermark</div>
            </div>
          </div>

          {/* Clear Space */}
          <div style={{ background: colors.white, padding: 40, borderRadius: 2, border: `1px solid ${colors.lightWarm}` }}>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, letterSpacing: "0.3em", color: colors.warmGray, marginBottom: 24, textTransform: "uppercase", fontWeight: 400 }}>
              Clear Space & Minimum Size
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
              <div>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 13, fontWeight: 300, color: colors.charcoal, lineHeight: 1.8 }}>
                  Maintain clear space equal to the height of the "K" character on all sides. This ensures the logo maintains its presence and authority in any context. Never crowd the logo with other elements.
                </p>
              </div>
              <div>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 13, fontWeight: 300, color: colors.charcoal, lineHeight: 1.8 }}>
                  <strong style={{ fontWeight: 500 }}>Minimum sizes:</strong> Print — 0.75" width. Digital — 60px width. The icon mark may be used at 32px minimum for favicons and app icons.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ COLOR PALETTE ═══════════ */}
      <section id="section-3" style={{ padding: "120px 32px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <SectionLabel>03 — Color Palette</SectionLabel>
          <h2 style={{ ...h2Style, marginBottom: 56 }}>
            Rooted in earth.
            <br />
            <span style={{ fontStyle: "italic", color: colors.gold }}>Accented in gold.</span>
          </h2>

          {/* Primary Colors */}
          <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, letterSpacing: "0.3em", color: colors.warmGray, marginBottom: 20, textTransform: "uppercase", fontWeight: 400 }}>
            Primary Palette
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, marginBottom: 48 }}>
            {[
              { name: "Obsidian", hex: "#1A1A1A", desc: "Primary backgrounds, text, authority", light: false },
              { name: "Warm Stone", hex: "#C4B5A0", desc: "Accents, borders, secondary elements", light: false },
              { name: "Heritage Gold", hex: "#B8956A", desc: "Primary accent, CTAs, brand signature", light: false },
            ].map((c, i) => (
              <div
                key={i}
                className="color-swatch"
                onMouseEnter={() => setHoveredColor(i)}
                onMouseLeave={() => setHoveredColor(null)}
              >
                <div style={{ background: c.hex, height: 140, borderRadius: "2px 2px 0 0", position: "relative", overflow: "hidden" }}>
                  {hoveredColor === i && (
                    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.3)", animation: "fadeIn 0.3s ease" }}>
                      <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 14, color: colors.white, fontWeight: 400, letterSpacing: "0.1em" }}>{c.hex}</span>
                    </div>
                  )}
                </div>
                <div style={{ background: colors.white, padding: "16px 20px", borderRadius: "0 0 2px 2px", border: `1px solid ${colors.lightWarm}`, borderTop: "none" }}>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 13, fontWeight: 500, marginBottom: 4, letterSpacing: "0.02em" }}>{c.name}</div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 11, fontWeight: 300, color: colors.warmGray }}>{c.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Secondary Colors */}
          <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, letterSpacing: "0.3em", color: colors.warmGray, marginBottom: 20, textTransform: "uppercase", fontWeight: 400 }}>
            Secondary Palette
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16, marginBottom: 48 }}>
            {[
              { name: "Ivory", hex: "#F5F0EA" },
              { name: "Cream", hex: "#FAF7F3" },
              { name: "Sandstone", hex: "#D4C5B0" },
              { name: "Forest", hex: "#3A4A3A" },
              { name: "Sage", hex: "#7A8A72" },
            ].map((c, i) => (
              <div key={i} className="color-swatch">
                <div style={{ background: c.hex, height: 80, borderRadius: "2px 2px 0 0", border: c.hex === "#FAF7F3" || c.hex === "#F5F0EA" ? `1px solid ${colors.lightWarm}` : "none" }} />
                <div style={{ padding: "12px 0" }}>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 11, fontWeight: 500, letterSpacing: "0.02em" }}>{c.name}</div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, fontWeight: 300, color: colors.warmGray }}>{c.hex}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Color Usage */}
          <div style={{ background: colors.white, padding: 40, borderRadius: 2, border: `1px solid ${colors.lightWarm}` }}>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, letterSpacing: "0.3em", color: colors.warmGray, marginBottom: 20, textTransform: "uppercase", fontWeight: 400 }}>
              Usage Ratios
            </div>
            <div style={{ display: "flex", height: 40, borderRadius: 2, overflow: "hidden", marginBottom: 20 }}>
              <div style={{ width: "40%", background: colors.obsidian }} />
              <div style={{ width: "25%", background: colors.cream }} />
              <div style={{ width: "15%", background: colors.warmStone }} />
              <div style={{ width: "12%", background: colors.gold }} />
              <div style={{ width: "8%", background: colors.forest }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              {["Obsidian 40%", "Cream 25%", "Warm Stone 15%", "Heritage Gold 12%", "Forest 8%"].map((l, i) => (
                <span key={i} style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, fontWeight: 300, color: colors.warmGray }}>{l}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ TYPOGRAPHY ═══════════ */}
      <section id="section-4" style={{ padding: "120px 32px", background: colors.obsidian }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <SectionLabel light>04 — Typography</SectionLabel>
          <h2 style={{ ...h2Style, color: colors.white, marginBottom: 56 }}>
            The weight of <span style={{ fontStyle: "italic", color: colors.gold }}>every word.</span>
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, marginBottom: 64 }}>
            {/* Display */}
            <div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, letterSpacing: "0.3em", color: colors.gold, marginBottom: 24, textTransform: "uppercase", fontWeight: 400 }}>
                Display — Playfair Display
              </div>
              <div className="type-sample" style={{ fontFamily: "'Playfair Display', serif", fontSize: 56, fontWeight: 400, color: colors.white, lineHeight: 1.1, marginBottom: 16 }}>
                Aa
              </div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 400, color: colors.warmStone, lineHeight: 1.6, marginBottom: 20, fontStyle: "italic" }}>
                The Art of Living
              </div>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 12, fontWeight: 300, color: colors.warmGray, lineHeight: 1.7 }}>
                Used for hero headlines, section titles, and editorial moments. Always in Regular or Italic — never Bold for display sizes. Pairs authority with warmth.
              </p>
            </div>
            {/* Body */}
            <div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, letterSpacing: "0.3em", color: colors.gold, marginBottom: 24, textTransform: "uppercase", fontWeight: 400 }}>
                Body — Outfit
              </div>
              <div className="type-sample" style={{ fontFamily: "'Outfit', sans-serif", fontSize: 56, fontWeight: 200, color: colors.white, lineHeight: 1.1, marginBottom: 16 }}>
                Aa
              </div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 16, fontWeight: 300, color: colors.warmStone, lineHeight: 1.6, marginBottom: 20 }}>
                Building homes that move you.
              </div>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 12, fontWeight: 300, color: colors.warmGray, lineHeight: 1.7 }}>
                Used for body copy, navigation, labels, and UI elements. Light (300) for body, Medium (500) for emphasis. The geometric cleanness balances Playfair's serifs.
              </p>
            </div>
          </div>

          {/* Type Scale */}
          <div style={{ borderTop: `1px solid ${colors.charcoal}`, paddingTop: 40 }}>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, letterSpacing: "0.3em", color: colors.gold, marginBottom: 32, textTransform: "uppercase", fontWeight: 400 }}>
              Type Scale
            </div>
            {[
              { label: "Hero", size: "64–96px", font: "Playfair Display", weight: "Regular", sample: "We Build Homes" },
              { label: "H1", size: "40–48px", font: "Playfair Display", weight: "Regular", sample: "Atlanta Luxury" },
              { label: "H2", size: "28–32px", font: "Playfair Display", weight: "Regular / Italic", sample: "Craftsmanship Defined" },
              { label: "Subhead", size: "16–20px", font: "Outfit", weight: "Light 300", sample: "Quality details in every home" },
              { label: "Body", size: "14–16px", font: "Outfit", weight: "Light 300", sample: "Our goal in building your home is to keep the stress out." },
              { label: "Caption", size: "10–12px", font: "Outfit", weight: "Regular 400", sample: "MAYFIELD ESTATES — ALPHARETTA, GA" },
            ].map((t, i) => (
              <div key={i} className="type-sample" style={{ display: "grid", gridTemplateColumns: "80px 100px 1fr", gap: 16, alignItems: "baseline", paddingBottom: 20, marginBottom: 20, borderBottom: `1px solid ${colors.charcoal}` }}>
                <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, fontWeight: 400, color: colors.gold, letterSpacing: "0.1em" }}>{t.label}</span>
                <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, fontWeight: 300, color: colors.warmGray }}>{t.size}</span>
                <span style={{ fontFamily: t.font === "Playfair Display" ? "'Playfair Display', serif" : "'Outfit', sans-serif", fontSize: Math.min(parseInt(t.size), 32), fontWeight: t.weight.includes("Light") ? 300 : 400, color: colors.white, fontStyle: t.weight.includes("Italic") ? "italic" : "normal" }}>
                  {t.sample}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ PHOTOGRAPHY ═══════════ */}
      <section id="section-5" style={{ padding: "120px 32px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <SectionLabel>05 — Photography Direction</SectionLabel>
          <h2 style={{ ...h2Style, marginBottom: 56 }}>
            Shoot it like a <span style={{ fontStyle: "italic", color: colors.gold }}>lifestyle magazine.</span>
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, marginBottom: 56 }}>
            <div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, letterSpacing: "0.3em", color: colors.gold, marginBottom: 16, textTransform: "uppercase", fontWeight: 400 }}>
                The Feel
              </div>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 14, fontWeight: 300, color: colors.charcoal, lineHeight: 1.8, marginBottom: 24 }}>
                Every image should feel like an editorial spread in Architectural Digest crossed with a Four Seasons campaign. Warm natural light, golden hour preferred. Human presence is subtle — a hand on a railing, a silhouette by a pool, never staged or posed.
              </p>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 14, fontWeight: 300, color: colors.charcoal, lineHeight: 1.8 }}>
                Show the lifestyle, not just the house. A coffee on a marble counter at sunrise. Linen curtains moving in the breeze. The view from a master balcony at dusk.
              </p>
            </div>
            <div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, letterSpacing: "0.3em", color: colors.gold, marginBottom: 16, textTransform: "uppercase", fontWeight: 400 }}>
                Technical Direction
              </div>
              {[
                "Natural light, golden hour emphasis — never flash-lit",
                "Warm white balance (5500–6500K)",
                "Shallow depth of field for detail shots",
                "Wide-angle hero shots (24mm) for interiors",
                "85mm–135mm for lifestyle and detail moments",
                "Desaturated warmth — never over-processed HDR",
                "Subtle film grain texture for Instagram-native feel",
                "Color grade: warm shadows, lifted blacks, muted greens",
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 12 }}>
                  <div style={{ width: 4, height: 4, borderRadius: "50%", background: colors.gold, marginTop: 7, flexShrink: 0 }} />
                  <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 13, fontWeight: 300, color: colors.charcoal, lineHeight: 1.6 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Photo Categories */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {[
              { title: "Hero Shots", desc: "Full exterior or signature interior. Wide, cinematic, aspirational. Used for hero banners, carousel leads, and print ads.", bg: colors.obsidian },
              { title: "Lifestyle Moments", desc: "Human-scale scenes that imply living. Kitchen prep, pool-side reading, evening on the patio. Instagram carousel gold.", bg: colors.forest },
              { title: "Craft Details", desc: "Close-up textures — stone, wood grain, hardware, millwork. These build credibility and stop the scroll on social.", bg: "#3A352E" },
            ].map((cat, i) => (
              <div key={i} style={{ background: cat.bg, padding: 32, borderRadius: 2 }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: colors.white, marginBottom: 16 }}>{cat.title}</div>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 12, fontWeight: 300, color: colors.warmStone, lineHeight: 1.7 }}>{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ SOCIAL MEDIA ═══════════ */}
      <section id="section-6" style={{ padding: "120px 32px", background: colors.ivory }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <SectionLabel>06 — Social Media Strategy</SectionLabel>
          <h2 style={{ ...h2Style, marginBottom: 56 }}>
            Built to stop the scroll.
            <br />
            <span style={{ fontStyle: "italic", color: colors.gold }}>Designed to go viral.</span>
          </h2>

          {/* Content Pillars */}
          <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, letterSpacing: "0.3em", color: colors.warmGray, marginBottom: 24, textTransform: "uppercase", fontWeight: 400 }}>
            Content Pillars for Instagram
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 56 }}>
            {[
              { title: "Before → After Reveals", pct: "30%", desc: "The highest-performing content type in luxury real estate. Drone flyover transitions, room-by-room walkthroughs, construction timelapse reels. Use trending audio + editorial text overlays.", viral: true },
              { title: "Lifestyle Moments", pct: "25%", desc: "Cinematic vignettes of life inside KJ homes — coffee being poured in a sunlit kitchen, kids running through the yard, the view from the master at golden hour. Aspirational and shareable.", viral: true },
              { title: "Design Deep-Dives", pct: "20%", desc: "Material selections, floor plan walkthroughs, architectural detail carousels (like the inspiration boards you shared). Educational + aesthetic = save-worthy content.", viral: false },
              { title: "Behind the Build", pct: "15%", desc: "Kamran on-site, the crew at work, selection process with clients. Humanizes the brand and builds trust. Works as Reels and Stories.", viral: false },
              { title: "Sold / Just Listed", pct: "10%", desc: "Clean editorial announcements with bold typography overlays (like the Encino 'SOLD' reference). Creates FOMO and social proof.", viral: false },
            ].map((p, i) => (
              <div key={i} className="app-card" style={{ background: colors.white, padding: 28, borderRadius: 2, border: `1px solid ${colors.lightWarm}`, position: "relative" }}>
                {p.viral && (
                  <span style={{ position: "absolute", top: 12, right: 12, fontFamily: "'Outfit', sans-serif", fontSize: 9, fontWeight: 500, color: colors.gold, letterSpacing: "0.15em", textTransform: "uppercase", background: `${colors.gold}15`, padding: "4px 10px", borderRadius: 1 }}>
                    HIGH VIRAL POTENTIAL
                  </span>
                )}
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, marginBottom: 4 }}>{p.title}</div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 11, fontWeight: 500, color: colors.gold, marginBottom: 12 }}>{p.pct} of content mix</div>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 12, fontWeight: 300, color: colors.warmGray, lineHeight: 1.7 }}>{p.desc}</p>
              </div>
            ))}
          </div>

          {/* Post Template Styles */}
          <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, letterSpacing: "0.3em", color: colors.warmGray, marginBottom: 24, textTransform: "uppercase", fontWeight: 400 }}>
            Post Template System
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, marginBottom: 56 }}>
            {/* Template 1 - SOLD */}
            <div style={{ background: colors.obsidian, aspectRatio: "1/1", borderRadius: 2, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 32, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(26,26,26,0.3) 0%, rgba(26,26,26,0.9) 100%)" }} />
              <div style={{ position: "relative", textAlign: "center" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 48, fontWeight: 700, color: colors.white, letterSpacing: "0.05em", lineHeight: 1 }}>SOLD</div>
                <div style={{ width: 40, height: 1, background: colors.gold, margin: "12px auto" }} />
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 9, color: colors.warmStone, letterSpacing: "0.2em" }}>238 BROOK DR — ALPHARETTA</div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 9, color: colors.gold, letterSpacing: "0.15em", marginTop: 8 }}>$1,850,000</div>
              </div>
            </div>
            {/* Template 2 - Quote */}
            <div style={{ background: colors.cream, aspectRatio: "1/1", borderRadius: 2, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 32, border: `1px solid ${colors.lightWarm}` }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 64, color: colors.gold, lineHeight: 1 }}>"</div>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontStyle: "italic", color: colors.obsidian, textAlign: "center", lineHeight: 1.6, marginBottom: 16 }}>
                We build homes
                <br />that move you.
              </p>
              <div style={{ width: 30, height: 1, background: colors.gold, marginBottom: 12 }} />
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 9, letterSpacing: "0.25em", color: colors.warmGray }}>KJ LUXURY HOMES</div>
            </div>
            {/* Template 3 - Stat */}
            <div style={{ background: `linear-gradient(135deg, ${colors.forest} 0%, #2A3A2A 100%)`, aspectRatio: "1/1", borderRadius: 2, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 32 }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 52, fontWeight: 400, color: colors.gold, lineHeight: 1 }}>20+</div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, letterSpacing: "0.25em", color: colors.warmStone, marginTop: 12, textTransform: "uppercase" }}>Years of Excellence</div>
              <div style={{ width: 30, height: 1, background: colors.gold, margin: "16px 0" }} />
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 9, letterSpacing: "0.2em", color: colors.sage }}>ATLANTA, GEORGIA</div>
            </div>
          </div>

          {/* Hashtag Strategy */}
          <div style={{ background: colors.white, padding: 32, borderRadius: 2, border: `1px solid ${colors.lightWarm}` }}>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, letterSpacing: "0.3em", color: colors.warmGray, marginBottom: 16, textTransform: "uppercase", fontWeight: 400 }}>
              Hashtag Strategy
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {["#KJLuxuryHomes", "#AtlantaLuxury", "#CustomHomeBuild", "#LuxuryRealEstate", "#DreamHome", "#ArchitectureLovers", "#InteriorDesign", "#AtlantaHomes", "#LuxuryLiving", "#HomeTour", "#MillionDollarListing", "#NewConstruction", "#HomeDesign", "#LuxuryBuilder"].map((tag, i) => (
                <span key={i} style={{ fontFamily: "'Outfit', sans-serif", fontSize: 11, fontWeight: 300, color: colors.charcoal, background: `${colors.warmStone}25`, padding: "6px 14px", borderRadius: 1 }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ VOICE & TONE ═══════════ */}
      <section id="section-7" style={{ padding: "120px 32px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <SectionLabel>07 — Voice & Tone</SectionLabel>
          <h2 style={{ ...h2Style, marginBottom: 56 }}>
            Speak with <span style={{ fontStyle: "italic", color: colors.gold }}>quiet confidence.</span>
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, marginBottom: 56 }}>
            <div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, letterSpacing: "0.3em", color: colors.gold, marginBottom: 16, textTransform: "uppercase", fontWeight: 400 }}>
                Brand Voice Attributes
              </div>
              {[
                { trait: "Confident, never arrogant", desc: "Let the work speak. No superlatives without proof." },
                { trait: "Warm, never casual", desc: "Personal and approachable, but always polished." },
                { trait: "Precise, never cold", desc: "Every word is intentional. Descriptions are specific and sensory." },
                { trait: "Aspirational, never exclusionary", desc: "Luxury that invites rather than intimidates." },
              ].map((v, i) => (
                <div key={i} style={{ borderLeft: `2px solid ${colors.gold}`, paddingLeft: 20, marginBottom: 24 }}>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 14, fontWeight: 500, marginBottom: 4 }}>{v.trait}</div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 12, fontWeight: 300, color: colors.warmGray, lineHeight: 1.6 }}>{v.desc}</div>
                </div>
              ))}
            </div>
            <div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, letterSpacing: "0.3em", color: colors.gold, marginBottom: 16, textTransform: "uppercase", fontWeight: 400 }}>
                Copy Examples
              </div>
              <div style={{ background: colors.ivory, padding: 24, borderRadius: 2, marginBottom: 16 }}>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 9, color: colors.sage, letterSpacing: "0.2em", marginBottom: 8 }}>✓ DO</div>
                <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontStyle: "italic", lineHeight: 1.6, color: colors.obsidian }}>
                  "Every home begins with a conversation — about how you live, what you love, and the legacy you want to leave."
                </p>
              </div>
              <div style={{ background: "#FFF5F5", padding: 24, borderRadius: 2 }}>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 9, color: "#B85C5C", letterSpacing: "0.2em", marginBottom: 8 }}>✗ DON'T</div>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 14, fontWeight: 300, lineHeight: 1.6, color: colors.warmGray }}>
                  "We're the #1 best luxury home builder!! Buy now before they're gone! Limited time offer!"
                </p>
              </div>
            </div>
          </div>

          {/* Tagline System */}
          <div style={{ background: colors.obsidian, padding: 48, borderRadius: 2 }}>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, letterSpacing: "0.3em", color: colors.gold, marginBottom: 24, textTransform: "uppercase", fontWeight: 400 }}>
              Approved Taglines
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
              {[
                "We Build Homes That Move You.",
                "The Art of Living, Built In.",
                "Where Craftsmanship Meets Home.",
                "Your Legacy. Our Craft.",
                "Designed for How You Live.",
                "Atlanta's Finest, Delivered.",
              ].map((tag, i) => (
                <div key={i} style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: colors.white, fontStyle: "italic", paddingBottom: 16, borderBottom: `1px solid ${colors.charcoal}` }}>
                  {tag}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ APPLICATIONS ═══════════ */}
      <section id="section-8" style={{ padding: "120px 32px", background: colors.ivory }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <SectionLabel>08 — Brand Applications</SectionLabel>
          <h2 style={{ ...h2Style, marginBottom: 56 }}>
            Every touchpoint is a <span style={{ fontStyle: "italic", color: colors.gold }}>statement.</span>
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 40 }}>
            {/* Business Card */}
            <div className="app-card" style={{ background: colors.obsidian, padding: 40, borderRadius: 2, aspectRatio: "16/10" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", height: "100%" }}>
                <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
                  <div>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 600, color: colors.white, letterSpacing: "0.08em" }}>KJ</div>
                    <div style={{ width: 24, height: 1, background: colors.gold, marginTop: 6 }} />
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 12, fontWeight: 400, color: colors.white, marginBottom: 4 }}>Kamran Jalali</div>
                    <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 9, fontWeight: 300, color: colors.warmStone, letterSpacing: "0.1em" }}>FOUNDER & BUILDER</div>
                  </div>
                </div>
                <div style={{ textAlign: "right", display: "flex", flexDirection: "column", justifyContent: "flex-end", height: "100%" }}>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 9, fontWeight: 300, color: colors.warmGray, lineHeight: 2 }}>
                    678.858.0255<br />
                    kamran@kjluxuryhomes.com<br />
                    kjluxuryhomes.com
                  </div>
                </div>
              </div>
            </div>

            {/* Yard Sign */}
            <div className="app-card" style={{ background: colors.white, padding: 40, borderRadius: 2, border: `1px solid ${colors.lightWarm}`, display: "flex", alignItems: "center", justifyContent: "center", aspectRatio: "16/10" }}>
              <div style={{ textAlign: "center", border: `2px solid ${colors.obsidian}`, padding: "24px 40px" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 600, color: colors.obsidian, letterSpacing: "0.08em" }}>KJ</div>
                <div style={{ width: 30, height: 1, background: colors.gold, margin: "8px auto" }} />
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 8, letterSpacing: "0.35em", color: colors.warmGray, textTransform: "uppercase" }}>Luxury Homes</div>
                <div style={{ marginTop: 16, fontFamily: "'Playfair Display', serif", fontSize: 14, color: colors.gold, fontStyle: "italic" }}>Now Selling</div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 9, color: colors.warmGray, marginTop: 4 }}>kjluxuryhomes.com</div>
              </div>
            </div>
          </div>

          {/* Website Header Mock */}
          <div className="app-card" style={{ background: colors.obsidian, borderRadius: 2, overflow: "hidden", marginBottom: 24 }}>
            {/* Browser dots */}
            <div style={{ display: "flex", gap: 6, padding: "12px 16px", background: "#111" }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#FF5F57" }} />
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#FEBC2E" }} />
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#28C840" }} />
            </div>
            <div style={{ padding: "32px 48px" }}>
              {/* Nav */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 48 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 600, color: colors.white, letterSpacing: "0.08em" }}>KJ</span>
                  <span style={{ width: 1, height: 16, background: colors.gold, display: "inline-block" }} />
                  <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 8, letterSpacing: "0.3em", color: colors.warmStone, textTransform: "uppercase" }}>Luxury Homes</span>
                </div>
                <div style={{ display: "flex", gap: 24 }}>
                  {["Homes", "Communities", "Gallery", "About", "Contact"].map((n, i) => (
                    <span key={i} style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, fontWeight: 300, color: colors.warmStone, letterSpacing: "0.1em" }}>{n}</span>
                  ))}
                </div>
              </div>
              {/* Hero */}
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 9, letterSpacing: "0.4em", color: colors.gold, marginBottom: 20 }}>ATLANTA'S PREMIER BUILDER</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, fontWeight: 400, color: colors.white, lineHeight: 1.2, marginBottom: 24 }}>
                  Homes That <span style={{ fontStyle: "italic", color: colors.gold }}>Move</span> You
                </div>
                <div style={{ display: "inline-block", border: `1px solid ${colors.gold}`, padding: "10px 32px", fontFamily: "'Outfit', sans-serif", fontSize: 10, letterSpacing: "0.2em", color: colors.gold }}>
                  EXPLORE HOMES
                </div>
              </div>
            </div>
          </div>

          {/* Email Signature */}
          <div className="app-card" style={{ background: colors.white, padding: 32, borderRadius: 2, border: `1px solid ${colors.lightWarm}` }}>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, letterSpacing: "0.3em", color: colors.warmGray, marginBottom: 20, textTransform: "uppercase", fontWeight: 400 }}>
              Email Signature
            </div>
            <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
              <div style={{ width: 2, height: 60, background: colors.gold }} />
              <div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 14, fontWeight: 500, color: colors.obsidian }}>Kamran Jalali</div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 11, fontWeight: 300, color: colors.warmGray, marginBottom: 8 }}>Founder & Builder</div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 11, fontWeight: 300, color: colors.warmGray }}>
                  678.858.0255 &nbsp;|&nbsp; kamran@kjluxuryhomes.com &nbsp;|&nbsp; kjluxuryhomes.com
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ FOOTER ═══════════ */}
      <footer style={{ background: colors.obsidian, padding: "80px 32px", textAlign: "center" }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 400, color: colors.white, marginBottom: 16 }}>
          KJ <span style={{ fontStyle: "italic", color: colors.gold }}>Luxury Homes</span>
        </div>
        <div style={{ width: 40, height: 1, background: colors.gold, margin: "0 auto 20px" }} />
        <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 11, fontWeight: 300, color: colors.warmGray, letterSpacing: "0.1em", lineHeight: 1.8 }}>
          Brand Guidelines — Confidential
          <br />
          Prepared by AV Visuals for KJ Luxury Homes — 2026
        </p>
      </footer>
    </div>
  );
}

// ─── Components ───

function SectionLabel({ children, light }) {
  return (
    <div
      style={{
        fontFamily: "'Outfit', sans-serif",
        fontSize: 10,
        letterSpacing: "0.35em",
        color: light ? colors.gold : colors.warmGray,
        marginBottom: 16,
        textTransform: "uppercase",
        fontWeight: 400,
      }}
    >
      {children}
    </div>
  );
}

function EssenceCard({ title, children }) {
  return (
    <div>
      <div
        style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: 10,
          letterSpacing: "0.3em",
          color: colors.gold,
          marginBottom: 16,
          textTransform: "uppercase",
          fontWeight: 400,
        }}
      >
        {title}
      </div>
      <p
        style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: 14,
          fontWeight: 300,
          color: colors.charcoal,
          lineHeight: 1.8,
        }}
      >
        {children}
      </p>
    </div>
  );
}

const h2Style = {
  fontFamily: "'Playfair Display', serif",
  fontSize: "clamp(28px, 4vw, 40px)",
  fontWeight: 400,
  lineHeight: 1.2,
  color: colors.obsidian,
};
