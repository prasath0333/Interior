 import { useState, useEffect} from "react"

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap');

  :root {
    --cream: #F7F3EE;
    --warm-white: #FDFAF7;
    --sand: #D4BFA0;
    --terracotta: #C07A5A;
    --charcoal: #2B2B2B;
    --deep: #1A1714;
    --muted: #8A7E72;
    --accent: #8B6F4E;
    --light-line: rgba(212,191,160,0.3);
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    font-family: 'Jost', sans-serif;
    background: var(--cream);
    color: var(--charcoal);
    overflow-x: hidden;
  }

  .display { font-family: 'Cormorant Garamond', serif; }

  /* NAV */
  nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; justify-content: space-between; align-items: center;
    padding: 28px 60px;
    background: rgba(247,243,238,0.92);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--light-line);
    transition: all 0.4s ease;
  }
  .nav-logo {
    font-family: 'Cormorant Garamond', serif;
    font-size: 22px; font-weight: 500; letter-spacing: 2px;
    color: var(--deep); text-transform: uppercase;
  }
  .nav-logo span { color: var(--terracotta); }
  .nav-links { display: flex; gap: 40px; list-style: none; }
  .nav-links a {
    font-size: 12px; font-weight: 300; letter-spacing: 2px;
    text-transform: uppercase; color: var(--muted);
    text-decoration: none; transition: color 0.3s;
  }
  .nav-links a:hover { color: var(--terracotta); }
  .nav-cta {
    font-size: 11px; font-weight: 400; letter-spacing: 2.5px;
    text-transform: uppercase; color: var(--warm-white);
    background: var(--charcoal); padding: 12px 28px;
    border: none; cursor: pointer; transition: background 0.3s;
  }
  .nav-cta:hover { background: var(--terracotta); }

  /* HERO */
  .hero {
    min-height: 100vh; display: grid;
    grid-template-columns: 1fr 1fr;
    padding-top: 90px;
    overflow: hidden;
  }
  .hero-left {
    display: flex; flex-direction: column;
    justify-content: center; padding: 80px 60px 80px 80px;
    position: relative;
  }
  .hero-tag {
    font-size: 11px; letter-spacing: 4px; text-transform: uppercase;
    color: var(--terracotta); margin-bottom: 24px;
    display: flex; align-items: center; gap: 12px;
  }
  .hero-tag::before {
    content: ''; display: block; width: 40px; height: 1px;
    background: var(--terracotta);
  }
  .hero-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(52px, 6vw, 88px);
    font-weight: 300; line-height: 1.05;
    color: var(--deep); margin-bottom: 28px;
  }
  .hero-title em { font-style: italic; color: var(--terracotta); }
  .hero-sub {
    font-size: 14px; font-weight: 300; line-height: 1.9;
    color: var(--muted); max-width: 380px; margin-bottom: 48px;
  }
  .hero-actions { display: flex; gap: 20px; align-items: center; }
  .btn-primary {
    font-size: 12px; letter-spacing: 2.5px; text-transform: uppercase;
    font-weight: 400; color: var(--warm-white);
    background: var(--charcoal); padding: 16px 36px;
    border: none; cursor: pointer; transition: all 0.3s;
  }
  .btn-primary:hover { background: var(--terracotta); transform: translateY(-2px); }
  .btn-ghost {
    font-size: 12px; letter-spacing: 2px; text-transform: uppercase;
    font-weight: 300; color: var(--charcoal); background: transparent;
    padding: 16px 0; border: none; cursor: pointer;
    border-bottom: 1px solid var(--charcoal); transition: all 0.3s;
  }
  .btn-ghost:hover { color: var(--terracotta); border-color: var(--terracotta); }

  .hero-right {
    position: relative; overflow: hidden; background: var(--sand);
  }
  .hero-img-wrap {
    position: absolute; inset: 0;
    background: linear-gradient(135deg, #C8A882 0%, #A07855 40%, #7A5C3E 100%);
    display: flex; align-items: center; justify-content: center;
  }
  .hero-room-svg { width: 80%; max-width: 480px; opacity: 0.9; }
  .hero-badge {
    position: absolute; bottom: 48px; left: -24px;
    background: var(--warm-white); padding: 24px 32px;
    box-shadow: 0 20px 60px rgba(0,0,0,0.12);
  }
  .badge-num {
    font-family: 'Cormorant Garamond', serif;
    font-size: 48px; font-weight: 300; color: var(--terracotta);
    line-height: 1;
  }
  .badge-label { font-size: 11px; letter-spacing: 2px; color: var(--muted); margin-top: 4px; }

  /* MARQUEE */
  .marquee-wrap {
    background: var(--deep); padding: 16px 0; overflow: hidden;
    white-space: nowrap;
  }
  .marquee-track {
    display: inline-flex; gap: 0;
    animation: marquee 22s linear infinite;
  }
  .marquee-item {
    font-size: 12px; letter-spacing: 4px; text-transform: uppercase;
    color: var(--sand); padding: 0 40px;
    display: inline-flex; align-items: center; gap: 20px;
  }
  .marquee-dot { width: 4px; height: 4px; border-radius: 50%; background: var(--terracotta); }
  @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }

  /* SERVICES */
  .services { padding: 120px 80px; background: var(--warm-white); }
  .section-head {
    display: flex; justify-content: space-between;
    align-items: flex-end; margin-bottom: 72px;
  }
  .section-label {
    font-size: 11px; letter-spacing: 4px; text-transform: uppercase;
    color: var(--terracotta); margin-bottom: 16px;
    display: flex; align-items: center; gap: 12px;
  }
  .section-label::before {
    content: ''; display: block; width: 30px; height: 1px; background: var(--terracotta);
  }
  .section-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(38px, 4vw, 58px); font-weight: 300;
    line-height: 1.1; color: var(--deep);
  }
  .section-title em { font-style: italic; color: var(--terracotta); }
  .section-desc {
    font-size: 13px; line-height: 1.9; color: var(--muted);
    max-width: 320px; text-align: right;
  }

  .services-grid {
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px;
  }
  .service-card {
    background: var(--cream); padding: 48px 40px;
    border: 1px solid var(--light-line);
    transition: all 0.4s ease; cursor: pointer; position: relative;
    overflow: hidden;
  }
  .service-card::before {
    content: ''; position: absolute; bottom: 0; left: 0;
    width: 0; height: 2px; background: var(--terracotta);
    transition: width 0.4s ease;
  }
  .service-card:hover::before { width: 100%; }
  .service-card:hover { background: var(--warm-white); transform: translateY(-4px); }
  .service-num {
    font-family: 'Cormorant Garamond', serif;
    font-size: 64px; font-weight: 300; color: var(--light-line);
    line-height: 1; margin-bottom: 24px;
    transition: color 0.4s;
  }
  .service-card:hover .service-num { color: rgba(192,122,90,0.2); }
  .service-icon { font-size: 28px; margin-bottom: 20px; }
  .service-name {
    font-family: 'Cormorant Garamond', serif;
    font-size: 24px; font-weight: 400; color: var(--deep);
    margin-bottom: 14px;
  }
  .service-text { font-size: 13px; line-height: 1.8; color: var(--muted); }

  /* PORTFOLIO */
  .portfolio { padding: 120px 80px; background: var(--cream); }
  .portfolio-grid {
    display: grid;
    grid-template-columns: 1.5fr 1fr 1fr;
    grid-template-rows: 340px 340px;
    gap: 12px; margin-top: 72px;
  }
  .port-card {
    position: relative; overflow: hidden; cursor: pointer;
    background: var(--sand);
  }
  .port-card:first-child { grid-row: 1 / 3; }
  .port-bg {
    position: absolute; inset: 0;
    transition: transform 0.6s ease;
  }
  .port-card:hover .port-bg { transform: scale(1.06); }
  .port-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(26,23,20,0.8) 0%, transparent 60%);
    opacity: 0; transition: opacity 0.4s ease;
  }
  .port-card:hover .port-overlay { opacity: 1; }
  .port-info {
    position: absolute; bottom: 0; left: 0; right: 0;
    padding: 32px; transform: translateY(10px);
    opacity: 0; transition: all 0.4s ease;
  }
  .port-card:hover .port-info { opacity: 1; transform: translateY(0); }
  .port-cat { font-size: 10px; letter-spacing: 3px; text-transform: uppercase; color: var(--sand); }
  .port-title { font-family: 'Cormorant Garamond', serif; font-size: 26px; color: var(--warm-white); margin-top: 6px; }

  /* colors for portfolio cards */
  .pc1 { background: linear-gradient(135deg, #8B7355 0%, #5C4A32 100%); }
  .pc2 { background: linear-gradient(135deg, #A08060 0%, #6B4F35 100%); }
  .pc3 { background: linear-gradient(135deg, #C4A882 0%, #8B6645 100%); }
  .pc4 { background: linear-gradient(135deg, #7A6050 0%, #4A3828 100%); }
  .pc5 { background: linear-gradient(135deg, #B09070 0%, #7A5840 100%); }

  /* STATS */
  .stats {
    background: var(--deep); padding: 80px;
    display: grid; grid-template-columns: repeat(4, 1fr);
    gap: 2px;
  }
  .stat-item {
    padding: 40px; border-right: 1px solid rgba(255,255,255,0.06);
    text-align: center;
  }
  .stat-item:last-child { border-right: none; }
  .stat-num {
    font-family: 'Cormorant Garamond', serif;
    font-size: 64px; font-weight: 300; color: var(--sand);
    line-height: 1;
  }
  .stat-unit { color: var(--terracotta); }
  .stat-label { font-size: 11px; letter-spacing: 3px; text-transform: uppercase; color: rgba(255,255,255,0.35); margin-top: 12px; }

  /* PROCESS */
  .process { padding: 120px 80px; background: var(--warm-white); }
  .process-steps {
    display: grid; grid-template-columns: repeat(4, 1fr);
    gap: 40px; margin-top: 72px; position: relative;
  }
  .process-steps::before {
    content: ''; position: absolute; top: 28px; left: 60px; right: 60px;
    height: 1px; background: var(--light-line);
  }
  .step { text-align: center; }
  .step-num-wrap {
    width: 56px; height: 56px; border-radius: 50%;
    background: var(--cream); border: 1px solid var(--sand);
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 28px;
    font-family: 'Cormorant Garamond', serif;
    font-size: 22px; color: var(--terracotta);
    position: relative; z-index: 1;
  }
  .step-name { font-family: 'Cormorant Garamond', serif; font-size: 22px; color: var(--deep); margin-bottom: 12px; }
  .step-text { font-size: 13px; line-height: 1.8; color: var(--muted); }

  /* TESTIMONIAL */
  .testimonial {
    padding: 120px 80px; background: var(--cream);
    display: grid; grid-template-columns: 1fr 1fr; gap: 80px;
    align-items: center;
  }
  .test-left { position: relative; }
  .test-img {
    width: 100%; aspect-ratio: 4/5;
    background: linear-gradient(160deg, #C8A882 0%, #8B6645 100%);
    position: relative;
  }
  .test-img-accent {
    position: absolute; bottom: -24px; right: -24px;
    width: 60%; aspect-ratio: 1; background: var(--terracotta);
    opacity: 0.15;
  }
  .test-right { padding-left: 20px; }
  .quote-mark {
    font-family: 'Cormorant Garamond', serif;
    font-size: 120px; line-height: 0.5; color: var(--sand);
    margin-bottom: 32px;
  }
  .quote-text {
    font-family: 'Cormorant Garamond', serif;
    font-size: 26px; font-weight: 300; line-height: 1.6;
    color: var(--deep); margin-bottom: 36px; font-style: italic;
  }
  .quote-author { font-size: 12px; letter-spacing: 2.5px; text-transform: uppercase; color: var(--muted); }
  .quote-role { font-size: 12px; color: var(--terracotta); margin-top: 4px; }
  .test-dots { display: flex; gap: 8px; margin-top: 40px; }
  .test-dot {
    width: 28px; height: 2px; background: var(--sand);
    cursor: pointer; transition: all 0.3s;
  }
  .test-dot.active { background: var(--terracotta); width: 48px; }

  /* CTA */
  .cta-section {
    background: var(--deep); padding: 120px 80px;
    display: grid; grid-template-columns: 1.2fr 1fr; gap: 80px;
    align-items: center;
  }
  .cta-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(42px, 5vw, 68px); font-weight: 300;
    color: var(--warm-white); line-height: 1.1;
  }
  .cta-title em { font-style: italic; color: var(--terracotta); }
  .cta-form { display: flex; flex-direction: column; gap: 16px; }
  .cta-input {
    background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
    padding: 16px 20px; color: var(--warm-white);
    font-family: 'Jost', sans-serif; font-size: 13px;
    outline: none; transition: border 0.3s;
    width: 100%;
  }
  .cta-input:focus { border-color: var(--terracotta); }
  .cta-input::placeholder { color: rgba(255,255,255,0.3); }
  .cta-submit {
    background: var(--terracotta); border: none; color: white;
    padding: 18px; font-family: 'Jost', sans-serif;
    font-size: 12px; letter-spacing: 2.5px; text-transform: uppercase;
    cursor: pointer; transition: background 0.3s;
    font-weight: 400;
  }
  .cta-submit:hover { background: #A86040; }

  /* FOOTER */
  footer {
    background: var(--deep); border-top: 1px solid rgba(255,255,255,0.06);
    padding: 60px 80px; display: grid;
    grid-template-columns: 1.5fr 1fr 1fr 1fr; gap: 40px;
  }
  .foot-logo {
    font-family: 'Cormorant Garamond', serif;
    font-size: 26px; color: var(--warm-white); margin-bottom: 16px;
  }
  .foot-logo span { color: var(--terracotta); }
  .foot-tagline { font-size: 13px; line-height: 1.8; color: rgba(255,255,255,0.35); }
  .foot-col-title { font-size: 11px; letter-spacing: 3px; text-transform: uppercase; color: var(--sand); margin-bottom: 20px; }
  .foot-links { list-style: none; display: flex; flex-direction: column; gap: 12px; }
  .foot-links a { font-size: 13px; color: rgba(255,255,255,0.35); text-decoration: none; transition: color 0.3s; }
  .foot-links a:hover { color: var(--terracotta); }
  .foot-bottom {
    background: var(--deep); border-top: 1px solid rgba(255,255,255,0.06);
    padding: 20px 80px; display: flex; justify-content: space-between; align-items: center;
  }
  .foot-copy { font-size: 11px; color: rgba(255,255,255,0.2); letter-spacing: 1px; }

  @media (max-width: 900px) {
    nav { padding: 20px 24px; }
    .nav-links { display: none; }
    .hero { grid-template-columns: 1fr; }
    .hero-right { display: none; }
    .hero-left { padding: 60px 24px; }
    .services { padding: 80px 24px; }
    .services-grid { grid-template-columns: 1fr; gap: 16px; }
    .portfolio { padding: 80px 24px; }
    .portfolio-grid { grid-template-columns: 1fr; grid-template-rows: auto; }
    .port-card:first-child { grid-row: auto; }
    .stats { padding: 60px 24px; grid-template-columns: 1fr 1fr; }
    .process { padding: 80px 24px; }
    .process-steps { grid-template-columns: 1fr 1fr; }
    .testimonial { padding: 80px 24px; grid-template-columns: 1fr; }
    .test-left { display: none; }
    .cta-section { padding: 80px 24px; grid-template-columns: 1fr; }
    footer { padding: 60px 24px; grid-template-columns: 1fr 1fr; }
    .foot-bottom { padding: 20px 24px; flex-direction: column; gap: 8px; }
    .section-head { flex-direction: column; gap: 20px; }
    .section-desc { text-align: left; }
  }
`;

const services = [
  { num: "01", icon: "🛋️", name: "Residential Design", text: "Crafting bespoke living spaces that reflect your personality, from intimate apartments to sprawling estates." },
  { num: "02", icon: "🏢", name: "Commercial Spaces", text: "Creating environments that elevate brands, inspire productivity, and leave lasting impressions on every visitor." },
  { num: "03", icon: "🎨", name: "Art Curation", text: "Sourcing and placing artworks that become the soul of your space, adding depth and narrative to every room." },
  { num: "04", icon: "🌿", name: "Biophilic Design", text: "Bringing the healing power of nature indoors through living walls, natural materials, and organic forms." },
  { num: "05", icon: "💡", name: "Lighting Design", text: "Sculpting ambiance through layered lighting strategies that transform spaces from morning to evening." },
  { num: "06", icon: "📐", name: "Space Planning", text: "Optimizing every square metre with thoughtful layouts that flow naturally and function beautifully." },
];

const portfolio = [
  { cls: "pc1", cat: "Residential", title: "The Murano Penthouse" },
  { cls: "pc2", cat: "Commercial", title: "Elara Boutique Hotel" },
  { cls: "pc3", cat: "Retail", title: "Atelier Noir" },
  { cls: "pc4", cat: "Residential", title: "Casa Meridian" },
  { cls: "pc5", cat: "Hospitality", title: "The Grove Spa" },
];

const testimonials = [
  { quote: "Working with them was a revelation. They understood our vision before we could articulate it, and delivered a home that feels like poetry made physical.", author: "Isabelle Marchetti", role: "Private Residence, Milano" },
  { quote: "Our restaurant went from ordinary to extraordinary. The design draws people in and makes them want to stay forever. Revenue tripled within 6 months.", author: "Raj Malhotra", role: "La Terrasse Restaurant, Mumbai" },
  { quote: "They transformed our office into a space our team genuinely loves. Productivity soared, turnover dropped. The ROI on great design is undeniable.", author: "Sofia Andersen", role: "CEO, Nexara Studios" },
];

const navLinks = ["Studio", "Services", "Portfolio", "Process", "Journal", "Contact"];

export default function InteriorDesign() {
  const [activeTest, setActiveTest] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", project: "" });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const marqueeItems = ["Residential", "Commercial", "Hospitality", "Retail", "Art Direction", "Concept Design", "Space Planning", "Lighting"];

  return (
    <>
      <style>{style}</style>

      {/* NAV */}
      <nav style={scrolled ? { boxShadow: "0 4px 40px rgba(0,0,0,0.08)" } : {}}>
        <div className="nav-logo">Lumière<span>.</span>Studio</div>
        <ul className="nav-links">
          {navLinks.map(l => <li key={l}><a href={`#${l.toLowerCase()}`}>{l}</a></li>)}
        </ul>
        <button className="nav-cta">Book Consultation</button>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-left">
          <div className="hero-tag">Est. 2009 · Award Winning Studio</div>
          <h1 className="hero-title display">
            Spaces That<br />
            <em>Breathe</em> With<br />
            Intention
          </h1>
          <p className="hero-sub">
            We design interiors that transcend trends — thoughtful environments shaped by craftsmanship, light, and the art of living beautifully.
          </p>
          <div className="hero-actions">
            <button className="btn-primary">Explore Our Work</button>
            <button className="btn-ghost">Our Philosophy →</button>
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-img-wrap">
            <svg className="hero-room-svg" viewBox="0 0 480 360" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Floor */}
              <rect x="40" y="240" width="400" height="100" fill="rgba(255,255,255,0.08)" rx="2"/>
              {/* Back wall */}
              <rect x="40" y="40" width="400" height="200" fill="rgba(255,255,255,0.05)" rx="2"/>
              {/* Window */}
              <rect x="180" y="60" width="120" height="120" fill="rgba(255,255,255,0.15)" rx="3"/>
              <line x1="240" y1="60" x2="240" y2="180" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5"/>
              <line x1="180" y1="120" x2="300" y2="120" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5"/>
              {/* Curtains */}
              <path d="M175 60 Q165 120 170 180" stroke="rgba(255,255,255,0.25)" strokeWidth="8" fill="none" strokeLinecap="round"/>
              <path d="M305 60 Q315 120 310 180" stroke="rgba(255,255,255,0.25)" strokeWidth="8" fill="none" strokeLinecap="round"/>
              {/* Sofa */}
              <rect x="100" y="200" width="220" height="50" fill="rgba(255,255,255,0.18)" rx="6"/>
              <rect x="92" y="205" width="20" height="45" fill="rgba(255,255,255,0.12)" rx="4"/>
              <rect x="328" y="205" width="20" height="45" fill="rgba(255,255,255,0.12)" rx="4"/>
              <rect x="100" y="193" width="220" height="16" fill="rgba(255,255,255,0.22)" rx="4"/>
              {/* Cushions */}
              <rect x="115" y="198" width="55" height="20" fill="rgba(192,122,90,0.5)" rx="4"/>
              <rect x="175" y="198" width="55" height="20" fill="rgba(255,255,255,0.15)" rx="4"/>
              <rect x="252" y="198" width="55" height="20" fill="rgba(192,122,90,0.35)" rx="4"/>
              {/* Coffee table */}
              <rect x="170" y="258" width="140" height="8" fill="rgba(255,255,255,0.2)" rx="2"/>
              <line x1="185" y1="266" x2="185" y2="285" stroke="rgba(255,255,255,0.15)" strokeWidth="3"/>
              <line x1="295" y1="266" x2="295" y2="285" stroke="rgba(255,255,255,0.15)" strokeWidth="3"/>
              {/* Plant */}
              <rect x="380" y="220" width="16" height="30" fill="rgba(255,255,255,0.12)" rx="2"/>
              <ellipse cx="388" cy="205" rx="22" ry="30" fill="rgba(100,140,80,0.35)"/>
              <ellipse cx="370" cy="212" rx="14" ry="22" fill="rgba(80,120,60,0.3)"/>
              <ellipse cx="406" cy="210" rx="14" ry="22" fill="rgba(80,120,60,0.3)"/>
              {/* Floor lamp */}
              <rect x="78" y="160" width="4" height="80" fill="rgba(255,255,255,0.2)"/>
              <ellipse cx="80" cy="155" rx="18" ry="10" fill="rgba(255,255,255,0.15)"/>
              <ellipse cx="80" cy="158" rx="12" ry="6" fill="rgba(255,220,150,0.3)"/>
              {/* Rug */}
              <ellipse cx="240" cy="275" rx="120" ry="25" fill="rgba(192,122,90,0.15)"/>
            </svg>
          </div>
          <div className="hero-badge">
            <div className="badge-num">500<span style={{fontSize:"32px", color:"#C07A5A"}}>+</span></div>
            <div className="badge-label">Projects Completed</div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-wrap">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span className="marquee-item" key={i}>
              {item} <span className="marquee-dot"></span>
            </span>
          ))}
        </div>
      </div>

      {/* SERVICES */}
      <section className="services" id="services">
        <div className="section-head">
          <div>
            <div className="section-label">What We Do</div>
            <h2 className="section-title display">Design <em>Services</em><br />We Offer</h2>
          </div>
          <p className="section-desc">Every space is a unique story. Our multidisciplinary approach blends architecture, art, and anthropology.</p>
        </div>
        <div className="services-grid">
          {services.map((s, i) => (
            <div className="service-card" key={i}>
              <div className="service-num display">{s.num}</div>
              <div className="service-icon">{s.icon}</div>
              <div className="service-name display">{s.name}</div>
              <p className="service-text">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PORTFOLIO */}
      <section className="portfolio" id="portfolio">
        <div className="section-head">
          <div>
            <div className="section-label">Selected Work</div>
            <h2 className="section-title display">Our <em>Portfolio</em></h2>
          </div>
          <p className="section-desc">A curated selection of spaces where function meets soul, and beauty serves a deeper purpose.</p>
        </div>
        <div className="portfolio-grid">
          {portfolio.map((p, i) => (
            <div className="port-card" key={i}>
              <div className={`port-bg ${p.cls}`}></div>
              <div className="port-overlay"></div>
              <div className="port-info">
                <div className="port-cat">{p.cat}</div>
                <div className="port-title display">{p.title}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* STATS */}
      <div className="stats">
        {[["500", "+", "Projects Delivered"], ["15", "yrs", "Of Excellence"], ["98", "%", "Client Satisfaction"], ["12", "", "Design Awards"]].map(([n, u, l], i) => (
          <div className="stat-item" key={i}>
            <div className="stat-num display">{n}<span className="stat-unit">{u}</span></div>
            <div className="stat-label">{l}</div>
          </div>
        ))}
      </div>

      {/* PROCESS */}
      <section className="process">
        <div className="section-head">
          <div>
            <div className="section-label">How We Work</div>
            <h2 className="section-title display">Our <em>Process</em></h2>
          </div>
        </div>
        <div className="process-steps">
          {[
            ["01", "Discovery", "We listen deeply, exploring your lifestyle, aesthetic preferences, and functional needs."],
            ["02", "Concept", "We develop a rich design direction — moodboards, spatial sketches, material palettes."],
            ["03", "Design", "Detailed drawings, 3D visualizations, and material specifications are refined to perfection."],
            ["04", "Realisation", "We project-manage every detail of the build and furnishing, ensuring flawless delivery."],
          ].map(([n, name, text]) => (
            <div className="step" key={n}>
              <div className="step-num-wrap display">{n}</div>
              <div className="step-name display">{name}</div>
              <p className="step-text">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="testimonial">
        <div className="test-left">
          <div className="test-img"></div>
          <div className="test-img-accent"></div>
        </div>
        <div className="test-right">
          <div className="section-label">Client Stories</div>
          <div className="quote-mark display">"</div>
          <p className="quote-text display">{testimonials[activeTest].quote}</p>
          <div className="quote-author">{testimonials[activeTest].author}</div>
          <div className="quote-role">{testimonials[activeTest].role}</div>
          <div className="test-dots">
            {testimonials.map((_, i) => (
              <div
                key={i}
                className={`test-dot ${i === activeTest ? "active" : ""}`}
                onClick={() => setActiveTest(i)}
              ></div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div>
          <h2 className="cta-title display">Ready to Transform<br />Your <em>Space</em>?</h2>
        </div>
        <div className="cta-form">
          <input
            className="cta-input"
            placeholder="Your Name"
            value={formData.name}
            onChange={e => setFormData({ ...formData, name: e.target.value })}
          />
          <input
            className="cta-input"
            placeholder="Email Address"
            value={formData.email}
            onChange={e => setFormData({ ...formData, email: e.target.value })}
          />
          <input
            className="cta-input"
            placeholder="Tell us about your project..."
            value={formData.project}
            onChange={e => setFormData({ ...formData, project: e.target.value })}
          />
          <button className="cta-submit">Request Free Consultation</button>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div>
          <div className="foot-logo display">Lumière<span>.</span>Studio</div>
          <p className="foot-tagline">Creating spaces that elevate the human experience through thoughtful design and material craft.</p>
        </div>
        <div>
          <div className="foot-col-title">Studio</div>
          <ul className="foot-links">
            {["About Us", "Our Team", "Careers", "Press"].map(l => <li key={l}><a href={`#${l.toLowerCase().replace(/\s/g, '-')}`}>{l}</a></li>)}
          </ul>
        </div>
        <div>
          <div className="foot-col-title">Services</div>
          <ul className="foot-links">
            {["Residential", "Commercial", "Hospitality", "Art Curation"].map(l => <li key={l}><a href={`#${l.toLowerCase().replace(/\s/g, '-')}`}>{l}</a></li>)}
          </ul>
        </div>
        <div>
          <div className="foot-col-title">Connect</div>
          <ul className="foot-links">
            {["Instagram", "Pinterest", "Houzz", "LinkedIn"].map(l => <li key={l}><a href={`#${l.toLowerCase().replace(/\s/g, '-')}`}>{l}</a></li>)}
          </ul>
        </div>
      </footer>
      <div className="foot-bottom">
        <span className="foot-copy">© 2026 Lumière Studio. All rights reserved.</span>
        <span className="foot-copy">Privacy Policy · Terms of Service</span>
      </div>
    </>
  );
}
