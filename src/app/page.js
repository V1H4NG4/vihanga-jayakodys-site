"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// ─── Scroll Reveal Hook ───────────────────────────────────────────────────────
function useScrollReveal(options = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.1, ...options }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0, direction = "up", className = "" }) {
  const [ref, visible] = useScrollReveal();
  const transforms = { up: "translateY(40px)", down: "translateY(-40px)", left: "translateX(-40px)", right: "translateX(40px)" };
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translate(0)" : transforms[direction],
      transition: `opacity 0.75s ease ${delay}ms, transform 0.75s ease ${delay}ms`,
    }}>{children}</div>
  );
}

function SectionLabel({ label }) {
  return (
    <p style={{ color: "#3b82f6", fontFamily: "'DM Sans',sans-serif", fontSize: 13, letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>{label}</p>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = ["Home", "About Me", "Developments", "Books", "Contact Me"];
  const sectionMap = { "Home": "home", "About Me": "about", "Developments": "developments", "Books": "books", "Contact Me": "contact" };
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? "rgba(5,15,35,0.96)" : "transparent",
      backdropFilter: scrolled ? "blur(14px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(59,130,246,0.12)" : "none",
      transition: "all 0.4s ease", padding: "0 5%",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 72, maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 26, fontWeight: 700, color: "#3b82f6", letterSpacing: 1 }}>VJ</div>
        <div style={{ display: "flex", gap: 36, alignItems: "center" }}>
          {links.map(l => (
            <button key={l} onClick={() => scrollTo(sectionMap[l])} style={{
              background: "none", border: "none", cursor: "pointer", color: "#94a3b8",
              fontSize: 15, fontFamily: "'DM Sans',sans-serif", fontWeight: 500, letterSpacing: 0.3, transition: "color 0.2s",
            }}
              onMouseEnter={e => e.target.style.color = "#3b82f6"}
              onMouseLeave={e => e.target.style.color = "#94a3b8"}
            >{l}</button>
          ))}
        </div>
        <a href="mailto:your@email.com?subject=Hire%20Me%20-%20Portfolio%20Inquiry&body=Hi%20Vihanga%2C%0A%0AI%27d%20like%20to%20discuss%20a%20project%20with%20you." style={{
          background: "linear-gradient(135deg,#1d4ed8,#3b82f6)", color: "#fff",
          borderRadius: 8, padding: "10px 26px", fontFamily: "'DM Sans',sans-serif",
          fontWeight: 600, fontSize: 14, cursor: "pointer", textDecoration: "none",
          boxShadow: "0 4px 20px rgba(59,130,246,0.35)", transition: "all 0.25s",
        }}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 28px rgba(59,130,246,0.5)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(59,130,246,0.35)"; }}
        >Hire Me</a>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=DM+Sans:wght@300;400;500;600;700&display=swap');
        *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
        html { scroll-behavior: smooth; }
        body { background:#050f23; overflow-x:hidden; }
        ::-webkit-scrollbar { width:5px; }
        ::-webkit-scrollbar-track { background:#030b1a; }
        ::-webkit-scrollbar-thumb { background:#1d4ed8; border-radius:3px; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        @keyframes pulse-ring { 0%{transform:scale(1);opacity:0.4} 100%{transform:scale(1.18);opacity:0} }
        @keyframes shimmer { 0%{transform:translateX(-100%)} 100%{transform:translateX(100%)} }
      `}</style>
    </nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  const [typed, setTyped] = useState("");
  const roles = ["Full-Stack Developer", "UI/UX Engineer", "Recognized Author"];
  const roleRef = useRef(0); const charRef = useRef(0); const deletingRef = useRef(false);
  useEffect(() => {
    const tick = () => {
      const current = roles[roleRef.current];
      if (!deletingRef.current) {
        charRef.current++;
        setTyped(current.slice(0, charRef.current));
        if (charRef.current === current.length) { deletingRef.current = true; setTimeout(tick, 2000); return; }
      } else {
        charRef.current--;
        setTyped(current.slice(0, charRef.current));
        if (charRef.current === 0) { deletingRef.current = false; roleRef.current = (roleRef.current + 1) % roles.length; }
      }
      setTimeout(tick, deletingRef.current ? 40 : 85);
    };
    const t = setTimeout(tick, 600);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="home" style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      padding: "100px 5% 60px", position: "relative", overflow: "hidden",
      background: "linear-gradient(135deg,#050f23 0%,#0a1628 55%,#0d1f3c 100%)",
    }}>
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
        <div style={{ position: "absolute", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle,rgba(29,78,216,0.15) 0%,transparent 70%)", top: "-5%", right: "10%", filter: "blur(50px)" }} />
        <div style={{ position: "absolute", width: 350, height: 350, borderRadius: "50%", background: "radial-gradient(circle,rgba(59,130,246,0.1) 0%,transparent 70%)", bottom: "10%", left: "2%", filter: "blur(35px)" }} />
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.035 }}>
          <defs><pattern id="dots" x="0" y="0" width="44" height="44" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="#3b82f6" /></pattern></defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", maxWidth: 1200, margin: "0 auto", gap: 48 }}>
        <div style={{ flex: 1 }}>
          <Reveal delay={0}>
            <p style={{ color: "#475569", fontFamily: "'DM Sans',sans-serif", fontSize: 15, marginBottom: 10, letterSpacing: 3, textTransform: "uppercase" }}>Hi, I am</p>
          </Reveal>
          <Reveal delay={100}>
            <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(34px,5vw,60px)", color: "#f1f5f9", fontWeight: 900, marginBottom: 10, lineHeight: 1.05, letterSpacing: -0.5 }}>
              Vihanga Jayakody
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <h2 style={{ fontFamily: "'DM Sans',sans-serif", fontSize: "clamp(20px,3vw,36px)", color: "#3b82f6", fontWeight: 700, marginBottom: 28, minHeight: 48 }}>
              {typed}<span style={{ borderRight: "3px solid #3b82f6", marginLeft: 2, animation: "blink 1s step-end infinite" }} />
            </h2>
          </Reveal>

          <Reveal delay={300}>
            <div style={{ display: "flex", gap: 12, marginBottom: 36 }}>
              {[
                { label: "LinkedIn", href: "#", abbr: "in" },
                { label: "GitHub", href: "https://github.com/V1H4NG4", abbr: "gh" },
                { label: "Behance", href: "#", abbr: "be" },
                { label: "Dribbble", href: "#", abbr: "dr" },
              ].map(s => (
                <a key={s.label} href={s.href} title={s.label} target="_blank" rel="noopener noreferrer" style={{
                  width: 44, height: 44, borderRadius: "50%", border: "1.5px solid rgba(59,130,246,0.3)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#64748b", textDecoration: "none", fontSize: 11, fontWeight: 700,
                  fontFamily: "'DM Sans',sans-serif", transition: "all 0.25s", background: "rgba(59,130,246,0.04)",
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "#3b82f6"; e.currentTarget.style.color = "#3b82f6"; e.currentTarget.style.background = "rgba(59,130,246,0.1)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(59,130,246,0.3)"; e.currentTarget.style.color = "#64748b"; e.currentTarget.style.background = "rgba(59,130,246,0.04)"; e.currentTarget.style.transform = "translateY(0)"; }}
                >{s.abbr}</a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a href="mailto:vipiyumal@gmail.com?subject=Hire%20Me%20-%20Portfolio%20Inquiry&body=Hi%20Vihanga%2C%0A%0AI%27d%20like%20to%20discuss%20a%20project%20with%20you." style={{
                background: "linear-gradient(135deg,#1d4ed8,#3b82f6)", color: "#fff", borderRadius: 10,
                padding: "13px 32px", fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 15,
                textDecoration: "none", boxShadow: "0 6px 24px rgba(59,130,246,0.4)", transition: "all 0.25s", display: "inline-block",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(59,130,246,0.55)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 6px 24px rgba(59,130,246,0.4)"; }}
              >Hire Me</a>
              <a href="https://drive.google.com/file/d/1zPP9PcRNnbuQYu3XUaAyMi09ubvnjZzw/view?usp=drive_link" target="_blank" rel="noopener noreferrer" style={{
                background: "transparent", color: "#cbd5e1", border: "1.5px solid rgba(59,130,246,0.35)",
                borderRadius: 10, padding: "13px 32px", fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: 15,
                textDecoration: "none", transition: "all 0.25s", display: "inline-block",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#3b82f6"; e.currentTarget.style.color = "#3b82f6"; e.currentTarget.style.background = "rgba(59,130,246,0.07)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(59,130,246,0.35)"; e.currentTarget.style.color = "#cbd5e1"; e.currentTarget.style.background = "transparent"; }}
              >View My CV</a>
            </div>
          </Reveal>

          <Reveal delay={520}>
            <div style={{
              display: "flex", marginTop: 52, width: "fit-content",
              background: "rgba(10,22,40,0.7)", borderRadius: 14, overflow: "hidden",
              border: "1px solid rgba(59,130,246,0.1)", backdropFilter: "blur(10px)",
            }}>
              {[{ num: "5+", label: "Years Experience" }, { num: "20+", label: "Projects Done" }, { num: "3", label: "Published Books" }].map((s, i) => (
                <div key={s.label} style={{ padding: "22px 34px", textAlign: "center", borderRight: i < 2 ? "1px solid rgba(59,130,246,0.1)" : "none" }}>
                  <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 30, fontWeight: 700, color: "#3b82f6" }}>{s.num}</div>
                  <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "#475569", marginTop: 4, letterSpacing: 0.3 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={250} direction="left">
          <div style={{ position: "relative", flexShrink: 0, animation: "float 6s ease-in-out infinite" }}>
            <div style={{ position: "absolute", inset: -24, borderRadius: "50%", background: "radial-gradient(circle,rgba(59,130,246,0.22) 0%,transparent 70%)", filter: "blur(24px)", zIndex: 0 }} />
            <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "1px solid rgba(59,130,246,0.25)", animation: "pulse-ring 2.5s ease-out infinite", zIndex: 0 }} />
            <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "1px solid rgba(59,130,246,0.15)", animation: "pulse-ring 2.5s ease-out 0.8s infinite", zIndex: 0 }} />
            <div style={{
              width: "clamp(280px,32vw,400px)", height: "clamp(280px,32vw,400px)",
              borderRadius: "50%", background: "rgba(29,78,216,0.1)", border: "2px solid rgba(59,130,246,0.2)",
              display: "flex", alignItems: "flex-end", justifyContent: "center",
              overflow: "hidden", position: "relative", zIndex: 1,
            }}>
              {/* ← place your photo at /public/images/profile.jpg and update src below */}
              <Image src="/images/my-image.png" alt="Vihanga Jayakody" width={400} height={480}
                style={{ objectFit: "cover", objectPosition: "top", width: "100%", height: "100%" }} priority />
            </div>
            <div style={{
              position: "absolute", bottom: 18, right: -14, zIndex: 2,
              background: "rgba(29,78,216,0.92)", backdropFilter: "blur(10px)",
              borderRadius: 12, padding: "10px 16px", border: "1px solid rgba(59,130,246,0.45)",
              boxShadow: "0 8px 28px rgba(29,78,216,0.45)",
            }}>
              <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "#fff", fontWeight: 700, letterSpacing: 0.3 }}>✦ Available for Work</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────
function About() {
  const skills = [
    { name: "Next.js", level: 92, icon: "⬡" },
    { name: "Java", level: 85, icon: "☕" },
    { name: "PHP", level: 80, icon: "🐘" },
    { name: "MySQL", level: 88, icon: "🗄" },
    { name: "Photoshop", level: 75, icon: "🎨" },
    { name: "Dimension", level: 70, icon: "◈" },
  ];
  return (
    <section id="about" style={{ padding: "110px 5%", background: "linear-gradient(180deg,#0a1628 0%,#050f23 100%)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <SectionLabel label="Who I Am" />
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(28px,4vw,50px)", color: "#f1f5f9", fontWeight: 700, marginBottom: 64 }}>
            About <span style={{ color: "#3b82f6" }}>Me</span>
          </h2>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}>
          <Reveal direction="right">
            <div style={{ position: "relative" }}>
              <div style={{
                width: "100%", aspectRatio: "4/5", borderRadius: 20,
                background: "rgba(10,22,40,0.9)", border: "1px solid rgba(59,130,246,0.18)",
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, overflow: "hidden",
              }}>
                <Image src="/images/about.png" fill style={{ objectFit: "cover" }} alt="About" />
              </div>
              <div style={{ position: "absolute", top: -16, left: -16, width: 72, height: 72, borderTop: "3px solid #3b82f6", borderLeft: "3px solid #3b82f6", borderRadius: 6 }} />
              <div style={{ position: "absolute", bottom: -16, right: -16, width: 72, height: 72, borderBottom: "3px solid #3b82f6", borderRight: "3px solid #3b82f6", borderRadius: 6 }} />
            </div>
          </Reveal>
          <div>
            <Reveal delay={80}>
              <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 16, lineHeight: 1.85, color: "#94a3b8", marginBottom: 36 }}>
                I'm a passionate full-stack developer and fiction author. I build performant, scalable web applications with modern stacks, while channelling creativity into my thriller novels. From clean APIs to polished UIs — and from cliffhangers to plot twists — I bring ideas to life.
              </p>
            </Reveal>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {skills.map((skill, i) => (
                <Reveal key={skill.name} delay={i * 70}>
                  <div style={{ background: "rgba(10,22,40,0.8)", borderRadius: 12, padding: "15px 18px", border: "1px solid rgba(59,130,246,0.1)", transition: "border-color 0.25s" }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(59,130,246,0.35)"}
                    onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(59,130,246,0.1)"}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 9 }}>
                      <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: "#cbd5e1", fontWeight: 600 }}>{skill.icon} {skill.name}</span>
                      <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "#3b82f6", fontWeight: 700 }}>{skill.level}%</span>
                    </div>
                    <div style={{ height: 4, background: "rgba(59,130,246,0.12)", borderRadius: 2, overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${skill.level}%`, borderRadius: 2, background: "linear-gradient(90deg,#1d4ed8,#60a5fa)" }} />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── GitHub Developments ──────────────────────────────────────────────────────
function Developments() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ← Replace with your actual GitHub username
  const GITHUB_USERNAME = "V1H4NG4";

  const langColor = {
    JavaScript: "#f7df1e", TypeScript: "#3178c6", Java: "#b07219",
    PHP: "#777bb4", Python: "#3572a5", CSS: "#563d7c", HTML: "#e44b23", default: "#3b82f6",
  };

  useEffect(() => {
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6&type=public`)
      .then(r => { if (!r.ok) throw new Error("fetch failed"); return r.json(); })
      .then(data => { setRepos(data); setLoading(false); })
      .catch(err => { setError(err.message); setLoading(false); });
  }, []);

  return (
    <section id="developments" style={{ padding: "110px 5%", background: "linear-gradient(180deg,#050f23 0%,#0a1628 100%)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <SectionLabel label="My Work" />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 64 }}>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(28px,4vw,50px)", color: "#f1f5f9", fontWeight: 700 }}>
              GitHub <span style={{ color: "#3b82f6" }}>Projects</span>
            </h2>
            <a href={`https://github.com/${GITHUB_USERNAME}`} target="_blank" rel="noopener noreferrer" style={{
              fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: "#3b82f6", textDecoration: "none",
              border: "1px solid rgba(59,130,246,0.35)", borderRadius: 8, padding: "8px 18px", transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(59,130,246,0.08)"; e.currentTarget.style.borderColor = "#3b82f6"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(59,130,246,0.35)"; }}
            >View All Repos →</a>
          </div>
        </Reveal>

        {loading && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 22 }}>
            {[...Array(6)].map((_, i) => (
              <div key={i} style={{ height: 190, background: "rgba(10,22,40,0.7)", borderRadius: 16, border: "1px solid rgba(59,130,246,0.08)", overflow: "hidden", position: "relative" }}>
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg,transparent,rgba(59,130,246,0.04),transparent)", animation: "shimmer 1.5s infinite" }} />
              </div>
            ))}
          </div>
        )}

        {error && (
          <div style={{ background: "rgba(239,68,68,0.07)", border: "1px solid rgba(239,68,68,0.18)", borderRadius: 16, padding: "48px", textAlign: "center" }}>
            <p style={{ fontFamily: "'DM Sans',sans-serif", color: "#f87171", fontSize: 15, marginBottom: 8 }}>Could not load GitHub repositories.</p>
            <p style={{ fontFamily: "'DM Sans',sans-serif", color: "#475569", fontSize: 13 }}>Update GITHUB_USERNAME to your actual handle in the code.</p>
          </div>
        )}

        {!loading && !error && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))", gap: 22 }}>
            {repos.map((repo, i) => (
              <Reveal key={repo.id} delay={i * 60}>
                <a href={repo.html_url} target="_blank" rel="noopener noreferrer" style={{
                  display: "flex", flexDirection: "column", textDecoration: "none",
                  background: "rgba(10,22,40,0.8)", borderRadius: 16,
                  border: "1px solid rgba(59,130,246,0.1)", padding: "26px 24px",
                  transition: "all 0.3s", height: "100%",
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(59,130,246,0.4)"; e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = "0 20px 48px rgba(29,78,216,0.18)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(59,130,246,0.1)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ fontSize: 18 }}>📂</span>
                      <h3 style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 16, color: "#e2e8f0", fontWeight: 700 }}>{repo.name}</h3>
                    </div>
                    <span style={{
                      background: repo.private ? "rgba(239,68,68,0.12)" : "rgba(34,197,94,0.1)",
                      color: repo.private ? "#f87171" : "#4ade80",
                      fontFamily: "'DM Sans',sans-serif", fontSize: 10, fontWeight: 700,
                      padding: "3px 10px", borderRadius: 20,
                      border: `1px solid ${repo.private ? "rgba(239,68,68,0.22)" : "rgba(34,197,94,0.2)"}`,
                    }}>{repo.private ? "Private" : "Public"}</span>
                  </div>
                  <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: "#64748b", lineHeight: 1.7, marginBottom: 20, flex: 1 }}>
                    {repo.description || "No description provided."}
                  </p>
                  <div style={{ display: "flex", gap: 18, alignItems: "center" }}>
                    {repo.language && (
                      <span style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "#94a3b8" }}>
                        <span style={{ width: 10, height: 10, borderRadius: "50%", background: langColor[repo.language] || langColor.default, display: "inline-block", flexShrink: 0 }} />
                        {repo.language}
                      </span>
                    )}
                    <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "#64748b" }}>⭐ {repo.stargazers_count}</span>
                    <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "#64748b" }}>🍴 {repo.forks_count}</span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// ─── Books ────────────────────────────────────────────────────────────────────
