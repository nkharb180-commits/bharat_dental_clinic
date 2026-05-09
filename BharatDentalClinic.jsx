import { useState, useEffect, useRef } from "react";

const TEAL = "#0d9488";
const TEAL_DARK = "#0f766e";
const TEAL_LIGHT = "#ccfbf1";
const NAVY = "#0f172a";
const SOFT = "#f0fdfa";

const services = [
  { icon: "🦷", title: "Root Canal Treatment", desc: "Advanced painless root canal therapy with modern rotary instruments for complete relief." },
  { icon: "🔩", title: "Dental Implants", desc: "Permanent titanium implants that look, feel, and function like your natural teeth." },
  { icon: "✨", title: "Teeth Whitening", desc: "Professional-grade whitening to brighten your smile by up to 8 shades in one session." },
  { icon: "🦾", title: "Braces & Orthodontics", desc: "Metal, ceramic & clear aligners to straighten teeth for a confident, beautiful smile." },
  { icon: "👑", title: "Crown & Bridge", desc: "High-quality ceramic crowns and bridges to restore damaged or missing teeth perfectly." },
  { icon: "💎", title: "Laminates & Veneers", desc: "Ultra-thin porcelain veneers for instant smile makeovers with natural aesthetics." },
  { icon: "🧒", title: "Pediatric Dentistry", desc: "Gentle, child-friendly dental care in a fun environment that kids actually enjoy." },
  { icon: "🧹", title: "Scaling & Polishing", desc: "Professional deep cleaning to remove tartar, plaque, and stains for gum health." },
  { icon: "🖼️", title: "Cosmetic Fillings", desc: "Tooth-colored composite fillings that blend seamlessly with your natural teeth." },
  { icon: "🦷", title: "Dentures", desc: "Custom-fitted complete or partial dentures for comfortable, natural-looking smiles." },
  { icon: "💊", title: "Pain-Free Extractions", desc: "Gentle extractions using latest techniques ensuring minimal discomfort and quick healing." },
  { icon: "🎨", title: "Smile Designing", desc: "Comprehensive smile makeover combining multiple treatments for your dream smile." },
];

const doctors = [
  { name: "Dr. Mohit Rana", qual: "BDS, MDS, Resident [PHD]", spec: "Implantologist & Oral Surgeon", exp: "10+ Years" },
  { name: "Dr. Rohit Rana", qual: "BDS (PGI Rohtak)", spec: "General & Restorative Dentistry", exp: "8+ Years" },
  { name: "Dr. Satbir Singh", qual: "DMDH (Muana Wale)", spec: "Prosthodontics & Dentures", exp: "12+ Years" },
  { name: "Dr. Mohit Jangra", qual: "BDS (PGI Rohtak)", spec: "Orthodontics & Braces", exp: "7+ Years" },
  { name: "Dr. Sakshi Walia", qual: "BDS (PGI Rohtak)", spec: "Pediatric & Cosmetic Dentistry", exp: "6+ Years" },
];

const testimonials = [
  { name: "Ravi Sharma", loc: "Safidon", stars: 5, text: "Excellent clinic! Dr. Mohit Rana did my implant surgery with zero pain. The staff is very professional and the clinic is spotlessly clean. Highly recommended!" },
  { name: "Sunita Devi", loc: "Jind", stars: 5, text: "Got braces for my daughter here. Dr. Sakshi Walia is amazing with kids. My daughter actually looks forward to her appointments now. Best dental clinic in the area!" },
  { name: "Harpal Singh", loc: "Narwana", stars: 5, text: "Root canal done by Dr. Rohit Rana was completely painless. I was scared before but the team made me feel so comfortable. Superb results!" },
  { name: "Meena Goyal", loc: "Safidon", stars: 5, text: "Bharat Dental Clinic is the best! Got veneers done and I can't stop smiling. The smile design consultation was thorough and the results are stunning!" },
  { name: "Vikram Chauhan", loc: "Panipat", stars: 5, text: "Very advanced equipment and highly skilled doctors. My teeth cleaning was done so well. Affordable pricing compared to city clinics. Will definitely return!" },
];

const faqs = [
  { q: "Is the dental treatment painful?", a: "We use the latest anesthetic techniques and modern equipment to ensure virtually pain-free treatment. Most patients report little to no discomfort." },
  { q: "How often should I visit the dentist?", a: "We recommend visiting every 6 months for routine checkups and cleaning to maintain optimal oral health and catch issues early." },
  { q: "How long does an implant procedure take?", a: "The implant placement takes about 1–2 hours. Full healing and crown placement typically completes in 3–6 months for a permanent result." },
  { q: "Do you treat children?", a: "Absolutely! Our pediatric dentistry section is specially designed for children with a friendly environment, making their dental visits fun and stress-free." },
  { q: "What are your clinic timings?", a: "We are open Monday to Saturday from 9:00 AM to 6:00 PM. Sunday services are available on-call for emergencies." },
  { q: "Do you offer EMI or payment plans?", a: "Yes! We offer flexible payment options for major treatments like implants, braces, and smile designing. Contact us to know more." },
];

