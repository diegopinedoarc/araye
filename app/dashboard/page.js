"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/lib/AuthContext";
import { useToast } from "@/components/Toast";
import Icon from "@/components/Icons";
import { DRUM_LINES } from "@/lib/constants";
import { getEventsForPerc } from "@/lib/firestore";

export default function DashboardPage() {
  const { user, userData, loading: authLoading, logout } = useAuth();
  const { showToast } = useToast();
  const router = useRouter();
  const [events, setEvents] = useState([]);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (!user) return;
    loadEvents();
  }, [user]);

  const loadEvents = async () => {
    setLoadingData(true);
    try {
      const evts = await getEventsForPerc(user.uid);
      setEvents(evts);
    } catch (err) {
      console.error(err);
    }
    setLoadingData(false);
  };

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  if (authLoading || !user) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <p style={{ color: "var(--gris)" }}>Cargando...</p>
      </div>
    );
  }

  return (
    <div>
      {/* NAV */}
      <nav className="glass-nav">
        <div
          className="container"
          style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 24px" }}
        >
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Image src="/logo.png" alt="Arayé" width={36} height={36} />
            <span style={{ fontFamily: "Poppins", fontWeight: 800, fontSize: "1.1rem", color: "var(--azul)" }}>
              ARAYÉ
            </span>
          </Link>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div className="dash-nav-info" style={{ textAlign: "right" }}>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{userData?.name || user.email}</div>
              <div style={{ color: "var(--gris)", fontSize: 12 }}>Percusionista</div>
            </div>
            <div className="avatar">
              {(userData?.name || user.email || "?").charAt(0).toUpperCase()}
            </div>
            <button className="btn btn-secondary btn-sm btn-no-diamond" onClick={handleLogout}>
              <Icon name="logOut" size={16} /> Salir
            </button>
          </div>
        </div>
      </nav>

      {/* CONTENT */}
      <main className="admin-main" style={{ padding: 32, maxWidth: 900, margin: "0 auto" }}>
        <h1 style={{ fontWeight: 800, fontSize: "1.8rem", marginBottom: 4 }}>Mis Eventos</h1>
        <p style={{ color: "var(--gris)", fontSize: 14, marginBottom: 32 }}>
          Eventos a los que fuiste asignado
        </p>

        {loadingData ? (
          <p style={{ color: "var(--gris)" }}>Cargando eventos...</p>
        ) : events.length === 0 ? (
          <div className="card" style={{ textAlign: "center", padding: 64 }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🎶</div>
            <h3 style={{ fontWeight: 700 }}>Sin eventos asignados</h3>
            <p style={{ color: "var(--gris)", marginTop: 8 }}>
              Cuando un administrador te asigne a un evento, aparecerá acá.
            </p>
          </div>
        ) : (
          <div style={{ display: "grid", gap: 16 }}>
            {events.map((evt) => {
              const myRole = (evt.assignments || {})[user.uid];
              const dl = DRUM_LINES.find((d) => d.key === myRole);
              return (
                <div key={evt.id} className="card card-accent-naranja">
                  <div className="perc-event-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                    <div>
                      <h3 style={{ fontWeight: 700, fontSize: "1.1rem", marginBottom: 6 }}>{evt.title}</h3>
                      <span className="badge badge-naranja">{evt.type}</span>
                    </div>
                    {dl && (
                      <div
                        className="card"
                        style={{
                          padding: "10px 18px",
                          textAlign: "center",
                          background: "var(--verde-light)",
                          boxShadow: "3px 4px 0 rgba(29,107,79,0.12)",
                        }}
                      >
                        <div style={{ fontWeight: 800, fontSize: 14, color: "var(--verde)" }}>{dl.label}</div>
                        <div style={{ fontSize: 11, color: "var(--gris)", marginTop: 2 }}>Tu rol</div>
                      </div>
                    )}
                  </div>
                  <div className="event-meta">
                    <span><Icon name="calendar" size={16} /> {evt.date}</span>
                    <span><Icon name="mapPin" size={16} /> {evt.location}</span>
                    <span><Icon name="clock" size={16} /> {evt.startTime} — {evt.endTime}</span>
                  </div>
                  {evt.hasRehearsal && (
                    <div
                      className="badge badge-verde"
                      style={{ marginTop: 14, padding: "8px 14px", fontSize: 13 }}
                    >
                      🎵 Ensayo: {evt.rehearsalDate} — {evt.rehearsalTime}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