function Books() {
  const books = [
    {
      title: "Spartan Gold",
      year: "2023",
      genre: "Thriller · Adventure Fiction",
      description:
        "චණ්ඩ කුණාටුවක් නිසා මුහුදේ සිට ගොඩබිමට ගසාගෙන ආ, ලෝක යුද සමයට අයත් අබිරහස් සබ්මැරීනයක්! වගුරු බිමක් තුළදී එය, අහඹු ලෙස සොයාගන්නා තරුණ නිදන් සොයන්නන් දෙදෙනෙක්! වයින් බෝතලයක සඟවා ඇති ගුප්ත ලියැවිල්ලේ සඳහන් අබිරහස් පණිවුඩය කුමක්ද? රෙමී සහ සෑම් පසුපස හඹා එන බිලියනපතියාගේ අරමුණ කුමක්ද? ජීවිතයත් මරණයත් අතර අරගලයක නියැළෙන අතරම, පැටලුණු ගැටලු නිරාකරණය කරගනිමින්, සියවසකටත් වඩා ඉපැරණි අබිරහසක් නිරාවරණය කරගැනීමට ෆාර්ගෝ යුවළට හැකි වේද?",
      available: ["Paperback"],
      buyLink:
        "https://www.musesbooks.com/book/spartan-gold-fargo-adventure-1#book-image",
      coverSrc: "/images/books/spartan.jpg",
      comingSoon: false,
    },
    {
      title: "The Templar Legacy",
      year: "2024",
      genre: "Thriller · Historical Mystery",
      description:
        "දකුණු දිග ප්‍රංශයේ රෙන්-ලා-ෂාටෝ දේවස්ථානය සඟවාගෙන සිටියේ ආගමික ඉතිහාසයක ගැඹුරුතම රහසකි. ටෙම්ප්ලාර් නයිට්වරුන්ගේ සමුල ඝාතනයෙන් පසු, ඔවුන්ගේ රහස විනාශ කරන්නට උත්සාහ කරන බලවේග අතරට පිවිසෙන කෝට්න් මැලෝන්, අන්ධකාර ගමනකට පය තබයි. සත්‍යය හෙළි කිරීම—ඒ ඔහුගේ ජීවිතයේ අවසන් තීරණය විය හැකිද?",
      available: ["Paperback"],
      buyLink: "#",
      coverSrc: "/images/books/templar.jpg",
      comingSoon: true,
    },
    {
      title: "Lost Empire",
      year: "2025",
      genre: "Thriller · Archaeological Fiction",
      description:
        "A lost civilization resurfaces, and with it, a dangerous power the world isn't ready for.",
      available: ["Paperback"],
      buyLink: "#",
      coverSrc: "/images/books/empire.jpg",
      comingSoon: true,
    },
  ];

  return (
    <section
      id="books"
      style={{
        padding: "100px 5%",
        background: "#050f23",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <Reveal>
          <SectionLabel label="Fictional World" />
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(28px,4vw,50px)", color: "#f1f5f9", fontWeight: 700, marginBottom: "60px" }}>
            My <span style={{ color: "#3b82f6" }}>Books</span>
          </h2>
        </Reveal>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "40px",
          }}
        >
          {books.map((book, i) => (
            <Reveal key={book.title} delay={i * 120}>
              <div
                style={{
                  display: "flex",
                  gap: "30px",
                  alignItems: "flex-start",
                  borderBottom: "1px solid rgba(255,255,255,0.05)",
                  paddingBottom: "30px",
                }}
              >
                {/* 📕 Book Cover */}
                <div
                  style={{
                    background: "#fff",
                    padding: "10px",
                    boxShadow: "0 4px 16px rgba(0,0,0,0.4)",
                    flexShrink: 0,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: "185px",
                      height: "270px",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    <Image
                      src={book.coverSrc}
                      alt={book.title}
                      fill
                      style={{
                        objectFit: "cover",
                        transition: "transform 0.45s ease",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.transform = "scale(1.07)")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.transform = "scale(1)")
                      }
                    />

                    {book.comingSoon && (
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          background: "rgba(0,0,0,0.6)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#fff",
                          fontSize: "14px",
                          fontWeight: "600",
                          letterSpacing: "1px",
                          pointerEvents: "none",
                        }}
                      >
                        COMING SOON
                      </div>
                    )}
                  </div>
                </div>

                {/* 📄 Details */}
                <div style={{ flex: 1 }}>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#3b82f6",
                      marginBottom: "6px",
                      fontWeight: "600",
                    }}
                  >
                    {book.year} · {book.genre}
                  </p>

                  <h3
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "26px",
                      color: "#f1f5f9",
                      marginBottom: "12px",
                    }}
                  >
                    {book.title}
                  </h3>

                  <p
                    style={{
                      fontSize: "15px",
                      color: "#94a3b8",
                      lineHeight: "1.7",
                      marginBottom: "20px",
                      maxWidth: "600px",
                    }}
                  >
                    {book.description}
                  </p>

                  {/* Button */}
                  {!book.comingSoon ? (
                    <a
                      href={book.buyLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-block",
                        padding: "10px 20px",
                        background: "#3b82f6",
                        color: "#fff",
                        fontSize: "14px",
                        fontWeight: "600",
                        textDecoration: "none",
                        borderRadius: "6px",
                        transition: "opacity 0.2s",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.opacity = "0.8")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.opacity = "1")
                      }
                    >
                      Buy Book
                    </a>
                  ) : (
                    <span
                      style={{
                        fontSize: "14px",
                        color: "#475569",
                        fontWeight: "600",
                      }}
                    >
                      Coming Soon
                    </span>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────
function Contact() {
  return (
    <section id="contact" style={{ padding: "110px 5%", background: "linear-gradient(180deg,#050f23 0%,#0a1628 100%)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <SectionLabel label="Get In Touch" />
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(28px,4vw,50px)", color: "#f1f5f9", fontWeight: 700, marginBottom: 64 }}>
            Contact <span style={{ color: "#3b82f6" }}>Me</span>
          </h2>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }}>
          <div>
            <Reveal delay={80}>
              <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 16, color: "#94a3b8", lineHeight: 1.85, marginBottom: 44 }}>
                Have a project in mind, a development enquiry, or want to reach out about my books? I'm always open to new opportunities and conversations.
              </p>
            </Reveal>
            {[
              { icon: "✉", label: "Email", value: "vipiyumal@gmail.com", href: "mailto:vipiyumal@gmail.com" },
              { icon: "🔗", label: "LinkedIn", value: "Vihanga Jayakody", href: "https://www.linkedin.com/in/vihanga-jayakody-07b1b324b/" },
              { icon: "💻", label: "GitHub", value: "github.com/V1H4NG4", href: "https://github.com/V1H4NG4" },
            ].map((c, i) => (
              <Reveal key={c.label} delay={i * 80 + 140}>
                <a href={c.href} style={{
                  display: "flex", alignItems: "center", gap: 16, padding: "16px 20px",
                  background: "rgba(10,22,40,0.8)", borderRadius: 12, marginBottom: 12,
                  border: "1px solid rgba(59,130,246,0.1)", textDecoration: "none", transition: "all 0.25s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(59,130,246,0.4)"; e.currentTarget.style.transform = "translateX(6px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(59,130,246,0.1)"; e.currentTarget.style.transform = "translateX(0)"; }}
                >
                  <span style={{ fontSize: 22 }}>{c.icon}</span>
                  <div>
                    <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: "#334155", marginBottom: 2, letterSpacing: 1, textTransform: "uppercase" }}>{c.label}</div>
                    <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: "#cbd5e1", fontWeight: 600 }}>{c.value}</div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal delay={180} direction="left">
            <div style={{ background: "rgba(10,22,40,0.8)", borderRadius: 20, padding: "38px", border: "1px solid rgba(59,130,246,0.12)" }}>
              <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 24, color: "#f1f5f9", fontWeight: 700, marginBottom: 26 }}>Send a Message</h3>
              {["Your Name", "Your Email", "Subject"].map(ph => (
                <input key={ph} placeholder={ph} style={{
                  width: "100%", padding: "13px 16px", background: "rgba(5,12,25,0.9)",
                  border: "1px solid rgba(59,130,246,0.15)", borderRadius: 10, color: "#cbd5e1",
                  fontFamily: "'DM Sans',sans-serif", fontSize: 14, marginBottom: 14, outline: "none", transition: "border-color 0.2s",
                }}
                  onFocus={e => e.target.style.borderColor = "#3b82f6"}
                  onBlur={e => e.target.style.borderColor = "rgba(59,130,246,0.15)"}
                />
              ))}
              <textarea placeholder="Your Message" rows={4} style={{
                width: "100%", padding: "13px 16px", background: "rgba(5,12,25,0.9)",
                border: "1px solid rgba(59,130,246,0.15)", borderRadius: 10, color: "#cbd5e1",
                fontFamily: "'DM Sans',sans-serif", fontSize: 14, marginBottom: 22, outline: "none",
                resize: "vertical", transition: "border-color 0.2s",
              }}
                onFocus={e => e.target.style.borderColor = "#3b82f6"}
                onBlur={e => e.target.style.borderColor = "rgba(59,130,246,0.15)"}
              />
              <a href="mailto:your@email.com?subject=Hello&body=Hi%20Vihanga%2C%0A%0AI%20wanted%20to%20reach%20out..." style={{
                display: "block", textAlign: "center",
                background: "linear-gradient(135deg,#1d4ed8,#3b82f6)", color: "#fff",
                borderRadius: 10, padding: "14px", fontFamily: "'DM Sans',sans-serif",
                fontWeight: 700, fontSize: 15, textDecoration: "none",
                boxShadow: "0 6px 24px rgba(29,78,216,0.35)", transition: "all 0.25s",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 10px 32px rgba(29,78,216,0.5)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 6px 24px rgba(29,78,216,0.35)"; }}
              >Send via Email →</a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{
      padding: "30px 5%", background: "#020810",
      borderTop: "1px solid rgba(59,130,246,0.07)",
      display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12,
    }}>
      <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: "#1e3a5f" }}>
        © {new Date().getFullYear()} Vihanga Jayakody. All rights reserved.
      </p>
      <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: "#1e3a5f" }}>
        Built with <span style={{ color: "#3b82f6" }}>Next.js</span>
      </p>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Page() {
  return (
    <main style={{ background: "#050f23", minHeight: "100vh" }}>
      <Navbar />
      <Hero />
      <About />
      <Developments />
      <Books />
      <Contact />
      <Footer />
    </main>
  );
}