import Head from "next/head";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    window.switchTab = (evt, name) => {
      document.querySelectorAll(".audience-tab").forEach((tab) => tab.classList.remove("active"));
      document.querySelectorAll(".audience-panel").forEach((panel) => panel.classList.remove("active"));
      if (evt && evt.currentTarget) {
        evt.currentTarget.classList.add("active");
      }
      const panel = document.getElementById("panel-" + name);
      if (panel) {
        panel.classList.add("active");
      }
    };

    const nav = document.querySelector("nav");
    const handleScroll = () => {
      if (!nav) return;
      nav.style.background =
        window.scrollY > 60 ? "rgba(27,32,36,0.95)" : "rgba(15,107,102,0.08)";
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      delete window.switchTab;
    };
  }, []);

  return (
    <>
      <Head>
        <title>Haven — Block the risk. Open the world.</title>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <style jsx global>{`

  :root {
    --teal:       #0F6B66;
    --teal-dark:  #0a4d49;
    --teal-light: #1a8f89;
    --coral:      #FF6B61;
    --yellow:     #FFC857;
    --gray-light: #F5F7FA;
    --charcoal:   #2B2F33;
    --white:      #ffffff;
    --text-muted: #6b7280;
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  html { scroll-behavior: smooth; }

  body {
    font-family: 'Plus Jakarta Sans', sans-serif;
    background: var(--charcoal);
    color: var(--white);
    overflow-x: hidden;
  }

  /* ── NAV ── */
  nav {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1.25rem 4rem;
    background: rgba(15, 107, 102, 0.08);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid rgba(255,255,255,0.06);
    transition: background 0.3s;
  }

  .nav-logo {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    text-decoration: none;
  }

  .nav-logo-icon {
    width: 36px;
    height: 36px;
  }

  .nav-logo-text {
    font-family: 'DM Serif Display', serif;
    font-size: 1.4rem;
    color: var(--white);
    letter-spacing: -0.02em;
  }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 2rem;
    list-style: none;
  }

  .nav-links a {
    color: rgba(255,255,255,0.7);
    text-decoration: none;
    font-size: 0.875rem;
    font-weight: 500;
    transition: color 0.2s;
  }
  .nav-links a:hover { color: var(--white); }

  .nav-cta {
    background: var(--coral);
    color: var(--white) !important;
    padding: 0.5rem 1.25rem;
    border-radius: 100px;
    font-weight: 600 !important;
    transition: background 0.2s, transform 0.2s !important;
  }
  .nav-cta:hover { background: #ff4f44 !important; transform: translateY(-1px); }

  /* ── HERO ── */
  .hero {
    min-height: 100vh;
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    padding: 8rem 4rem 4rem;
    position: relative;
    background: linear-gradient(135deg, #0a3d3a 0%, #0F6B66 40%, #1a2830 100%);
    overflow: hidden;
  }

  .hero::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 60% 80% at 70% 50%, rgba(15,107,102,0.5) 0%, transparent 70%),
      radial-gradient(ellipse 40% 50% at 20% 80%, rgba(255,107,97,0.15) 0%, transparent 60%);
    pointer-events: none;
  }

  /* Subtle grid lines */
  .hero::after {
    content: '';
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
    background-size: 48px 48px;
    pointer-events: none;
  }

  .hero-content {
    position: relative;
    z-index: 2;
    max-width: 580px;
  }

  .hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    background: rgba(255,200,87,0.15);
    border: 1px solid rgba(255,200,87,0.3);
    color: var(--yellow);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    padding: 0.35rem 0.9rem;
    border-radius: 100px;
    margin-bottom: 1.5rem;
    animation: fadeUp 0.6s ease both;
  }

  .hero-badge::before {
    content: '●';
    font-size: 0.5rem;
    animation: pulse 2s ease infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.3; }
  }

  .hero h1 {
    font-family: 'DM Serif Display', serif;
    font-size: clamp(2.8rem, 5vw, 4.2rem);
    line-height: 1.08;
    letter-spacing: -0.03em;
    margin-bottom: 1.25rem;
    animation: fadeUp 0.6s 0.1s ease both;
  }

  .hero h1 em {
    font-style: italic;
    color: var(--yellow);
  }

  .hero-sub {
    font-size: 1.1rem;
    color: rgba(255,255,255,0.65);
    line-height: 1.6;
    max-width: 460px;
    margin-bottom: 2.5rem;
    animation: fadeUp 0.6s 0.2s ease both;
  }

  .hero-actions {
    display: flex;
    align-items: center;
    gap: 1rem;
    animation: fadeUp 0.6s 0.3s ease both;
  }

  .btn-primary {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: var(--coral);
    color: var(--white);
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-weight: 600;
    font-size: 0.95rem;
    padding: 0.85rem 1.75rem;
    border-radius: 100px;
    text-decoration: none;
    border: none;
    cursor: pointer;
    transition: background 0.2s, transform 0.2s, box-shadow 0.2s;
    box-shadow: 0 4px 20px rgba(255,107,97,0.35);
  }
  .btn-primary:hover {
    background: #ff4f44;
    transform: translateY(-2px);
    box-shadow: 0 8px 28px rgba(255,107,97,0.45);
  }

  .btn-ghost {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    color: rgba(255,255,255,0.75);
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-weight: 500;
    font-size: 0.95rem;
    text-decoration: none;
    padding: 0.85rem 0;
    transition: color 0.2s;
  }
  .btn-ghost:hover { color: var(--white); }
  .btn-ghost svg { transition: transform 0.2s; }
  .btn-ghost:hover svg { transform: translateX(3px); }

  .hero-trust {
    margin-top: 3rem;
    display: flex;
    align-items: center;
    gap: 1.5rem;
    font-size: 0.8rem;
    color: rgba(255,255,255,0.45);
    animation: fadeUp 0.6s 0.4s ease both;
  }

  .trust-item {
    display: flex;
    align-items: center;
    gap: 0.4rem;
  }

  .trust-item svg { color: var(--yellow); }

  /* Hero visual — the shield / dashboard mockup */
  .hero-visual {
    position: relative;
    z-index: 2;
    display: flex;
    justify-content: center;
    align-items: center;
    animation: fadeUp 0.8s 0.2s ease both;
  }

  .shield-card {
    background: rgba(255,255,255,0.05);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 24px;
    padding: 2rem;
    width: 360px;
    position: relative;
    box-shadow: 0 32px 64px rgba(0,0,0,0.4);
  }

  .shield-card::before {
    content: '';
    position: absolute;
    top: -1px; left: 30px; right: 30px; height: 2px;
    background: linear-gradient(90deg, transparent, var(--teal-light), transparent);
    border-radius: 2px;
  }

  .card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1.5rem;
  }

  .card-header-left {
    display: flex;
    align-items: center;
    gap: 0.6rem;
  }

  .status-dot {
    width: 10px; height: 10px;
    border-radius: 50%;
    background: #22c55e;
    box-shadow: 0 0 8px rgba(34,197,94,0.6);
    animation: pulse 2s ease infinite;
  }

  .card-label {
    font-size: 0.8rem;
    font-weight: 600;
    color: rgba(255,255,255,0.5);
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .shield-big {
    display: flex;
    justify-content: center;
    margin-bottom: 1.5rem;
  }

  .shield-ring {
    position: relative;
    width: 120px;
    height: 120px;
  }

  .shield-ring svg {
    width: 100%;
    height: 100%;
    filter: drop-shadow(0 0 20px rgba(15,107,102,0.5));
    animation: shieldSpin 20s linear infinite;
  }

  @keyframes shieldSpin {
    from { filter: drop-shadow(0 0 20px rgba(15,107,102,0.5)); }
    50% { filter: drop-shadow(0 0 30px rgba(15,107,102,0.8)); }
    to { filter: drop-shadow(0 0 20px rgba(15,107,102,0.5)); }
  }

  .shield-center {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'DM Serif Display', serif;
    font-size: 1.1rem;
    color: var(--yellow);
  }

  .stats-row {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 0.75rem;
    margin-bottom: 1.25rem;
  }

  .stat-box {
    background: rgba(255,255,255,0.05);
    border-radius: 12px;
    padding: 0.75rem;
    text-align: center;
  }

  .stat-num {
    font-family: 'DM Serif Display', serif;
    font-size: 1.3rem;
    color: var(--white);
  }

  .stat-lbl {
    font-size: 0.65rem;
    color: rgba(255,255,255,0.4);
    margin-top: 0.15rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .request-items {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
  }

  .req-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    background: rgba(255,255,255,0.04);
    border-radius: 10px;
    padding: 0.6rem 0.75rem;
    font-size: 0.78rem;
  }

  .req-icon {
    width: 28px; height: 28px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.8rem;
    flex-shrink: 0;
  }
  .req-icon.blocked { background: rgba(255,107,97,0.2); }
  .req-icon.approved { background: rgba(34,197,94,0.2); }
  .req-icon.pending { background: rgba(255,200,87,0.2); }

  .req-body { flex: 1; }
  .req-name { color: rgba(255,255,255,0.85); font-weight: 500; }
  .req-desc { color: rgba(255,255,255,0.4); font-size: 0.7rem; margin-top: 0.1rem; }

  .req-badge {
    font-size: 0.65rem;
    font-weight: 600;
    padding: 0.2rem 0.5rem;
    border-radius: 100px;
    white-space: nowrap;
  }
  .req-badge.blocked { background: rgba(255,107,97,0.2); color: #FF6B61; }
  .req-badge.approved { background: rgba(34,197,94,0.15); color: #22c55e; }
  .req-badge.pending { background: rgba(255,200,87,0.15); color: #FFC857; }

  /* floating cards */
  .float-card {
    position: absolute;
    background: rgba(255,255,255,0.08);
    backdrop-filter: blur(16px);
    border: 1px solid rgba(255,255,255,0.12);
    border-radius: 14px;
    padding: 0.75rem 1rem;
    font-size: 0.78rem;
    white-space: nowrap;
    box-shadow: 0 8px 32px rgba(0,0,0,0.3);
  }

  .float-card.tl {
    top: -20px; left: -60px;
    animation: floatA 4s ease-in-out infinite;
  }
  .float-card.br {
    bottom: 0px; right: -60px;
    animation: floatB 4s 2s ease-in-out infinite;
  }

  @keyframes floatA {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-8px); }
  }
  @keyframes floatB {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(8px); }
  }

  .float-label { color: rgba(255,255,255,0.5); font-size: 0.65rem; text-transform: uppercase; letter-spacing: 0.06em; }
  .float-val { font-weight: 700; font-size: 1rem; margin-top: 0.1rem; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── LOGOS / TRUST BAR ── */
  .trust-bar {
    background: rgba(255,255,255,0.02);
    border-top: 1px solid rgba(255,255,255,0.06);
    border-bottom: 1px solid rgba(255,255,255,0.06);
    padding: 1.5rem 4rem;
    display: flex;
    align-items: center;
    gap: 3rem;
  }

  .trust-bar-label {
    font-size: 0.75rem;
    color: rgba(255,255,255,0.3);
    text-transform: uppercase;
    letter-spacing: 0.1em;
    white-space: nowrap;
  }

  .trust-logos {
    display: flex;
    align-items: center;
    gap: 3rem;
    flex: 1;
    overflow: hidden;
  }

  .trust-logo {
    font-size: 0.9rem;
    font-weight: 600;
    color: rgba(255,255,255,0.2);
    white-space: nowrap;
    letter-spacing: 0.02em;
  }

  /* ── SECTION BASE ── */
  section {
    padding: 6rem 4rem;
  }

  .section-label {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--teal-light);
    margin-bottom: 1rem;
  }

  .section-label::before {
    content: '';
    display: block;
    width: 20px; height: 2px;
    background: var(--teal-light);
    border-radius: 2px;
  }

  h2.section-title {
    font-family: 'DM Serif Display', serif;
    font-size: clamp(2rem, 3.5vw, 3rem);
    line-height: 1.1;
    letter-spacing: -0.03em;
    margin-bottom: 1rem;
  }

  h2.section-title em { font-style: italic; color: var(--yellow); }

  .section-desc {
    font-size: 1rem;
    color: rgba(255,255,255,0.55);
    line-height: 1.65;
    max-width: 520px;
    margin-bottom: 3rem;
  }

  /* ── FEATURES ── */
  #features {
    background: linear-gradient(180deg, #1a2830 0%, #0F6B66 50%, #1a2830 100%);
  }

  .features-header {
    text-align: center;
    max-width: 600px;
    margin: 0 auto 4rem;
  }

  .features-header .section-label { justify-content: center; }
  .features-header .section-label::before { display: none; }
  .features-header .section-desc { margin: 0 auto; }

  .features-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem;
    max-width: 1100px;
    margin: 0 auto;
  }

  .feature-card {
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 20px;
    padding: 2rem;
    position: relative;
    overflow: hidden;
    transition: transform 0.3s, border-color 0.3s, background 0.3s;
  }

  .feature-card:hover {
    transform: translateY(-4px);
    border-color: rgba(15,107,102,0.5);
    background: rgba(15,107,102,0.1);
  }

  .feature-card::after {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0; height: 1px;
    background: linear-gradient(90deg, transparent, rgba(15,107,102,0.6), transparent);
    opacity: 0;
    transition: opacity 0.3s;
  }
  .feature-card:hover::after { opacity: 1; }

  .feature-icon {
    width: 48px; height: 48px;
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 1.25rem;
    font-size: 1.4rem;
  }

  .feature-icon.teal { background: rgba(15,107,102,0.25); }
  .feature-icon.coral { background: rgba(255,107,97,0.2); }
  .feature-icon.yellow { background: rgba(255,200,87,0.2); }

  .feature-card h3 {
    font-family: 'DM Serif Display', serif;
    font-size: 1.2rem;
    margin-bottom: 0.6rem;
    letter-spacing: -0.02em;
  }

  .feature-card p {
    font-size: 0.875rem;
    color: rgba(255,255,255,0.55);
    line-height: 1.65;
  }

  .feature-tag {
    display: inline-block;
    margin-top: 1rem;
    font-size: 0.65rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    padding: 0.25rem 0.6rem;
    border-radius: 100px;
    background: rgba(255,200,87,0.1);
    color: var(--yellow);
  }

  /* ── HOW IT WORKS ── */
  #how-it-works {
    background: var(--charcoal);
  }

  .how-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 5rem;
    align-items: center;
    max-width: 1100px;
    margin: 0 auto;
  }

  .steps {
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

  .step {
    display: flex;
    gap: 1.25rem;
    align-items: flex-start;
  }

  .step-num {
    width: 40px; height: 40px;
    border-radius: 12px;
    background: rgba(15,107,102,0.2);
    border: 1px solid rgba(15,107,102,0.4);
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'DM Serif Display', serif;
    font-size: 1rem;
    color: var(--teal-light);
    flex-shrink: 0;
  }

  .step-body h4 {
    font-size: 1rem;
    font-weight: 600;
    margin-bottom: 0.3rem;
    color: var(--white);
  }

  .step-body p {
    font-size: 0.875rem;
    color: rgba(255,255,255,0.5);
    line-height: 1.65;
  }

  /* Chat mockup */
  .chat-mockup {
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 32px 64px rgba(0,0,0,0.35);
  }

  .chat-header {
    padding: 1rem 1.25rem;
    background: rgba(15,107,102,0.15);
    border-bottom: 1px solid rgba(255,255,255,0.07);
    display: flex;
    align-items: center;
    gap: 0.6rem;
  }

  .chat-dots {
    display: flex; gap: 0.35rem;
  }
  .chat-dots span {
    width: 10px; height: 10px; border-radius: 50%;
  }
  .dot-r { background: #ff5f57; }
  .dot-y { background: #febc2e; }
  .dot-g { background: #28c840; }

  .chat-title {
    font-size: 0.8rem;
    font-weight: 600;
    color: rgba(255,255,255,0.6);
    margin-left: 0.3rem;
  }

  .chat-body {
    padding: 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .chat-msg {
    max-width: 80%;
    padding: 0.65rem 0.9rem;
    border-radius: 14px;
    font-size: 0.82rem;
    line-height: 1.5;
  }

  .chat-msg.student {
    background: rgba(255,255,255,0.08);
    color: rgba(255,255,255,0.85);
    align-self: flex-start;
    border-bottom-left-radius: 4px;
  }
  .chat-msg.bot {
    background: rgba(15,107,102,0.3);
    border: 1px solid rgba(15,107,102,0.4);
    color: rgba(255,255,255,0.9);
    align-self: flex-start;
    border-bottom-left-radius: 4px;
  }
  .chat-msg.parent {
    background: rgba(255,107,97,0.2);
    border: 1px solid rgba(255,107,97,0.3);
    color: rgba(255,255,255,0.9);
    align-self: flex-end;
    border-bottom-right-radius: 4px;
  }

  .chat-msg-label {
    font-size: 0.65rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    margin-bottom: 0.3rem;
    color: rgba(255,255,255,0.4);
  }

  .approve-btn {
    display: flex;
    align-self: flex-end;
    align-items: center;
    gap: 0.4rem;
    background: var(--coral);
    color: var(--white);
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 100px;
    font-size: 0.78rem;
    font-weight: 600;
    cursor: pointer;
    margin-top: 0.25rem;
  }

  /* ── WHO IT'S FOR ── */
  #audiences {
    background: linear-gradient(180deg, var(--charcoal) 0%, #0a3d3a 100%);
  }

  .audiences-header {
    text-align: center;
    max-width: 600px;
    margin: 0 auto 3.5rem;
  }

  .audiences-header .section-label { justify-content: center; }
  .audiences-header .section-label::before { display: none; }
  .audiences-header .section-desc { margin: 0 auto; }

  .audience-tabs {
    display: flex;
    justify-content: center;
    gap: 0.5rem;
    margin-bottom: 3rem;
  }

  .audience-tab {
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.08);
    color: rgba(255,255,255,0.55);
    padding: 0.6rem 1.25rem;
    border-radius: 100px;
    font-size: 0.875rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    font-family: 'Plus Jakarta Sans', sans-serif;
  }

  .audience-tab.active, .audience-tab:hover {
    background: var(--teal);
    border-color: var(--teal);
    color: var(--white);
  }

  .audience-panel {
    display: none;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
    max-width: 1000px;
    margin: 0 auto;
  }
  .audience-panel.active { display: grid; }

  .audience-img {
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 20px;
    height: 300px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 5rem;
  }

  .audience-content h3 {
    font-family: 'DM Serif Display', serif;
    font-size: 1.8rem;
    letter-spacing: -0.02em;
    margin-bottom: 0.75rem;
  }

  .audience-content p {
    font-size: 0.9rem;
    color: rgba(255,255,255,0.55);
    line-height: 1.7;
    margin-bottom: 1.5rem;
  }

  .audience-perks {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
  }

  .perk {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.875rem;
    color: rgba(255,255,255,0.75);
  }

  .perk::before {
    content: '✓';
    width: 20px; height: 20px;
    background: rgba(15,107,102,0.3);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.7rem;
    color: #4ade80;
    flex-shrink: 0;
  }

  /* ── PRICING ── */
  #pricing {
    background: var(--charcoal);
  }

  .pricing-header {
    text-align: center;
    max-width: 520px;
    margin: 0 auto 3.5rem;
  }

  .pricing-header .section-label { justify-content: center; }
  .pricing-header .section-label::before { display: none; }
  .pricing-header .section-desc { margin: 0 auto; }

  .pricing-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem;
    max-width: 900px;
    margin: 0 auto;
  }

  .price-card {
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 20px;
    padding: 2rem;
    position: relative;
    transition: transform 0.3s;
  }
  .price-card:hover { transform: translateY(-4px); }

  .price-card.featured {
    background: rgba(15,107,102,0.15);
    border-color: rgba(15,107,102,0.5);
  }

  .price-card.featured::before {
    content: 'Most Popular';
    position: absolute;
    top: -13px; left: 50%; transform: translateX(-50%);
    background: var(--teal);
    color: var(--white);
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    padding: 0.25rem 0.75rem;
    border-radius: 100px;
    white-space: nowrap;
  }

  .price-tier {
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--teal-light);
    margin-bottom: 1rem;
  }

  .price-amount {
    font-family: 'DM Serif Display', serif;
    font-size: 2.5rem;
    letter-spacing: -0.03em;
    margin-bottom: 0.25rem;
  }

  .price-amount span {
    font-size: 1rem;
    font-family: 'Plus Jakarta Sans', sans-serif;
    color: rgba(255,255,255,0.45);
  }

  .price-desc {
    font-size: 0.8rem;
    color: rgba(255,255,255,0.45);
    margin-bottom: 1.5rem;
    line-height: 1.5;
  }

  .price-features {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
    margin-bottom: 2rem;
  }

  .price-features li {
    display: flex;
    align-items: flex-start;
    gap: 0.5rem;
    font-size: 0.85rem;
    color: rgba(255,255,255,0.7);
  }

  .price-features li::before {
    content: '✓';
    color: #4ade80;
    font-size: 0.7rem;
    margin-top: 0.2rem;
    flex-shrink: 0;
  }

  .price-features li.muted {
    color: rgba(255,255,255,0.3);
  }

  .price-features li.muted::before {
    content: '–';
    color: rgba(255,255,255,0.2);
  }

  .btn-plan {
    display: block;
    width: 100%;
    text-align: center;
    padding: 0.75rem;
    border-radius: 12px;
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-weight: 600;
    font-size: 0.9rem;
    text-decoration: none;
    transition: all 0.2s;
    border: none;
    cursor: pointer;
  }

  .btn-plan.outline {
    background: transparent;
    border: 1px solid rgba(255,255,255,0.15);
    color: var(--white);
  }
  .btn-plan.outline:hover {
    border-color: rgba(255,255,255,0.4);
    background: rgba(255,255,255,0.05);
  }

  .btn-plan.solid {
    background: var(--teal);
    color: var(--white);
  }
  .btn-plan.solid:hover { background: var(--teal-light); }

  .btn-plan.coral {
    background: var(--coral);
    color: var(--white);
    box-shadow: 0 4px 20px rgba(255,107,97,0.3);
  }
  .btn-plan.coral:hover {
    background: #ff4f44;
    box-shadow: 0 8px 28px rgba(255,107,97,0.4);
  }

  /* ── DOWNLOAD / CTA ── */
  #download {
    background: linear-gradient(135deg, #0a3d3a 0%, #0F6B66 100%);
    text-align: center;
    padding: 7rem 4rem;
    position: relative;
    overflow: hidden;
  }

  #download::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
    background-size: 48px 48px;
  }

  #download h2 {
    font-family: 'DM Serif Display', serif;
    font-size: clamp(2rem, 4vw, 3.5rem);
    letter-spacing: -0.03em;
    margin-bottom: 1rem;
    position: relative;
  }

  #download p {
    font-size: 1.05rem;
    color: rgba(255,255,255,0.6);
    margin-bottom: 2.5rem;
    position: relative;
  }

  .download-actions {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    position: relative;
    flex-wrap: wrap;
  }

  .download-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.9rem 1.75rem;
    border-radius: 14px;
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-weight: 600;
    font-size: 0.95rem;
    text-decoration: none;
    transition: all 0.2s;
    border: none;
    cursor: pointer;
  }

  .download-btn.white {
    background: var(--white);
    color: var(--teal-dark);
  }
  .download-btn.white:hover { background: var(--gray-light); transform: translateY(-2px); }

  .download-btn.outline {
    background: transparent;
    border: 2px solid rgba(255,255,255,0.25);
    color: var(--white);
  }
  .download-btn.outline:hover { border-color: rgba(255,255,255,0.5); transform: translateY(-2px); }

  .checksum-note {
    margin-top: 1.25rem;
    font-size: 0.78rem;
    color: rgba(255,255,255,0.35);
    position: relative;
  }

  .checksum-note code {
    font-family: 'Courier New', monospace;
    background: rgba(0,0,0,0.3);
    padding: 0.15rem 0.4rem;
    border-radius: 4px;
    color: rgba(255,255,255,0.5);
    font-size: 0.72rem;
  }

  /* ── FOOTER ── */
  footer {
    background: #1a1d20;
    border-top: 1px solid rgba(255,255,255,0.06);
    padding: 3rem 4rem 2rem;
  }

  .footer-top {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1fr;
    gap: 3rem;
    margin-bottom: 3rem;
  }

  .footer-brand p {
    font-size: 0.85rem;
    color: rgba(255,255,255,0.4);
    line-height: 1.65;
    margin-top: 0.75rem;
    max-width: 260px;
  }

  .footer-col h5 {
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: rgba(255,255,255,0.3);
    margin-bottom: 1rem;
  }

  .footer-col a {
    display: block;
    font-size: 0.875rem;
    color: rgba(255,255,255,0.55);
    text-decoration: none;
    margin-bottom: 0.5rem;
    transition: color 0.2s;
  }
  .footer-col a:hover { color: var(--white); }

  .footer-bottom {
    border-top: 1px solid rgba(255,255,255,0.06);
    padding-top: 1.5rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 0.8rem;
    color: rgba(255,255,255,0.3);
  }

  .footer-bottom a {
    color: rgba(255,255,255,0.3);
    text-decoration: none;
    transition: color 0.2s;
  }
  .footer-bottom a:hover { color: rgba(255,255,255,0.6); }

  /* ── PRIVACY BADGE ── */
  .privacy-banner {
    background: rgba(15,107,102,0.1);
    border: 1px solid rgba(15,107,102,0.3);
    border-radius: 16px;
    padding: 1.25rem 1.75rem;
    display: flex;
    align-items: center;
    gap: 1rem;
    max-width: 700px;
    margin: 0 auto 3rem;
  }

  .privacy-banner-icon {
    font-size: 1.75rem;
    flex-shrink: 0;
  }

  .privacy-banner p {
    font-size: 0.875rem;
    color: rgba(255,255,255,0.65);
    line-height: 1.55;
    margin: 0;
  }

  .privacy-banner strong { color: var(--white); }

  /* ── SCROLL ANIMATIONS ── */
  .reveal {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  .reveal.visible {
    opacity: 1;
    transform: translateY(0);
  }
  .reveal-delay-1 { transition-delay: 0.1s; }
  .reveal-delay-2 { transition-delay: 0.2s; }
  .reveal-delay-3 { transition-delay: 0.3s; }

  /* ── RESPONSIVE ── */
  @media (max-width: 900px) {
    nav { padding: 1rem 1.5rem; }
    .nav-links { display: none; }
    section { padding: 4rem 1.5rem; }
    .hero { grid-template-columns: 1fr; padding: 7rem 1.5rem 4rem; }
    .hero-visual { display: none; }
    .features-grid { grid-template-columns: 1fr; }
    .how-grid { grid-template-columns: 1fr; gap: 3rem; }
    .audience-panel.active { grid-template-columns: 1fr; }
    .audience-img { display: none; }
    .pricing-grid { grid-template-columns: 1fr; max-width: 360px; }
    .trust-bar { flex-direction: column; gap: 1rem; }
    .footer-top { grid-template-columns: 1fr 1fr; gap: 2rem; }
    .footer-bottom { flex-direction: column; gap: 0.75rem; text-align: center; }
    #download { padding: 5rem 1.5rem; }
  }

      `}</style>

      <div
        dangerouslySetInnerHTML={{
          __html: `


<!-- NAV -->
<nav>
  <a href="#" class="nav-logo">
    <svg class="nav-logo-icon" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="36" height="36" rx="10" fill="#0F6B66"/>
      <path d="M10 12 C10 12 18 8 26 12 L26 20 C26 25 18 29 18 29 C18 29 10 25 10 20 Z" fill="none" stroke="#FFC857" stroke-width="1.5"/>
      <path d="M14 18 L17 21 L22 15" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    <span class="nav-logo-text">Haven</span>
  </a>
  <ul class="nav-links">
    <li><a href="#features">Features</a></li>
    <li><a href="#how-it-works">How it works</a></li>
    <li><a href="#audiences">Who it's for</a></li>
    <li><a href="#pricing">Pricing</a></li>
    <li><a href="#" style="color:rgba(255,255,255,0.7)">Privacy</a></li>
    <li><a href="#" style="color:rgba(255,255,255,0.7)">Support</a></li>
    <li><a href="dashboard.html" style="color:rgba(255,255,255,0.7)">Log in</a></li>
    <li><a href="#download" class="nav-cta">Download</a></li>
  </ul>
</nav>

<!-- HERO -->
<section class="hero">
  <div class="hero-content">
    <div class="hero-badge">Open Beta — Gold Coast Pilot</div>
    <h1>Block the risk.<br/><em>Open</em> the world.</h1>
    <p class="hero-sub">Local-first antivirus, tamper-resistant parental controls, and a secure request chat — all on your device, never shared without consent.</p>
    <div class="hero-actions">
      <a href="#download" class="btn-primary">
        <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12l7 7 7-7" stroke-linecap="round" stroke-linejoin="round"/></svg>
        Download for Windows
      </a>
      <a href="#how-it-works" class="btn-ghost">
        See how it works
        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a>
    </div>
    <div class="hero-trust">
      <div class="trust-item">
        <svg width="12" height="12" fill="currentColor" viewBox="0 0 20 20" style="color:var(--yellow)"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>
        Open source core
      </div>
      <div class="trust-item">
        <svg width="12" height="12" fill="currentColor" viewBox="0 0 20 20" style="color:var(--yellow)"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>
        Local processing by default
      </div>
      <div class="trust-item">
        <svg width="12" height="12" fill="currentColor" viewBox="0 0 20 20" style="color:var(--yellow)"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>
        Australian Privacy Principles
      </div>
    </div>
  </div>

  <div class="hero-visual">
    <div style="position:relative">
      <!-- Floating top-left -->
      <div class="float-card tl">
        <div class="float-label">Threats Blocked</div>
        <div class="float-val" style="color: var(--coral)">247 <span style="font-size:0.6rem;color:rgba(255,255,255,0.4)">today</span></div>
      </div>
      <!-- Main card -->
      <div class="shield-card">
        <div class="card-header">
          <div class="card-header-left">
            <div class="status-dot"></div>
            <span class="card-label">Haven — Active</span>
          </div>
          <span style="font-size:0.75rem;color:rgba(255,255,255,0.35)">Emma's MacBook</span>
        </div>

        <div class="shield-big">
          <div class="shield-ring">
            <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="60" cy="60" r="54" stroke="rgba(15,107,102,0.2)" stroke-width="4"/>
              <circle cx="60" cy="60" r="54" stroke="url(#tealGrad)" stroke-width="4" stroke-dasharray="339 0" stroke-linecap="round"/>
              <path d="M30 45 C30 45 60 30 90 45 L90 70 C90 88 60 100 60 100 C60 100 30 88 30 70 Z" fill="rgba(15,107,102,0.15)" stroke="#0F6B66" stroke-width="2"/>
              <path d="M47 60 L55 68 L73 50" stroke="#FFC857" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
              <defs>
                <linearGradient id="tealGrad" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#0F6B66"/>
                  <stop offset="100%" stop-color="#FFC857"/>
                </linearGradient>
              </defs>
            </svg>
            <div class="shield-center">Secure</div>
          </div>
        </div>

        <div class="stats-row">
          <div class="stat-box">
            <div class="stat-num" style="color:var(--yellow)">12</div>
            <div class="stat-lbl">Blocked</div>
          </div>
          <div class="stat-box">
            <div class="stat-num" style="color:#4ade80">3</div>
            <div class="stat-lbl">Approved</div>
          </div>
          <div class="stat-box">
            <div class="stat-num" style="color:var(--coral)">1</div>
            <div class="stat-lbl">Pending</div>
          </div>
        </div>

        <div class="request-items">
          <div class="req-item">
            <div class="req-icon blocked">🚫</div>
            <div class="req-body">
              <div class="req-name">gaming-mod.exe</div>
              <div class="req-desc">Trojan.GenericKD detected</div>
            </div>
            <span class="req-badge blocked">Blocked</span>
          </div>
          <div class="req-item">
            <div class="req-icon approved">✓</div>
            <div class="req-body">
              <div class="req-name">khan-academy.org</div>
              <div class="req-desc">School domain — auto approved</div>
            </div>
            <span class="req-badge approved">Approved</span>
          </div>
          <div class="req-item">
            <div class="req-icon pending">⏳</div>
            <div class="req-body">
              <div class="req-name">youtube.com</div>
              <div class="req-desc">Waiting for parent review</div>
            </div>
            <span class="req-badge pending">Pending</span>
          </div>
        </div>
      </div>
      <!-- Floating bottom-right -->
      <div class="float-card br">
        <div class="float-label">Parent response</div>
        <div class="float-val" style="color:#4ade80">Approved ✓</div>
      </div>
    </div>
  </div>
</section>

<!-- TRUST BAR -->
<div class="trust-bar">
  <span class="trust-bar-label">Trusted by families and schools using</span>
  <div class="trust-logos">
    <span class="trust-logo">ClamAV</span>
    <span class="trust-logo">YARA Engine</span>
    <span class="trust-logo">Windows Filtering Platform</span>
    <span class="trust-logo">SQLCipher</span>
    <span class="trust-logo">PyInstaller</span>
    <span class="trust-logo">Australian Privacy Principles</span>
  </div>
</div>

<!-- FEATURES -->
<section id="features">
  <div class="features-header reveal">
    <div class="section-label">Features</div>
    <h2 class="section-title">Everything a family or school needs.<br/><em>Nothing</em> they don't.</h2>
    <p class="section-desc">Haven combines proven open-source security with a human-first control layer — no cloud required, no surprises.</p>
  </div>

  <div class="features-grid">
    <div class="feature-card reveal reveal-delay-1">
      <div class="feature-icon teal">🛡️</div>
      <h3>Local Antivirus</h3>
      <p>ClamAV signature scanning plus YARA rules run entirely on-device. No file ever leaves without your explicit consent.</p>
      <span class="feature-tag">Privacy-first</span>
    </div>
    <div class="feature-card reveal reveal-delay-2">
      <div class="feature-icon coral">🔒</div>
      <h3>Tamper-Resistant Controls</h3>
      <p>Windows Filtering Platform enforcement blocks apps and websites at the OS level — browser tricks and proxies don't work.</p>
      <span class="feature-tag">OS-level</span>
    </div>
    <div class="feature-card reveal reveal-delay-3">
      <div class="feature-icon yellow">💬</div>
      <h3>Secure Request Chat</h3>
      <p>Students send access requests with a reason. The bot pre-checks for malware and content, then routes to parent or IT for one-tap approval.</p>
      <span class="feature-tag">Smart triage</span>
    </div>
    <div class="feature-card reveal reveal-delay-1">
      <div class="feature-icon teal">📅</div>
      <h3>Smart Scheduling</h3>
      <p>Set per-app access windows on a weekly grid. Games on weekends, school apps during class — automatic enforcement, zero nagging.</p>
    </div>
    <div class="feature-card reveal reveal-delay-2">
      <div class="feature-icon coral">🔐</div>
      <h3>Cryptographic Overrides</h3>
      <p>Every exception is a signed, time-limited token with scope and expiry. No permanent policy changes, no forged access, full audit trail.</p>
    </div>
    <div class="feature-card reveal reveal-delay-3">
      <div class="feature-icon yellow">📋</div>
      <h3>Behaviour Heuristics</h3>
      <p>Multi-signal scoring catches novel threats: unsigned installers, unexpected network beaconing, and persistence attempts flagged in real time.</p>
    </div>
  </div>
</section>

<!-- HOW IT WORKS -->
<section id="how-it-works">
  <div class="how-grid">
    <div>
      <div class="section-label reveal">How it works</div>
      <h2 class="section-title reveal">From install to<br/><em>protected</em> in minutes.</h2>
      <p class="section-desc reveal">Setup is simple enough for non-technical parents. Security is robust enough for school IT.</p>

      <div class="steps">
        <div class="step reveal">
          <div class="step-num">1</div>
          <div class="step-body">
            <h4>Download & Install</h4>
            <p>Grab the signed MSI installer, run as Admin, and choose your role: Parent, School IT, or Company IT.</p>
          </div>
        </div>
        <div class="step reveal reveal-delay-1">
          <div class="step-num">2</div>
          <div class="step-body">
            <h4>Pair with QR or PIN</h4>
            <p>The parent app generates a one-time QR code. Scan it on the child device and a secure key exchange happens instantly.</p>
          </div>
        </div>
        <div class="step reveal reveal-delay-2">
          <div class="step-num">3</div>
          <div class="step-body">
            <h4>Set your schedule</h4>
            <p>Use built-in templates for bedtime, homework hours, and weekend gaming — or drag and drop your own rules.</p>
          </div>
        </div>
        <div class="step reveal reveal-delay-3">
          <div class="step-num">4</div>
          <div class="step-body">
            <h4>Approve requests in one tap</h4>
            <p>When your child needs access, they send a request. You get a notification with evidence. Approve or deny — it's enforced locally, instantly.</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Chat mockup -->
    <div class="chat-mockup reveal">
      <div class="chat-header">
        <div class="chat-dots">
          <span class="dot-r"></span>
          <span class="dot-y"></span>
          <span class="dot-g"></span>
        </div>
        <span class="chat-title">Haven Secure Chat — Emma's device</span>
      </div>
      <div class="chat-body">
        <div>
          <div class="chat-msg-label">Student</div>
          <div class="chat-msg student">Hi, can I get access to youtube.com for my science project on renewable energy?</div>
        </div>
        <div>
          <div class="chat-msg-label">Haven Bot</div>
          <div class="chat-msg bot">
            ✅ Pre-check complete<br/>
            • Malware scan: <strong>Clean</strong><br/>
            • Content filter: <strong>Safe</strong><br/>
            • Domain category: <strong>Educational / General</strong><br/>
            Escalating to parent for approval.
          </div>
        </div>
        <div>
          <div class="chat-msg-label">Parent — Sarah</div>
          <div class="chat-msg parent">
            Approved for 2 hours 🎉 Good luck with the project!
          </div>
          <button class="approve-btn" style="margin-top:0.5rem">
            ✓ Approved — 2 hrs
          </button>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- AUDIENCES -->
<section id="audiences">
  <div class="audiences-header reveal">
    <div class="section-label">Who it's for</div>
    <h2 class="section-title">Built for families, schools,<br/>and <em>companies</em>.</h2>
    <p class="section-desc">Haven adapts to your context with role-specific defaults, onboarding flows, and management tools.</p>
  </div>

  <div class="audience-tabs reveal">
    <button class="audience-tab active" onclick="switchTab(event, 'parents')">👨‍👩‍👧 Parents</button>
    <button class="audience-tab" onclick="switchTab(event, 'schools')">🏫 School IT</button>
    <button class="audience-tab" onclick="switchTab(event, 'companies')">🏢 Company IT</button>
  </div>

  <div class="audience-panel active" id="panel-parents">
    <div class="audience-img">👨‍👩‍👧</div>
    <div class="audience-content">
      <h3>Simple protection, not complexity.</h3>
      <p>You don't need to be a cybersecurity expert. Haven guides you through setup in minutes with sensible defaults and plain-English explanations for every block and request.</p>
      <div class="audience-perks">
        <div class="perk">One-tap approve or deny from your phone</div>
        <div class="perk">Bedtime, homework, and gaming schedules built-in</div>
        <div class="perk">Clear explanations — no jargon, no mystery blocks</div>
        <div class="perk">Your data stays on your device by default</div>
        <div class="perk">Free for families. Always.</div>
      </div>
    </div>
  </div>

  <div class="audience-panel" id="panel-schools">
    <div class="audience-img">🏫</div>
    <div class="audience-content">
      <h3>Fewer tickets. More control.</h3>
      <p>Deploy to classrooms via Group Policy or MDM, push policy templates for exam mode, and let the request bot handle routine access questions automatically.</p>
      <div class="audience-perks">
        <div class="perk">Bulk enroll via MSI + Group Policy or MDM</div>
        <div class="perk">Classroom, homework, and exam-mode policy templates</div>
        <div class="perk">Request triage reduces IT ticket volume</div>
        <div class="perk">Teacher role with limited override rights</div>
        <div class="perk">Exportable audit logs and DPA templates included</div>
      </div>
    </div>
  </div>

  <div class="audience-panel" id="panel-companies">
    <div class="audience-img">🏢</div>
    <div class="audience-content">
      <h3>Endpoint control with audit trails.</h3>
      <p>Enforce work-hour policies, per-app network rules, and compliance-grade logging across your managed devices — without heavyweight enterprise licensing.</p>
      <div class="audience-perks">
        <div class="perk">SSO and MDM integration support</div>
        <div class="perk">Work-hour app and network enforcement</div>
        <div class="perk">Signed audit logs for compliance exports</div>
        <div class="perk">Role-based access for IT administrators</div>
        <div class="perk">Priority support and enterprise SLA options</div>
      </div>
    </div>
  </div>
</section>

<!-- PRIVACY CALL-OUT -->
<section style="background:var(--charcoal); padding: 2rem 4rem 5rem;">
  <div class="privacy-banner reveal">
    <div class="privacy-banner-icon">🔒</div>
    <p>
      <strong>Privacy by default, always.</strong> Haven processes every scan, rule check, and log entry on your device. Uploads to any cloud service require your <strong>explicit opt-in</strong> every time. We follow the Australian Privacy Principles and publish a plain-language privacy policy so you always know what's happening with your data.
    </p>
  </div>
</section>

<!-- PRICING -->
<section id="pricing">
  <div class="pricing-header reveal">
    <div class="section-label">Pricing</div>
    <h2 class="section-title">Free forever.<br/>Pay once for the <em>extras</em>.</h2>
    <p class="section-desc">Haven's core protection is completely free — no subscriptions, no ads, no strings. A handful of advanced features are available as a one-time purchase, with a 3-month free trial so you can try before you commit.</p>
  </div>

  <!-- Trial banner -->
  <div style="max-width:700px;margin:0 auto 3rem;background:rgba(255,200,87,0.08);border:1px solid rgba(255,200,87,0.25);border-radius:16px;padding:1rem 1.5rem;display:flex;align-items:center;gap:1rem;" class="reveal">
    <span style="font-size:1.5rem;flex-shrink:0">🎁</span>
    <p style="font-size:0.875rem;color:rgba(255,255,255,0.7);margin:0;line-height:1.55">
      <strong style="color:var(--yellow)">3-month free trial on all paid features.</strong> No credit card required to start. Unlock the extras, try them out, and only pay if you love them.
    </p>
  </div>

  <div class="pricing-grid">
    <!-- FREE -->
    <div class="price-card reveal reveal-delay-1" style="grid-column: span 1">
      <div class="price-tier">Free — Always</div>
      <div class="price-amount">$0</div>
      <p class="price-desc">Everything a family needs to stay protected. No trial, no expiry, no catch.</p>
      <ul class="price-features">
        <li>ClamAV + YARA local scanning</li>
        <li>Behavioural heuristics monitoring</li>
        <li>Parental schedule controls</li>
        <li>Per-app and per-site blocking</li>
        <li>Secure request chat (student → parent)</li>
        <li>Cryptographic override tokens</li>
        <li>Encrypted local logs (30 days)</li>
        <li>Unlimited devices in your home</li>
        <li>Tamper-resistant enforcement</li>
        <li class="muted">Cloud sandboxing</li>
        <li class="muted">Advanced reporting & exports</li>
        <li class="muted">Admin portal (schools/companies)</li>
      </ul>
      <a href="#download" class="btn-plan outline">Download Free</a>
    </div>

    <!-- PRO -->
    <div class="price-card featured reveal reveal-delay-2">
      <div class="price-tier">Pro — One-time</div>
      <div class="price-amount">$49 <span style="font-size:0.85rem;color:rgba(255,255,255,0.4)">once</span></div>
      <p class="price-desc">For families who want cloud-assisted detection and deeper reporting. Buy once, own forever.</p>
      <ul class="price-features">
        <li>Everything in Free</li>
        <li>Opt-in cloud sandboxing (consent gated)</li>
        <li>Advanced reporting dashboard</li>
        <li>90-day log retention & CSV export</li>
        <li>Reputation lookups (opt-in)</li>
        <li>Email support (48hr response)</li>
        <li>All future Pro feature updates included</li>
        <li class="muted">Admin portal</li>
        <li class="muted">MDM enrollment</li>
      </ul>
      <div style="margin-bottom:0.75rem">
        <a href="#download" class="btn-plan coral">Try Free for 3 Months</a>
      </div>
      <p style="text-align:center;font-size:0.72rem;color:rgba(255,255,255,0.35);margin:0">Then $49 once. No card needed to start.</p>
    </div>

    <!-- SCHOOL -->
    <div class="price-card reveal reveal-delay-3">
      <div class="price-tier">School / Company</div>
      <div class="price-amount">Custom</div>
      <p class="price-desc">Per-device one-time licensing for institutions. Includes a 3-month pilot trial before any commitment.</p>
      <ul class="price-features">
        <li>Everything in Pro</li>
        <li>Admin portal & MDM enrollment</li>
        <li>Group Policy deployment templates</li>
        <li>Role-based access (IT + teacher roles)</li>
        <li>DPA & compliance export tools</li>
        <li>Priority support + SLA</li>
        <li>Pilot onboarding assistance</li>
      </ul>
      <div style="margin-bottom:0.75rem">
        <a href="#" class="btn-plan solid">Start 3-Month Pilot</a>
      </div>
      <p style="text-align:center;font-size:0.72rem;color:rgba(255,255,255,0.35);margin:0">No cost until your pilot is complete.</p>
    </div>
  </div>

  <!-- Compare callout -->
  <div style="max-width:700px;margin:2.5rem auto 0;text-align:center;" class="reveal">
    <p style="font-size:0.8rem;color:rgba(255,255,255,0.3)">
      Not sure what you need? <a href="#" style="color:var(--teal-light);text-decoration:underline">Compare all features →</a>
      &nbsp;·&nbsp; Questions? <a href="#" style="color:var(--teal-light);text-decoration:underline">Read the FAQ</a>
    </p>
  </div>
</section>

<!-- DOWNLOAD CTA -->
<section id="download">
  <h2 class="reveal">Ready to protect your family?</h2>
  <p class="reveal">Free download. No sign-up required. Running in minutes.</p>
  <div class="download-actions reveal">
    <a href="#" class="download-btn white">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
      Download for Windows
    </a>
    <a href="#" class="download-btn outline">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
      Join School Pilot
    </a>
  </div>
  <div class="checksum-note reveal">
    Signed installer &nbsp;·&nbsp; SHA-256: <code>a3f9b2...c81e</code> &nbsp;·&nbsp;
    <a href="#" style="color:rgba(255,255,255,0.4);text-decoration:underline">Verify on GitHub</a>
  </div>
</section>

<!-- FOOTER -->
<footer>
  <div class="footer-top">
    <div class="footer-brand">
      <a href="#" class="nav-logo" style="margin-bottom:0.75rem;display:inline-flex">
        <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
          <rect width="36" height="36" rx="10" fill="#0F6B66"/>
          <path d="M10 12 C10 12 18 8 26 12 L26 20 C26 25 18 29 18 29 C18 29 10 25 10 20 Z" fill="none" stroke="#FFC857" stroke-width="1.5"/>
          <path d="M14 18 L17 21 L22 15" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span class="nav-logo-text" style="font-size:1.2rem;margin-left:0.5rem">Haven</span>
      </a>
      <p>Security that listens to parents, not advertisers. Local-first. Privacy-first. Family-first.</p>
    </div>
    <div class="footer-col">
      <h5>Product</h5>
      <a href="#features">Features</a>
      <a href="#how-it-works">How it works</a>
      <a href="#pricing">Pricing</a>
      <a href="#download">Download</a>
    </div>
    <div class="footer-col">
      <h5>For Schools</h5>
      <a href="#">School overview</a>
      <a href="#">Pilot program</a>
      <a href="#">DPA templates</a>
      <a href="#">Contact sales</a>
    </div>
    <div class="footer-col">
      <h5>Company</h5>
      <a href="#">Privacy policy</a>
      <a href="#">GitHub</a>
      <a href="#">Support</a>
      <a href="#">Legal</a>
    </div>
  </div>
  <div class="footer-bottom">
    <span>© 2026 Haven. Open source. Built in Queensland 🦘</span>
    <div style="display:flex;gap:1.5rem">
      <a href="#">Privacy</a>
      <a href="#">Terms</a>
      <a href="#">GitHub</a>
    </div>
  </div>
</footer>



          `,
        }}
      />
    </>
  );
}