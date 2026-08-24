"use client";
import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icons";

export default function LandingPage() {
  return (
    <div>
      {/* ═══════ NAV ═══════ */}
      <nav className="glass-nav">
        <div
          className="container"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "12px 24px",
          }}
        >
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Image src="/logo.png" alt="Arayé" width={40} height={40} />
            <span
              style={{
                fontFamily: "Poppins, sans-serif",
                fontWeight: 800,
                fontSize: "1.2rem",
                color: "var(--azul)",
              }}
            >
              ARAYÉ
            </span>
          </Link>
          <div className="nav-desktop-buttons" style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <a href="#contacto" className="btn btn-secondary btn-sm">
              Contacto
            </a>
            <Link href="/login" className="btn btn-primary btn-sm">
              Acceso equipo
            </Link>
          </div>
        </div>
      </nav>

      {/* ═══════ HERO ═══════ */}
      <section className="hero" style={{ backgroundImage: "url(/background.png)", backgroundSize: "cover" }}>
        {/* Sparks / embers effect */}
        <div style={{ position: "absolute", inset: 0, zIndex: 1, overflow: "hidden", pointerEvents: "none" }}>
          {Array.from({ length: 18 }).map((_, i) => {
            const colors = ["#EC9F28", "#D45225", "#EC9F28", "#1D6B4F", "#fff"];
            const size = 3 + Math.random() * 5;
            const left = 5 + Math.random() * 90;
            const delay = Math.random() * 8;
            const duration = 6 + Math.random() * 6;
            const drift = -40 + Math.random() * 80;
            const color = colors[i % colors.length];
            return (
              <span
                key={i}
                style={{
                  position: "absolute",
                  bottom: -10,
                  left: `${left}%`,
                  width: size,
                  height: size,
                  borderRadius: "50%",
                  background: color,
                  boxShadow: `0 0 ${size * 2}px ${color}`,
                  opacity: 0,
                  animation: `spark ${duration}s ease-out ${delay}s infinite`,
                  ["--drift"]: `${drift}px`,
                }}
              />
            );
          })}
        </div>

        <div className="hero-content">
          <Image
            src="/logo.png"
            alt="Arayé"
            width={160}
            height={160}
            style={{ margin: "0 auto 24px", display: "block", filter: "drop-shadow(0 8px 32px rgba(0,0,0,0.3))" }}
            priority
          />
          <h1
            style={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 900,
              fontSize: "clamp(2rem, 5vw, 3.2rem)",
              color: "#fff",
              lineHeight: 1.15,
              maxWidth: 650,
              margin: "0 auto 16px",
            }}
          >
            Llevamos la energía del tambor{" "}
            <span style={{ color: "var(--amarillo)" }}>a tu evento</span>
          </h1>
          <p
            style={{
              fontSize: "1.1rem",
              color: "rgba(255,255,255,0.75)",
              maxWidth: 520,
              margin: "0 auto 40px",
              lineHeight: 1.7,
            }}
          >
            Shows de percusión afrobrasilera a medida. Samba reggae, axé y toda la
            vibra del carnaval para casamientos, cumpleaños, eventos corporativos y
            más.
          </p>
          <div className="hero-buttons" style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="https://wa.me/5491123962269" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ fontSize: 17, padding: "16px 36px" }}>
              Contratanos
            </a>
            <a href="#como-funciona" className="btn btn-secondary" style={{ fontSize: 17, padding: "16px 36px", borderColor: "rgba(255,255,255,0.3)", color: "#fff" }}>
              Cómo funciona
            </a>
          </div>
        </div>
      </section>

      {/* ═══════ SERVICIOS ═══════ */}
      <section className="section" style={{ background: "rgba(255,255,255,0.5)" }}>
        <div className="container">
          <h2 className="section-title">Un show para cada ocasión</h2>
          <div className="section-bar" style={{ background: "var(--naranja)" }} />

          <div
            className="services-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 24,
              maxWidth: 960,
              margin: "0 auto",
            }}
          >
            {[
              {
                icon: "star",
                title: "Casamientos",
                desc: "Recibí a tus invitados con la energía del samba reggae. Un momento único que nadie olvida.",
                color: "var(--naranja)",
                bg: "var(--naranja-light)",
              },
              {
                icon: "zap",
                title: "Cumpleaños & Fiestas",
                desc: "Dale a tu fiesta un show que levante a todos. Armamos la formación perfecta para tu espacio.",
                color: "var(--verde)",
                bg: "var(--verde-light)",
              },
              {
                icon: "award",
                title: "Corporativos",
                desc: "Team building, inauguraciones, lanzamientos. Percusión que genera impacto y conexión.",
                color: "var(--amarillo)",
                bg: "var(--amarillo-light)",
              },
              {
                icon: "music",
                title: "Festivales & Desfiles",
                desc: "Con la experiencia de los mejores blocos de Buenos Aires. Llevamos el carnaval a la calle.",
                color: "var(--azul)",
                bg: "#e4e8eb",
              },
            ].map((s, i) => (
              <div
                key={i}
                className="card card-hover"
                style={{ borderTop: `4px solid ${s.color}`, padding: 28, textAlign: "center" }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "14px 14px 14px 5px",
                    background: s.bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 16px",
                  }}
                >
                  <Icon name={s.icon} size={26} color={s.color} />
                </div>
                <h3 style={{ fontWeight: 700, fontSize: "1.1rem", marginBottom: 8 }}>{s.title}</h3>
                <p style={{ color: "var(--gris)", lineHeight: 1.6, fontSize: "0.9rem" }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ CÓMO FUNCIONA ═══════ */}
      <section id="como-funciona" className="section">
        <div className="container">
          <h2 className="section-title">Cómo funciona</h2>
          <div className="section-bar" style={{ background: "var(--verde)" }} />

          <div className="pasos-grid">
            {[
              {
                num: "1",
                title: "Contanos tu evento",
                desc: "Escribinos por WhatsApp o Instagram y contanos qué tenés en mente: tipo de evento, fecha, lugar y cantidad de personas.",
                color: "var(--verde)",
              },
              {
                num: "2",
                title: "Armamos tu show",
                desc: "Diseñamos una formación de percusión a medida: elegimos los tambores, la cantidad de músicos y el repertorio ideal para tu evento.",
                color: "var(--naranja)",
              },
              {
                num: "3",
                title: "¡Que suene!",
                desc: "Llegamos, tocamos y la rompemos. Vos disfrutá con tus invitados mientras la energía del axé hace el resto.",
                color: "var(--amarillo)",
              },
            ].map((p, i) => (
              <div key={i} className="paso">
                <div className="paso-num" style={{ background: p.color }}>
                  {p.num}
                </div>
                <h3 style={{ fontWeight: 700, fontSize: "1.05rem", marginBottom: 8 }}>{p.title}</h3>
                <p style={{ color: "var(--gris)", lineHeight: 1.6, fontSize: "0.9rem", maxWidth: 280, margin: "0 auto" }}>
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ CONTACTO ═══════ */}
      <section
        id="contacto"
        className="section"
        style={{ background: "rgba(255,255,255,0.5)" }}
      >
        <div className="container" style={{ textAlign: "center" }}>
          <h2 className="section-title">Contactanos</h2>
          <div className="section-bar" style={{ background: "var(--amarillo)" }} />
          <p
            style={{
              color: "var(--gris)",
              maxWidth: 480,
              margin: "0 auto 36px",
              lineHeight: 1.7,
            }}
          >
            ¿Querés sumar percusión afrobrasilera a tu evento?
            Escribinos y te armamos una propuesta a medida.
          </p>
          <div className="contact-buttons" style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href="https://wa.me/5491123962269"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              style={{ fontSize: 16, padding: "14px 28px" }}
            >
              <Icon name="phone" size={20} color="#fff" />
              Diego
            </a>
            <a
              href="https://wa.me/5491144490899"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              style={{ fontSize: 16, padding: "14px 28px" }}
            >
              <Icon name="phone" size={20} color="#fff" />
              Matías
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-instagram"
              style={{ fontSize: 16, padding: "14px 28px" }}
            >
              <Icon name="instagram" size={20} color="#fff" />
              Instagram
            </a>
          </div>
        </div>
      </section>

      {/* ═══════ FOOTER ═══════ */}
      <footer className="footer">
        <div style={{ marginBottom: 8 }}>© 2026 Arayé — Percusión & Festividad Afrobrasilera</div>
        <Link href="/login" style={{ fontSize: 12 }}>
          Acceso equipo
        </Link>
      </footer>
    </div>
  );
}
