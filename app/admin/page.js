"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/lib/AuthContext";
import { useToast } from "@/components/Toast";
import Icon from "@/components/Icons";
import { DRUM_LINES, EVENT_TYPES } from "@/lib/constants";
import {
  getEvents,
  createEvent,
  updateEvent,
  deleteEvent as deleteEventFn,
  getAllUsers,
  assignPercToEvent,
} from "@/lib/firestore";

export default function AdminPage() {
  const { user, userData, loading: authLoading, logout } = useAuth();
  const { showToast } = useToast();
  const router = useRouter();

  const [tab, setTab] = useState("events");
  const [events, setEvents] = useState([]);
  const [percs, setPercs] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [view, setView] = useState("list"); // list | form | assign
  const [editEvent, setEditEvent] = useState(null);
  const [assignEvent, setAssignEvent] = useState(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (!user) return;
    loadData();
  }, [user]);

  const loadData = async () => {
    setLoadingData(true);
    try {
      const [evts, prs] = await Promise.all([getEvents(), getAllUsers()]);
      setEvents(evts);
      setPercs(prs);
    } catch (err) {
      console.error(err);
    }
    setLoadingData(false);
  };

  const blankEvent = () => ({
    title: "",
    date: "",
    location: "",
    startTime: "",
    endTime: "",
    type: "Casamiento",
    formation: { repique: 0, surdo_medio: 0, fondo: 0, timbal: 0, redoblante: 0 },
    hasRehearsal: false,
    rehearsalDate: "",
    rehearsalTime: "",
    status: "activo",
  });

  const handleSaveEvent = async (formData) => {
    try {
      if (editEvent?.id) {
        await updateEvent(editEvent.id, formData);
        showToast("Evento actualizado");
      } else {
        await createEvent(formData);
        showToast("Evento creado");
      }
      await loadData();
      setView("list");
      setEditEvent(null);
    } catch (err) {
      showToast("Error al guardar", "error");
    }
  };

  const handleDeleteEvent = async (id) => {
    if (!confirm("¿Eliminar este evento?")) return;
    try {
      await deleteEventFn(id);
      showToast("Evento eliminado");
      await loadData();
    } catch (err) {
      showToast("Error al eliminar", "error");
    }
  };

  const handleAssign = async (percUid, drumLine) => {
    if (!assignEvent) return;
    try {
      await assignPercToEvent(assignEvent.id, percUid, drumLine);
      // Update local state
      setAssignEvent((prev) => {
        const a = { ...(prev.assignments || {}) };
        if (drumLine) a[percUid] = drumLine;
        else delete a[percUid];
        return { ...prev, assignments: a };
      });
      setEvents((prev) =>
        prev.map((e) => {
          if (e.id !== assignEvent.id) return e;
          const a = { ...(e.assignments || {}) };
          if (drumLine) a[percUid] = drumLine;
          else delete a[percUid];
          return { ...e, assignments: a };
        })
      );
    } catch (err) {
      showToast("Error al asignar", "error");
    }
  };

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  const totalFormation = (f) => Object.values(f || {}).reduce((a, b) => a + b, 0);

  if (authLoading || !user) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <p style={{ color: "var(--gris)" }}>Cargando...</p>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* ═══════ SIDEBAR (desktop) ═══════ */}
      <aside className="sidebar">
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 32 }}>
          <Image src="/logo.png" alt="Arayé" width={36} height={36} />
          <span style={{ fontFamily: "Poppins", fontWeight: 800, fontSize: "1.1rem", color: "#fff" }}>
            ARAYÉ
          </span>
        </Link>

        <div
          style={{
            padding: 12,
            borderRadius: 10,
            background: "rgba(255,255,255,0.08)",
            marginBottom: 28,
            fontSize: 13,
          }}
        >
          <div style={{ fontWeight: 700, color: "#fff" }}>{userData?.name || user.email}</div>
          <div style={{ opacity: 0.6, fontSize: 11, marginTop: 2 }}>
            {userData?.role === "admin" ? "Administrador" : "Percusionista"}
          </div>
        </div>

        <button
          className={`sidebar-link ${tab === "events" ? "active" : ""}`}
          onClick={() => { setTab("events"); setView("list"); setAssignEvent(null); }}
        >
          <Icon name="calendar" size={18} /> Eventos
        </button>
        <button
          className={`sidebar-link ${tab === "percs" ? "active" : ""}`}
          onClick={() => { setTab("percs"); setView("list"); setAssignEvent(null); }}
        >
          <Icon name="users" size={18} /> Percusionistas
        </button>
        <button
          className={`sidebar-link ${tab === "myevents" ? "active" : ""}`}
          onClick={() => { setTab("myevents"); setView("list"); setAssignEvent(null); }}
        >
          <Icon name="music" size={18} /> Mis Eventos
        </button>

        <div style={{ flex: 1 }} />

        <Link href="/" className="sidebar-link">
          <Icon name="home" size={18} /> Ver Landing
        </Link>
        <button className="sidebar-link" style={{ opacity: 0.6 }} onClick={handleLogout}>
          <Icon name="logOut" size={18} /> Cerrar sesión
        </button>
      </aside>

      {/* ═══════ MOBILE BOTTOM NAV ═══════ */}
      <nav className="mobile-bottom-nav">
        <button className={tab === "events" ? "active" : ""} onClick={() => { setTab("events"); setView("list"); setAssignEvent(null); }}>
          <Icon name="calendar" size={22} color="currentColor" />
          Eventos
        </button>
        <button className={tab === "percs" ? "active" : ""} onClick={() => { setTab("percs"); setView("list"); setAssignEvent(null); }}>
          <Icon name="users" size={22} color="currentColor" />
          Equipo
        </button>
        <button className={tab === "myevents" ? "active" : ""} onClick={() => { setTab("myevents"); setView("list"); setAssignEvent(null); }}>
          <Icon name="music" size={22} color="currentColor" />
          Mis Eventos
        </button>
        <button onClick={handleLogout}>
          <Icon name="logOut" size={22} color="currentColor" />
          Salir
        </button>
      </nav>

      {/* ═══════ MAIN ═══════ */}
      <main className="admin-main" style={{ flex: 1, padding: 32, overflowY: "auto", maxHeight: "100vh" }}>
        {/* EVENTS TAB */}
        {tab === "events" && view === "list" && (
          <div>
            <div className="event-list-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
              <div>
                <h1 className="page-title" style={{ fontWeight: 800, fontSize: "1.8rem", marginBottom: 4 }}>Eventos</h1>
                <p style={{ color: "var(--gris)", fontSize: 14 }}>
                  {events.length} evento{events.length !== 1 ? "s" : ""}
                </p>
              </div>
              <button
                className="btn btn-primary"
                onClick={() => { setEditEvent(blankEvent()); setView("form"); }}
              >
                <Icon name="plus" size={18} color="#fff" /> Nuevo Evento
              </button>
            </div>

            {loadingData ? (
              <p style={{ color: "var(--gris)" }}>Cargando eventos...</p>
            ) : events.length === 0 ? (
              <div className="card" style={{ textAlign: "center", padding: 64 }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>📅</div>
                <h3 style={{ fontWeight: 700 }}>Sin eventos todavía</h3>
                <p style={{ color: "var(--gris)", marginTop: 8 }}>Creá tu primer evento para empezar a organizar.</p>
              </div>
            ) : (
              <div style={{ display: "grid", gap: 16 }}>
                {events.map((evt) => {
                  const assigned = Object.keys(evt.assignments || {}).length;
                  const needed = totalFormation(evt.formation);
                  return (
                    <div key={evt.id} className="card card-accent-naranja event-card-mobile" style={{ display: "flex", gap: 20 }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                          <h3 style={{ fontWeight: 700, fontSize: "1.1rem" }}>{evt.title}</h3>
                          <span className="badge badge-verde">{evt.type}</span>
                        </div>
                        <div className="event-meta">
                          <span><Icon name="calendar" size={15} /> {evt.date}</span>
                          <span><Icon name="mapPin" size={15} /> {evt.location}</span>
                          <span><Icon name="clock" size={15} /> {evt.startTime} — {evt.endTime}</span>
                          <span><Icon name="users" size={15} /> {assigned}/{needed}</span>
                        </div>
                        {evt.hasRehearsal && (
                          <div className="badge badge-verde" style={{ marginTop: 10 }}>
                            🎵 Ensayo: {evt.rehearsalDate} — {evt.rehearsalTime}
                          </div>
                        )}
                        <div style={{ display: "flex", gap: 6, marginTop: 10, flexWrap: "wrap" }}>
                          {DRUM_LINES.map(
                            (d) =>
                              (evt.formation?.[d.key] || 0) > 0 && (
                                <span key={d.key} className="badge badge-amarillo">
                                  {d.label}: {evt.formation[d.key]}
                                </span>
                              )
                          )}
                        </div>
                        {/* Asignados por instrumento */}
                        {Object.keys(evt.assignments || {}).length > 0 && (
                          <div style={{ marginTop: 14, padding: 14, background: "rgba(29,107,79,0.04)", borderRadius: "12px 12px 12px 4px" }}>
                            <div style={{ fontWeight: 700, fontSize: 12, color: "var(--gris)", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                              Asignados
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                              {DRUM_LINES.map((d) => {
                                const assignedPercs = Object.entries(evt.assignments || {})
                                  .filter(([, role]) => role === d.key)
                                  .map(([uid]) => percs.find((p) => p.uid === uid))
                                  .filter(Boolean);
                                if (assignedPercs.length === 0) return null;
                                const needed = evt.formation?.[d.key] || 0;
                                const full = assignedPercs.length >= needed;
                                return (
                                  <div key={d.key} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
                                    <span className={`badge ${full ? "badge-verde" : "badge-naranja"}`} style={{ minWidth: 90 }}>
                                      {d.label} {assignedPercs.length}/{needed}
                                    </span>
                                    <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                                      {assignedPercs.map((p) => (
                                        <span key={p.uid} style={{
                                          padding: "3px 10px",
                                          borderRadius: "8px 8px 8px 3px",
                                          background: "var(--blanco)",
                                          border: "1px solid var(--borde)",
                                          fontSize: 12,
                                          fontWeight: 600,
                                          color: "var(--azul)",
                                        }}>
                                          {p.name || p.email}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="event-card-actions" style={{ display: "flex", flexDirection: "column", gap: 8, flexShrink: 0 }}>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => { setAssignEvent(evt); setView("assign"); }}
                        >
                          <Icon name="users" size={14} color="#fff" /> Asignar
                        </button>
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => { setEditEvent({ ...evt }); setView("form"); }}
                        >
                          <Icon name="edit" size={14} /> Editar
                        </button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDeleteEvent(evt.id)}>
                          <Icon name="trash" size={14} color="#fff" /> Borrar
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* EVENT FORM */}
        {tab === "events" && view === "form" && editEvent && (
          <EventForm
            event={editEvent}
            onSave={handleSaveEvent}
            onCancel={() => { setView("list"); setEditEvent(null); }}
          />
        )}

        {/* ASSIGNMENT VIEW */}
        {tab === "events" && view === "assign" && assignEvent && (
          <AssignmentView
            event={assignEvent}
            percusionistas={percs}
            onAssign={handleAssign}
            onBack={() => { setView("list"); setAssignEvent(null); }}
          />
        )}

        {/* PERCUSIONISTAS TAB */}
        {tab === "percs" && (
          <div>
            <h1 style={{ fontWeight: 800, fontSize: "1.8rem", marginBottom: 4 }}>Percusionistas</h1>
            <p style={{ color: "var(--gris)", fontSize: 14, marginBottom: 28 }}>
              {percs.length} registrados
            </p>
            {loadingData ? (
              <p style={{ color: "var(--gris)" }}>Cargando...</p>
            ) : (
              <div className="percs-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
                {percs.map((p) => {
                  const dl = DRUM_LINES.find((d) => d.key === p.instrument);
                  return (
                    <div key={p.uid} className="card card-hover" style={{ display: "flex", gap: 14, alignItems: "center" }}>
                      <div className="avatar">{(p.name || p.email || "?").charAt(0).toUpperCase()}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: 15 }}>{p.name || "Sin nombre"}</div>
                        <div style={{ color: "var(--gris)", fontSize: 13 }}>{p.email}</div>
                        {dl && <span className="badge badge-verde" style={{ marginTop: 4 }}>{dl.label}</span>}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* MIS EVENTOS TAB */}
        {tab === "myevents" && (
          <div>
            <h1 style={{ fontWeight: 800, fontSize: "1.8rem", marginBottom: 4 }}>Mis Eventos</h1>
            <p style={{ color: "var(--gris)", fontSize: 14, marginBottom: 28 }}>
              Eventos donde estás asignado como percusionista
            </p>
            {(() => {
              const myEvents = events.filter((e) => e.assignments && e.assignments[user.uid]);
              if (loadingData) return <p style={{ color: "var(--gris)" }}>Cargando...</p>;
              if (myEvents.length === 0) return (
                <div className="card" style={{ textAlign: "center", padding: 64 }}>
                  <div style={{ fontSize: 48, marginBottom: 16 }}>🎶</div>
                  <h3 style={{ fontWeight: 700 }}>Sin eventos asignados</h3>
                  <p style={{ color: "var(--gris)", marginTop: 8 }}>
                    Cuando te asignen a un evento, aparecerá acá.
                  </p>
                </div>
              );
              return (
                <div style={{ display: "grid", gap: 16 }}>
                  {myEvents.map((evt) => {
                    const myRole = evt.assignments[user.uid];
                    const dl = DRUM_LINES.find((d) => d.key === myRole);
                    return (
                      <div key={evt.id} className="card card-accent-naranja">
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                          <div>
                            <h3 style={{ fontWeight: 700, fontSize: "1.1rem", marginBottom: 6 }}>{evt.title}</h3>
                            <span className="badge badge-naranja">{evt.type}</span>
                          </div>
                          {dl && (
                            <div className="card" style={{ padding: "10px 18px", textAlign: "center", background: "var(--verde-light)", boxShadow: "3px 4px 0 rgba(29,107,79,0.12)" }}>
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
                          <div className="badge badge-verde" style={{ marginTop: 14, padding: "8px 14px", fontSize: 13 }}>
                            🎵 Ensayo: {evt.rehearsalDate} — {evt.rehearsalTime}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })()}
          </div>
        )}
      </main>
    </div>
  );
}

// ─── EVENT FORM ──────────────────────────────────────────────
function EventForm({ event, onSave, onCancel }) {
  const [form, setForm] = useState(event);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const setF = (k, v) =>
    setForm((f) => ({ ...f, formation: { ...f.formation, [k]: Math.max(0, parseInt(v) || 0) } }));
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.date || !form.location) return;
    setSaving(true);
    const { id, assignments, ...data } = form;
    await onSave(data);
    setSaving(false);
  };

  return (
    <div>
      <button className="btn btn-secondary btn-sm" onClick={onCancel} style={{ marginBottom: 20 }}>
        <Icon name="arrowLeft" size={16} /> Volver
      </button>
      <h1 style={{ fontWeight: 800, fontSize: "1.8rem", marginBottom: 28 }}>
        {event.id ? "Editar Evento" : "Nuevo Evento"}
      </h1>

      <form onSubmit={handleSubmit}>
        <div className="card" style={{ maxWidth: 700 }}>
          <div style={{ display: "grid", gap: 20 }}>
            <div>
              <label className="label">Nombre del evento *</label>
              <input className="input" placeholder="Ej: Casamiento Martínez-López" value={form.title} onChange={(e) => set("title", e.target.value)} required />
            </div>

            <div className="form-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div>
                <label className="label">Fecha *</label>
                <input className="input" type="date" value={form.date} onChange={(e) => set("date", e.target.value)} required />
              </div>
              <div>
                <label className="label">Tipo de evento</label>
                <select className="input input-select" value={form.type} onChange={(e) => set("type", e.target.value)}>
                  {EVENT_TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="label">Ubicación *</label>
              <input className="input" placeholder="Ej: Salón Puerto Madero, CABA" value={form.location} onChange={(e) => set("location", e.target.value)} required />
            </div>

            <div className="form-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div>
                <label className="label">Hora inicio</label>
                <input className="input" type="time" value={form.startTime} onChange={(e) => set("startTime", e.target.value)} />
              </div>
              <div>
                <label className="label">Hora fin</label>
                <input className="input" type="time" value={form.endTime} onChange={(e) => set("endTime", e.target.value)} />
              </div>
            </div>

            {/* FORMATION */}
            <div>
              <label className="label" style={{ fontSize: 15, marginBottom: 14, fontFamily: "Poppins" }}>
                Formación
              </label>
              <div className="formation-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(155px, 1fr))", gap: 12 }}>
                {DRUM_LINES.map((d) => (
                  <div
                    key={d.key}
                    className="card"
                    style={{
                      padding: 14,
                      boxShadow: form.formation[d.key] > 0 ? "3px 4px 0 rgba(29,107,79,0.15)" : "3px 4px 0 rgba(41,56,69,0.06)",
                      background: form.formation[d.key] > 0 ? "var(--verde-light)" : "#fff",
                      borderColor: form.formation[d.key] > 0 ? "rgba(29,107,79,0.2)" : "rgba(0,0,0,0.06)",
                    }}
                  >
                    <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 10, color: "var(--azul)" }}>
                      {d.label}
                    </div>
                    <div className="formation-counter">
                      <button type="button" className="minus" onClick={() => setF(d.key, form.formation[d.key] - 1)}>
                        −
                      </button>
                      <input value={form.formation[d.key]} onChange={(e) => setF(d.key, e.target.value)} />
                      <button type="button" className="plus" onClick={() => setF(d.key, form.formation[d.key] + 1)}>
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <p style={{ marginTop: 10, fontSize: 14, color: "var(--gris)" }}>
                Total: <strong>{Object.values(form.formation).reduce((a, b) => a + b, 0)}</strong> percusionistas
              </p>
            </div>

            {/* REHEARSAL */}
            <div
              className="card"
              style={{
                padding: 16,
                background: form.hasRehearsal ? "var(--verde-light)" : "#fafafa",
                boxShadow: form.hasRehearsal ? "3px 4px 0 rgba(29,107,79,0.12)" : "none",
              }}
            >
              <label className="checkbox-label">
                <input type="checkbox" checked={form.hasRehearsal} onChange={(e) => set("hasRehearsal", e.target.checked)} />
                Incluye ensayo previo
              </label>
              {form.hasRehearsal && (
                <div className="form-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 14 }}>
                  <div>
                    <label className="label">Fecha ensayo</label>
                    <input className="input" type="date" value={form.rehearsalDate} onChange={(e) => set("rehearsalDate", e.target.value)} />
                  </div>
                  <div>
                    <label className="label">Hora ensayo</label>
                    <input className="input" type="time" value={form.rehearsalTime} onChange={(e) => set("rehearsalTime", e.target.value)} />
                  </div>
                </div>
              )}
            </div>

            <div style={{ display: "flex", gap: 12, justifyContent: "flex-end", paddingTop: 8 }}>
              <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancelar</button>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                <Icon name="check" size={18} color="#fff" />
                {saving ? "Guardando..." : event.id ? "Guardar cambios" : "Crear evento"}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

// ─── ASSIGNMENT VIEW ─────────────────────────────────────────
function AssignmentView({ event, percusionistas, onAssign, onBack }) {
  const [filter, setFilter] = useState("");

  const filtered = percusionistas.filter(
    (p) =>
      (p.name || "").toLowerCase().includes(filter.toLowerCase()) ||
      (p.email || "").toLowerCase().includes(filter.toLowerCase())
  );

  const getCount = (key) => Object.values(event.assignments || {}).filter((v) => v === key).length;

  return (
    <div>
      <button className="btn btn-secondary btn-sm" onClick={onBack} style={{ marginBottom: 20 }}>
        <Icon name="arrowLeft" size={16} /> Volver
      </button>
      <h1 className="page-title" style={{ fontWeight: 800, fontSize: "1.8rem", marginBottom: 4 }}>Asignar Percusionistas</h1>
      <p style={{ color: "var(--gris)", fontSize: 14, marginBottom: 24 }}>
        {event.title} — {event.date}
      </p>

      {/* Formation summary */}
      <div className="card card-accent-amarillo assign-summary" style={{ marginBottom: 24, display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        <span style={{ fontWeight: 700, fontSize: 14 }}>Formación:</span>
        {DRUM_LINES.map((d) => {
          const needed = event.formation?.[d.key] || 0;
          if (needed === 0) return null;
          const assigned = getCount(d.key);
          const full = assigned >= needed;
          return (
            <span key={d.key} className={`badge ${full ? "badge-verde" : "badge-naranja"}`}>
              {d.label}: {assigned}/{needed}
            </span>
          );
        })}
      </div>

      <input className="input" placeholder="Buscar percusionista..." value={filter} onChange={(e) => setFilter(e.target.value)} style={{ maxWidth: 400, marginBottom: 20 }} />

      <div style={{ display: "grid", gap: 10 }}>
        {filtered.map((p) => {
          const current = (event.assignments || {})[p.uid] || "";
          const dl = DRUM_LINES.find((d) => d.key === p.instrument);
          return (
            <div
              key={p.uid}
              className="card assign-card"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "16px 20px",
                background: current ? "var(--verde-light)" : "rgba(255,255,255,0.92)",
                borderLeft: current ? "5px solid var(--verde)" : "5px solid transparent",
              }}
            >
              <div className="avatar">{(p.name || "?").charAt(0).toUpperCase()}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{p.name || "Sin nombre"}</div>
                <div style={{ color: "var(--gris)", fontSize: 13 }}>
                  {p.email} {dl ? `· ${dl.label}` : ""}
                </div>
              </div>
              <select
                className="input input-select"
                style={{ width: "auto", padding: "8px 36px 8px 12px", fontSize: 13, fontWeight: 600 }}
                value={current}
                onChange={(e) => onAssign(p.uid, e.target.value || null)}
              >
                <option value="">Sin asignar</option>
                {DRUM_LINES.map((d) => (
                  <option key={d.key} value={d.key}>{d.label}</option>
                ))}
              </select>
              {current && (
                <button className="btn btn-danger btn-icon btn-sm" onClick={() => onAssign(p.uid, null)}>
                  <Icon name="x" size={14} color="#fff" />
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