function StarRating({ count = 5 }) {
  return (
    <div style={{ display: "flex", gap: 2 }}>
      {Array(count).fill(0).map((_, i) => (
        <span key={i} style={{ color: "#f59e0b", fontSize: 16 }}>★</span>
      ))}
    </div>
  );
}

function NavLink({ href, children, onClick }) {
  return (
    <a
      href={href}
      onClick={onClick}
      style={{
        color: "#334155", fontWeight: 500, fontSize: 15,
        textDecoration: "none", padding: "6px 12px", borderRadius: 8,
        transition: "all 0.2s", cursor: "pointer",
      }}
      onMouseEnter={e => { e.target.style.color = TEAL; e.target.style.background = TEAL_LIGHT; }}
      onMouseLeave={e => { e.target.style.color = "#334155"; e.target.style.background = "transparent"; }}
    >
      {children}
    </a>
  );
}

function Section({ id, children, style = {} }) {
  return (
    <section id={id} style={{ padding: "80px 0", ...style }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 20px" }}>
        {children}
      </div>
    </section>
  );
}

function SectionHead({ tag, title, sub }) {
  return (
    <div style={{ textAlign: "center", marginBottom: 52 }}>
      <span style={{
        background: TEAL_LIGHT, color: TEAL_DARK, fontSize: 13, fontWeight: 700,
        letterSpacing: "0.12em", textTransform: "uppercase", padding: "6px 18px",
        borderRadius: 99, display: "inline-block", marginBottom: 16,
      }}>{tag}</span>
      <h2 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 800, color: NAVY, margin: "0 0 14px", lineHeight: 1.2 }}>{title}</h2>
      {sub && <p style={{ color: "#64748b", fontSize: 17, maxWidth: 560, margin: "0 auto", lineHeight: 1.7 }}>{sub}</p>}
    </div>
  );
}

function ServiceCard({ icon, title, desc }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: hov ? TEAL : "#fff",
        border: `2px solid ${hov ? TEAL : "#e2e8f0"}`,
        borderRadius: 20, padding: "32px 24px",
        transition: "all 0.3s cubic-bezier(.4,0,.2,1)",
        cursor: "default", boxShadow: hov ? `0 20px 40px ${TEAL}33` : "0 2px 8px #0001",
        transform: hov ? "translateY(-6px)" : "none",
      }}
    >
      <div style={{ fontSize: 40, marginBottom: 16 }}>{icon}</div>
      <h3 style={{ fontSize: 18, fontWeight: 700, color: hov ? "#fff" : NAVY, margin: "0 0 10px" }}>{title}</h3>
      <p style={{ fontSize: 14, color: hov ? "rgba(255,255,255,0.85)" : "#64748b", lineHeight: 1.7, margin: 0 }}>{desc}</p>
    </div>
  );
}

function DoctorCard({ doc }) {
  return (
    <div style={{
      background: "#fff", border: "2px solid #e2e8f0", borderRadius: 20,
      padding: "32px 24px", textAlign: "center",
      boxShadow: "0 4px 16px #0002", transition: "transform 0.2s",
    }}
      onMouseEnter={e => e.currentTarget.style.transform = "translateY(-4px)"}
      onMouseLeave={e => e.currentTarget.style.transform = "none"}
    >
      <div style={{
        width: 80, height: 80, borderRadius: "50%", margin: "0 auto 16px",
        background: `linear-gradient(135deg, ${TEAL}, ${TEAL_DARK})`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 32, color: "#fff", fontWeight: 800,
        boxShadow: `0 8px 24px ${TEAL}55`,
      }}>
        {doc.name.split(" ")[1][0]}
      </div>
      <div style={{ background: TEAL_LIGHT, color: TEAL_DARK, fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", padding: "3px 12px", borderRadius: 99, display: "inline-block", marginBottom: 12 }}>
        {doc.exp} Experience
      </div>
      <h3 style={{ fontSize: 17, fontWeight: 800, color: NAVY, margin: "0 0 4px" }}>{doc.name}</h3>
      <p style={{ fontSize: 13, color: TEAL_DARK, fontWeight: 600, margin: "0 0 6px" }}>{doc.qual}</p>
      <p style={{ fontSize: 13, color: "#64748b", margin: 0 }}>{doc.spec}</p>
    </div>
  );
}

function TestimonialCard({ t }) {
  return (
    <div style={{
      background: "#fff", borderRadius: 20, padding: "28px 24px",
      border: "2px solid #e2e8f0", boxShadow: "0 4px 16px #0001",
    }}>
      <StarRating count={t.stars} />
      <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.8, margin: "14px 0 20px", fontStyle: "italic" }}>"{t.text}"</p>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{
          width: 42, height: 42, borderRadius: "50%",
          background: `linear-gradient(135deg, ${TEAL}, ${TEAL_DARK})`,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "#fff", fontWeight: 700, fontSize: 16,
        }}>{t.name[0]}</div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 14, color: NAVY }}>{t.name}</div>
          <div style={{ fontSize: 12, color: "#94a3b8" }}>{t.loc}</div>
        </div>
      </div>
    </div>
  );
}

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ border: "2px solid #e2e8f0", borderRadius: 16, overflow: "hidden", marginBottom: 12 }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%", textAlign: "left", background: open ? TEAL_LIGHT : "#fff",
          border: "none", padding: "18px 24px", cursor: "pointer",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          font: "inherit", fontSize: 15, fontWeight: 600, color: open ? TEAL_DARK : NAVY,
          transition: "all 0.2s",
        }}
      >
        {q}
        <span style={{ fontSize: 22, color: open ? TEAL : "#94a3b8", transition: "transform 0.3s", transform: open ? "rotate(45deg)" : "none" }}>+</span>
      </button>
      {open && (
        <div style={{ padding: "0 24px 18px", background: "#fff", fontSize: 14, color: "#64748b", lineHeight: 1.8 }}>
          {a}
        </div>
      )}
    </div>
  );
}

export default function BharatDentalClinic() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", date: "", treatment: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [beforeAfter, setBeforeAfter] = useState(50);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenu(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({ name: "", phone: "", email: "", date: "", treatment: "", message: "" });
  };

  const navLinks = [
    { href: "about", label: "About" },
    { href: "services", label: "Services" },
    { href: "doctors", label: "Doctors" },
    { href: "gallery", label: "Gallery" },
    { href: "testimonials", label: "Reviews" },
    { href: "faq", label: "FAQ" },
    { href: "contact", label: "Contact" },
  ];

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", background: "#f8fafc", minHeight: "100vh" }}>
      {/* Floating Buttons */}
      <a href="https://wa.me/919588752102" target="_blank" rel="noreferrer"
        style={{
          position: "fixed", bottom: 90, right: 20, zIndex: 999,
          background: "#25d366", color: "#fff", borderRadius: "50%",
          width: 56, height: 56, display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 4px 20px #25d36677", fontSize: 26, textDecoration: "none",
        }}>💬</a>
      <a href="tel:9588752102"
        style={{
          position: "fixed", bottom: 24, right: 20, zIndex: 999,
          background: TEAL, color: "#fff", borderRadius: "50%",
          width: 56, height: 56, display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: `0 4px 20px ${TEAL}77`, fontSize: 24, textDecoration: "none",
        }}>📞</a>

      {/* Emergency Banner */}
      <div style={{
        background: `linear-gradient(90deg, #dc2626, #b91c1c)`,
        color: "#fff", textAlign: "center", padding: "10px 20px", fontSize: 14, fontWeight: 600,
      }}>
        🚨 Dental Emergency? Call Now: <a href="tel:9588752102" style={{ color: "#fde68a", textDecoration: "none" }}>+91 9588752102</a> — We're Here for You!
      </div>

      {/* Navbar */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        background: scrolled ? "rgba(255,255,255,0.97)" : "#fff",
        borderBottom: `1px solid ${scrolled ? "#e2e8f0" : "transparent"}`,
        boxShadow: scrolled ? "0 2px 20px #0001" : "none",
        backdropFilter: "blur(12px)",
        transition: "all 0.3s",
        padding: "0 20px",
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 44, height: 44, background: `linear-gradient(135deg, ${TEAL}, ${TEAL_DARK})`,
              borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 24, boxShadow: `0 4px 12px ${TEAL}44`,
            }}>🦷</div>
            <div>
              <div style={{ fontWeight: 900, fontSize: 18, color: NAVY, lineHeight: 1 }}>BHARAT</div>
              <div style={{ fontSize: 11, color: TEAL, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>Dental Clinic</div>
            </div>
          </div>

          <div style={{ display: "flex", gap: 4, alignItems: "center" }} className="nav-links">
            {navLinks.map(l => (
              <NavLink key={l.href} href={`#${l.href}`} onClick={(e) => { e.preventDefault(); scrollTo(l.href); }}>
                {l.label}
              </NavLink>
            ))}
            <button
              onClick={() => scrollTo("appointment")}
              style={{
                background: TEAL, color: "#fff", border: "none", padding: "10px 20px",
                borderRadius: 99, fontWeight: 700, fontSize: 14, cursor: "pointer",
                boxShadow: `0 4px 16px ${TEAL}44`, marginLeft: 8,
                transition: "all 0.2s",
              }}
              onMouseEnter={e => e.target.style.background = TEAL_DARK}
              onMouseLeave={e => e.target.style.background = TEAL}
            >
              Book Appointment
            </button>
          </div>

          <button onClick={() => setMobileMenu(!mobileMenu)}
            style={{ display: "none", background: "none", border: "none", fontSize: 24, cursor: "pointer", color: NAVY }}
            className="hamburger">☰</button>
        </div>

        {mobileMenu && (
          <div style={{ background: "#fff", padding: "16px 20px", borderTop: "1px solid #e2e8f0" }}>
            {navLinks.map(l => (
              <div key={l.href} style={{ padding: "10px 0", borderBottom: "1px solid #f1f5f9" }}>
                <NavLink href={`#${l.href}`} onClick={(e) => { e.preventDefault(); scrollTo(l.href); }}>
                  {l.label}
                </NavLink>
              </div>
            ))}
            <button onClick={() => scrollTo("appointment")}
              style={{
                background: TEAL, color: "#fff", border: "none", padding: "12px 24px",
                borderRadius: 99, fontWeight: 700, width: "100%", fontSize: 15, cursor: "pointer", marginTop: 12,
              }}>Book Appointment</button>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section style={{
        background: `linear-gradient(135deg, #0f172a 0%, #134e4a 50%, #0d9488 100%)`,
        minHeight: "92vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden",
        padding: "80px 20px",
      }}>
        {/* Decorative circles */}
        <div style={{ position: "absolute", top: -100, right: -100, width: 500, height: 500, borderRadius: "50%", background: `${TEAL}22`, pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -80, left: -80, width: 300, height: 300, borderRadius: "50%", background: `${TEAL}15`, pointerEvents: "none" }} />

        <div style={{ maxWidth: 1100, margin: "0 auto", width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          <div>
            <div style={{
              background: "rgba(255,255,255,0.1)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.2)",
              display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 18px", borderRadius: 99, marginBottom: 28,
            }}>
              <span style={{ color: "#4ade80", fontSize: 10 }}>●</span>
              <span style={{ color: "rgba(255,255,255,0.9)", fontSize: 13, fontWeight: 600 }}>Trusted by 10,000+ Patients in Haryana</span>
            </div>

            <h1 style={{ fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 900, color: "#fff", lineHeight: 1.15, margin: "0 0 20px" }}>
              Your <span style={{ color: "#5eead4" }}>Perfect Smile</span> Starts Here
            </h1>

            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 18, lineHeight: 1.8, margin: "0 0 36px", maxWidth: 480 }}>
              Premium dental care with cutting-edge technology. Pain-free treatments delivered by Haryana's most trusted team of dental specialists.
            </p>

            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <button onClick={() => scrollTo("appointment")}
                style={{
                  background: TEAL, color: "#fff", border: "none", padding: "16px 32px",
                  borderRadius: 99, fontWeight: 700, fontSize: 16, cursor: "pointer",
                  boxShadow: `0 8px 32px ${TEAL}55`, transition: "all 0.2s",
                }}
                onMouseEnter={e => { e.target.style.background = "#0f766e"; e.target.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.target.style.background = TEAL; e.target.style.transform = "none"; }}
              >📅 Book Appointment</button>
              <a href="tel:9588752102"
                style={{
                  background: "rgba(255,255,255,0.12)", color: "#fff",
                  border: "2px solid rgba(255,255,255,0.3)", padding: "16px 32px",
                  borderRadius: 99, fontWeight: 700, fontSize: 16, cursor: "pointer",
                  textDecoration: "none", transition: "all 0.2s", display: "inline-block",
                }}
                onMouseEnter={e => { e.target.style.background = "rgba(255,255,255,0.22)"; }}
                onMouseLeave={e => { e.target.style.background = "rgba(255,255,255,0.12)"; }}
              >📞 Call Now</a>
            </div>

            <div style={{ display: "flex", gap: 32, marginTop: 48, flexWrap: "wrap" }}>
              {[["10K+", "Happy Patients"], ["5", "Expert Doctors"], ["15+", "Years Experience"], ["12", "Services"]].map(([n, l]) => (
                <div key={l}>
                  <div style={{ fontSize: 28, fontWeight: 900, color: "#5eead4" }}>{n}</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <div style={{
              background: "rgba(255,255,255,0.06)", backdropFilter: "blur(16px)",
              border: "1px solid rgba(255,255,255,0.15)", borderRadius: 32,
              padding: 32, maxWidth: 400, width: "100%",
              boxShadow: "0 32px 80px #0006",
            }}>
              <div style={{ textAlign: "center", fontSize: 80, marginBottom: 16 }}>🏥</div>
              <div style={{ textAlign: "center", color: "#5eead4", fontSize: 22, fontWeight: 900, marginBottom: 4 }}>BHARAT DENTAL CLINIC</div>
              <div style={{ textAlign: "center", color: "rgba(255,255,255,0.6)", fontSize: 13, marginBottom: 28 }}>Near Makbra Peer, Rampura Road, Safidon, Jind (Haryana)</div>
              <div style={{ display: "grid", gap: 10 }}>
                {["Braces", "Implants", "Laminates & Veneers", "Root Canal", "Smile Design"].map(s => (
                  <div key={s} style={{
                    background: "rgba(255,255,255,0.08)", padding: "10px 16px",
                    borderRadius: 10, color: "#fff", fontSize: 14, fontWeight: 500,
                    display: "flex", alignItems: "center", gap: 10,
                  }}>
                    <span style={{ color: "#5eead4" }}>✓</span> {s}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Online Consultation CTA */}
      <div style={{ background: TEAL, padding: "20px", textAlign: "center" }}>
        <span style={{ color: "#fff", fontWeight: 600, fontSize: 16 }}>
          💻 Get a FREE Online Consultation Today! &nbsp;
          <a href="mailto:Rohitmuanax@gmail.com" style={{ color: "#ccfbf1", fontWeight: 700, textDecoration: "underline" }}>
            Email Us Now
          </a>
        </span>
      </div>

      {/* About */}
      <Section id="about" style={{ background: "#fff" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
          <div>
            <span style={{ background: TEAL_LIGHT, color: TEAL_DARK, fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "6px 16px", borderRadius: 99 }}>About Us</span>
            <h2 style={{ fontSize: "clamp(24px, 3.5vw, 36px)", fontWeight: 800, color: NAVY, margin: "16px 0 20px", lineHeight: 1.2 }}>
              Haryana's Most Trusted Dental Care Center
            </h2>
            <p style={{ color: "#64748b", fontSize: 16, lineHeight: 1.8, marginBottom: 20 }}>
              Bharat Dental Clinic has been serving the Safidon and Jind district community with exceptional dental care for over 15 years. Our state-of-the-art facility combines cutting-edge technology with compassionate care to deliver outstanding results.
            </p>
            <p style={{ color: "#64748b", fontSize: 16, lineHeight: 1.8, marginBottom: 28 }}>
              Our mission is simple: deliver world-class dental treatment in a comfortable, hygienic, and welcoming environment — at prices that every family can afford. From routine cleanings to complex implant surgeries, we do it all under one roof.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[
                ["🏆", "Award-Winning Clinic"],
                ["🔬", "Advanced Technology"],
                ["💉", "Pain-Free Treatment"],
                ["❤️", "Patient-First Approach"],
              ].map(([icon, text]) => (
                <div key={text} style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 16px", background: SOFT, borderRadius: 12, fontSize: 14, fontWeight: 600, color: NAVY }}>
                  <span style={{ fontSize: 20 }}>{icon}</span> {text}
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: "grid", gap: 16 }}>
            <div style={{
              background: `linear-gradient(135deg, ${TEAL_LIGHT}, #e0f2fe)`,
              borderRadius: 24, padding: "40px 32px", textAlign: "center",
              border: `2px solid ${TEAL}33`,
            }}>
              <div style={{ fontSize: 56, marginBottom: 8 }}>🦷</div>
              <div style={{ fontWeight: 900, fontSize: 32, color: TEAL_DARK }}>15+ Years</div>
              <div style={{ color: "#64748b", fontWeight: 600 }}>Of Trusted Dental Care</div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[["10,000+", "Patients Treated"], ["5", "Specialist Doctors"], ["99%", "Satisfaction Rate"], ["12", "Treatment Types"]].map(([n, l]) => (
                <div key={l} style={{ background: "#fff", border: "2px solid #e2e8f0", borderRadius: 16, padding: "20px 16px", textAlign: "center" }}>
                  <div style={{ fontSize: 24, fontWeight: 900, color: TEAL_DARK }}>{n}</div>
                  <div style={{ fontSize: 12, color: "#94a3b8", fontWeight: 600, marginTop: 4 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Services */}
      <Section id="services" style={{ background: SOFT }}>
        <SectionHead tag="Our Services" title="Complete Dental Care Under One Roof" sub="From routine checkups to complex smile transformations — we offer the full spectrum of dental treatments." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
          {services.map(s => <ServiceCard key={s.title} {...s} />)}
        </div>
      </Section>

      {/* Why Choose Us */}
      <Section id="why" style={{ background: "#fff" }}>
        <SectionHead tag="Why Choose Us" title="The Bharat Dental Difference" sub="We combine expertise, empathy, and excellence to give you the best dental experience possible." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
          {[
            ["🩺", "Expert Doctors", "Our team includes MDS specialists, implantologists, and PGI-trained dentists with decades of combined experience."],
            ["🔬", "Advanced Technology", "We use digital X-rays, 3D scanning, laser dentistry, and the latest rotary instruments for precise, modern care."],
            ["💉", "Pain-Free Treatment", "Modern anesthetics and sedation options ensure your treatment is as comfortable and painless as possible."],
            ["💰", "Affordable Pricing", "World-class dental care shouldn't break the bank. We offer transparent, competitive pricing for all treatments."],
            ["🚨", "Emergency Support", "Dental emergencies don't wait for business hours. We provide emergency support, especially on Sundays."],
            ["🧼", "Hygiene & Safety", "Hospital-grade sterilization, disposable instruments, and strict infection control protocols for your safety."],
          ].map(([icon, title, desc]) => (
            <div key={title} style={{
              background: "#fff", border: "2px solid #e2e8f0", borderRadius: 20,
              padding: "28px 24px", transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = TEAL; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 12px 32px ${TEAL}22`; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "#e2e8f0"; e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
            >
              <div style={{ fontSize: 40, marginBottom: 16 }}>{icon}</div>
              <h3 style={{ fontSize: 17, fontWeight: 700, color: NAVY, margin: "0 0 10px" }}>{title}</h3>
              <p style={{ fontSize: 14, color: "#64748b", lineHeight: 1.7, margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Doctors */}
      <Section id="doctors" style={{ background: SOFT }}>
        <SectionHead tag="Our Doctors" title="Meet Our Expert Dental Team" sub="Our highly qualified specialists are committed to providing you with the best care in a gentle and professional manner." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20 }}>
          {doctors.map(d => <DoctorCard key={d.name} doc={d} />)}
        </div>
      </Section>

      {/* Before/After Slider */}
      <Section id="gallery" style={{ background: "#fff" }}>
        <SectionHead tag="Results" title="See the Transformation" sub="Our smile makeovers speak for themselves. Drag the slider to see before and after results." />

        <div style={{ maxWidth: 600, margin: "0 auto 48px", position: "relative" }}>
          <div style={{
            background: `linear-gradient(to right, #fef2f2 ${beforeAfter}%, ${TEAL_LIGHT} ${beforeAfter}%)`,
            borderRadius: 24, overflow: "hidden", height: 280, position: "relative",
            border: "3px solid #e2e8f0", display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: `${beforeAfter}%`, height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fef3c7" }}>
              <div style={{ textAlign: "center", pointerEvents: "none" }}>
                <div style={{ fontSize: 60 }}>😬</div>
                <div style={{ fontWeight: 700, color: "#92400e", marginTop: 8 }}>BEFORE</div>
                <div style={{ fontSize: 13, color: "#b45309" }}>Stained & Misaligned</div>
              </div>
            </div>
            <div style={{ position: "absolute", right: 0, top: 0, width: `${100 - beforeAfter}%`, height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: TEAL_LIGHT }}>
              <div style={{ textAlign: "center", pointerEvents: "none" }}>
                <div style={{ fontSize: 60 }}>😁</div>
                <div style={{ fontWeight: 700, color: TEAL_DARK, marginTop: 8 }}>AFTER</div>
                <div style={{ fontSize: 13, color: TEAL }}>Perfect Smile!</div>
              </div>
            </div>
            <div style={{ position: "absolute", left: `${beforeAfter}%`, top: 0, bottom: 0, width: 4, background: "#fff", transform: "translateX(-50%)", zIndex: 2 }} />
            <div style={{
              position: "absolute", left: `${beforeAfter}%`, top: "50%",
              transform: "translate(-50%, -50%)", width: 36, height: 36,
              background: "#fff", border: "3px solid " + TEAL, borderRadius: "50%", zIndex: 3,
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
              boxShadow: "0 4px 16px #0003", cursor: "ew-resize",
            }}>↔</div>
          </div>
          <input type="range" min={5} max={95} value={beforeAfter} onChange={e => setBeforeAfter(+e.target.value)}
            style={{ width: "100%", marginTop: 16, accentColor: TEAL }} />
          <div style={{ textAlign: "center", fontSize: 13, color: "#94a3b8", marginTop: 8 }}>Drag slider to compare Before & After</div>
        </div>

        {/* Gallery Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
          {[
            ["🏥", "Modern Clinic Interior", TEAL_LIGHT],
            ["🦷", "Advanced Equipment", "#e0f2fe"],
            ["😁", "Smile Makeover", "#fef3c7"],
            ["🔬", "Digital X-Ray Room", "#f0fdf4"],
            ["🛋️", "Patient Comfort Zone", "#fdf4ff"],
            ["🧼", "Sterilization Unit", "#fff7ed"],
          ].map(([icon, label, bg]) => (
            <div key={label} style={{
              background: bg, borderRadius: 16, height: 160, display: "flex",
              flexDirection: "column", alignItems: "center", justifyContent: "center",
              border: "2px solid #e2e8f0", transition: "transform 0.2s",
              cursor: "pointer",
            }}
              onMouseEnter={e => e.currentTarget.style.transform = "scale(1.03)"}
              onMouseLeave={e => e.currentTarget.style.transform = "none"}
            >
              <div style={{ fontSize: 48 }}>{icon}</div>
              <div style={{ fontSize: 13, color: "#475569", fontWeight: 600, marginTop: 8 }}>{label}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Section id="testimonials" style={{ background: SOFT }}>
        <SectionHead tag="Patient Reviews" title="What Our Patients Say" sub="Don't just take our word for it — hear from thousands of happy patients who trust Bharat Dental Clinic." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
          {testimonials.map(t => <TestimonialCard key={t.name} t={t} />)}
        </div>
        <div style={{ textAlign: "center", marginTop: 40 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 12, background: "#fff", padding: "20px 40px", borderRadius: 99, border: "2px solid #e2e8f0" }}>
            <span style={{ fontSize: 32, fontWeight: 900, color: TEAL }}>4.9</span>
            <div>
              <StarRating count={5} />
              <div style={{ fontSize: 12, color: "#94a3b8", fontWeight: 600, marginTop: 2 }}>Based on 500+ Google Reviews</div>
            </div>
          </div>
        </div>
      </Section>

      {/* Appointment */}
      <Section id="appointment" style={{ background: `linear-gradient(135deg, #0f172a, #134e4a)` }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }}>
          <div>
            <span style={{ background: "rgba(255,255,255,0.1)", color: "#5eead4", fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "6px 16px", borderRadius: 99 }}>Book Now</span>
            <h2 style={{ fontSize: "clamp(24px, 3.5vw, 36px)", fontWeight: 800, color: "#fff", margin: "16px 0 16px", lineHeight: 1.2 }}>
              Schedule Your Appointment Today
            </h2>
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
              Take the first step towards your perfect smile. Book a consultation and let our experts guide you through the best treatment plan.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                ["📍", "Near Makbra Peer, Rampura Road, Safidon, Distt. Jind (Haryana) 126112"],
                ["📞", "+91 9588752102"],
                ["📧", "Rohitmuanax@gmail.com"],
                ["⏰", "Mon–Sat: 9:00 AM – 6:00 PM | Sunday: On Call"],
              ].map(([icon, text]) => (
                <div key={text} style={{ display: "flex", alignItems: "flex-start", gap: 14, color: "rgba(255,255,255,0.85)", fontSize: 15 }}>
                  <span style={{ fontSize: 20, flexShrink: 0 }}>{icon}</span>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: "#fff", borderRadius: 24, padding: "36px 32px", boxShadow: "0 32px 80px #0006" }}>
            {submitted ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontSize: 64, marginBottom: 16 }}>✅</div>
                <h3 style={{ color: TEAL_DARK, fontWeight: 800, fontSize: 22, marginBottom: 8 }}>Appointment Request Sent!</h3>
                <p style={{ color: "#64748b", fontSize: 15 }}>We'll call you within 2 hours to confirm your appointment.</p>
              </div>
            ) : (
              <>
                <h3 style={{ fontSize: 20, fontWeight: 800, color: NAVY, marginBottom: 24, textAlign: "center" }}>Book an Appointment</h3>
                <div style={{ display: "grid", gap: 14 }}>
                  {[
                    { id: "name", label: "Full Name", type: "text", placeholder: "Your full name" },
                    { id: "phone", label: "Phone Number", type: "tel", placeholder: "+91 XXXXX XXXXX" },
                    { id: "email", label: "Email Address", type: "email", placeholder: "your@email.com" },
                    { id: "date", label: "Preferred Date", type: "date" },
                  ].map(f => (
                    <div key={f.id}>
                      <label style={{ fontSize: 13, fontWeight: 600, color: "#475569", display: "block", marginBottom: 6 }}>{f.label}</label>
                      <input
                        type={f.type} placeholder={f.placeholder} value={formData[f.id]}
                        onChange={e => setFormData({ ...formData, [f.id]: e.target.value })}
                        style={{
                          width: "100%", padding: "11px 14px", border: "2px solid #e2e8f0",
                          borderRadius: 10, fontSize: 14, outline: "none", boxSizing: "border-box",
                          fontFamily: "inherit", transition: "border-color 0.2s",
                        }}
                        onFocus={e => e.target.style.borderColor = TEAL}
                        onBlur={e => e.target.style.borderColor = "#e2e8f0"}
                      />
                    </div>
                  ))}
                  <div>
                    <label style={{ fontSize: 13, fontWeight: 600, color: "#475569", display: "block", marginBottom: 6 }}>Treatment Needed</label>
                    <select
                      value={formData.treatment}
                      onChange={e => setFormData({ ...formData, treatment: e.target.value })}
                      style={{
                        width: "100%", padding: "11px 14px", border: "2px solid #e2e8f0",
                        borderRadius: 10, fontSize: 14, outline: "none", background: "#fff",
                        fontFamily: "inherit",
                      }}
                    >
                      <option value="">Select treatment</option>
                      {services.map(s => <option key={s.title} value={s.title}>{s.title}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: 13, fontWeight: 600, color: "#475569", display: "block", marginBottom: 6 }}>Message (Optional)</label>
                    <textarea
                      placeholder="Any specific concerns or questions..." rows={3} value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      style={{
                        width: "100%", padding: "11px 14px", border: "2px solid #e2e8f0",
                        borderRadius: 10, fontSize: 14, outline: "none", resize: "vertical",
                        fontFamily: "inherit", boxSizing: "border-box",
                      }}
                      onFocus={e => e.target.style.borderColor = TEAL}
                      onBlur={e => e.target.style.borderColor = "#e2e8f0"}
                    />
                  </div>
                  <button
                    onClick={handleSubmit}
                    style={{
                      background: TEAL, color: "#fff", border: "none", padding: "14px",
                      borderRadius: 12, fontWeight: 700, fontSize: 16, cursor: "pointer",
                      boxShadow: `0 8px 24px ${TEAL}55`, transition: "all 0.2s",
                    }}
                    onMouseEnter={e => e.target.style.background = TEAL_DARK}
                    onMouseLeave={e => e.target.style.background = TEAL}
                  >📅 Request Appointment</button>
                </div>
              </>
            )}
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq" style={{ background: "#fff" }}>
        <SectionHead tag="FAQ" title="Frequently Asked Questions" sub="Have questions? We've got answers. Everything you need to know about our dental services." />
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          {faqs.map(f => <FAQItem key={f.q} q={f.q} a={f.a} />)}
        </div>
      </Section>

      {/* Contact / Map */}
      <Section id="contact" style={{ background: SOFT }}>
        <SectionHead tag="Contact Us" title="Find & Reach Us Easily" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "start" }}>
          <div>
            <div style={{ background: "#fff", borderRadius: 20, padding: "28px 24px", border: "2px solid #e2e8f0", marginBottom: 20 }}>
              <h3 style={{ fontSize: 18, fontWeight: 800, color: NAVY, marginBottom: 20 }}>Clinic Information</h3>
              {[
                ["📍", "Address", "Near Makbra Peer, Rampura Road, Safidon, Distt. Jind (Haryana) 126112"],
                ["📞", "Phone", "+91 9588752102"],
                ["📧", "Email", "Rohitmuanax@gmail.com"],
                ["⏰", "Hours", "Mon–Sat: 9:00 AM – 6:00 PM\nSunday: On Call (Emergencies)"],
              ].map(([icon, label, val]) => (
                <div key={label} style={{ display: "flex", gap: 14, marginBottom: 20 }}>
                  <div style={{
                    width: 44, height: 44, background: TEAL_LIGHT, borderRadius: 12,
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0,
                  }}>{icon}</div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 2 }}>{label}</div>
                    <div style={{ fontSize: 14, color: NAVY, fontWeight: 500, whiteSpace: "pre-line" }}>{val}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <a href="https://wa.me/919588752102" target="_blank" rel="noreferrer"
                style={{ flex: 1, background: "#25d366", color: "#fff", borderRadius: 12, padding: "14px 12px", textAlign: "center", fontWeight: 700, textDecoration: "none", fontSize: 14 }}>
                💬 WhatsApp
              </a>
              <a href="tel:9588752102"
                style={{ flex: 1, background: TEAL, color: "#fff", borderRadius: 12, padding: "14px 12px", textAlign: "center", fontWeight: 700, textDecoration: "none", fontSize: 14 }}>
                📞 Call Now
              </a>
            </div>
          </div>
          <div style={{ background: "#e2e8f0", borderRadius: 20, overflow: "hidden", height: 400, display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid #e2e8f0", flexDirection: "column", gap: 16 }}>
            <div style={{ fontSize: 64 }}>🗺️</div>
            <div style={{ textAlign: "center", padding: "0 24px" }}>
              <div style={{ fontWeight: 700, color: NAVY, marginBottom: 8 }}>Bharat Dental Clinic</div>
              <div style={{ fontSize: 13, color: "#64748b", marginBottom: 16 }}>Near Makbra Peer, Rampura Road, Safidon, Jind</div>
              <a
                href="https://maps.google.com/?q=Bharat+Dental+Clinic+Safidon+Jind+Haryana"
                target="_blank" rel="noreferrer"
                style={{ background: TEAL, color: "#fff", padding: "12px 24px", borderRadius: 99, fontWeight: 700, fontSize: 14, textDecoration: "none" }}
              >
                📍 Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer style={{ background: NAVY, color: "rgba(255,255,255,0.7)", padding: "60px 20px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 48 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ fontSize: 32 }}>🦷</div>
                <div>
                  <div style={{ fontWeight: 900, fontSize: 18, color: "#fff" }}>BHARAT DENTAL CLINIC</div>
                  <div style={{ fontSize: 11, color: TEAL, fontWeight: 600 }}>Safidon, Jind, Haryana</div>
                </div>
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.8, maxWidth: 280 }}>
                Premium dental care with cutting-edge technology and a team of expert specialists. Your smile is our mission.
              </p>
              <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
                {["📘", "📸", "▶️", "🐦"].map((icon, i) => (
                  <div key={i} style={{ width: 36, height: 36, background: "rgba(255,255,255,0.08)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 16 }}>{icon}</div>
                ))}
              </div>
            </div>
            {[
              { title: "Quick Links", links: ["About Us", "Services", "Our Doctors", "Gallery", "Testimonials", "Contact"] },
              { title: "Services", links: ["Root Canal", "Implants", "Braces", "Veneers", "Whitening", "Pediatric"] },
              { title: "Contact", links: ["📞 +91 9588752102", "📧 Rohitmuanax@gmail.com", "📍 Safidon, Jind", "⏰ 9AM–6PM (Mon–Sat)", "🚨 Sunday: On Call"] },
            ].map(col => (
              <div key={col.title}>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: 14, marginBottom: 16, textTransform: "uppercase", letterSpacing: "0.08em" }}>{col.title}</div>
                {col.links.map(l => (
                  <div key={l} style={{ fontSize: 14, marginBottom: 10, cursor: "pointer" }}
                    onMouseEnter={e => e.target.style.color = "#5eead4"}
                    onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.7)"}
                  >{l}</div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
            <div style={{ fontSize: 13 }}>© 2025 Bharat Dental Clinic. All rights reserved. | Not for Medico Legal Purpose</div>
            <div style={{ fontSize: 13 }}>Designed with ❤️ for better smiles</div>
          </div>
        </div>
      </footer>

      <style>{`
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </div>
  );
}
