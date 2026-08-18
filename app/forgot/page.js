"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/lib/AuthContext";
import { useToast } from "@/components/Toast";

export default function ForgotPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const { resetPassword } = useAuth();
  const { showToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await resetPassword(email);
      setSent(true);
      showToast("Mail de recuperación enviado");
    } catch {
      showToast("Error al enviar el mail", "error");
    }
    setLoading(false);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <Link href="/" style={{ marginBottom: 32, display: "flex", alignItems: "center", gap: 10 }}>
        <Image src="/logo.png" alt="Arayé" width={48} height={48} style={{ borderRadius: 8 }} />
        <span style={{ fontFamily: "Poppins", fontWeight: 800, fontSize: "1.5rem", color: "var(--azul)" }}>ARAYÉ</span>
      </Link>

      <div className="card" style={{ width: "100%", maxWidth: 420, padding: 36, borderTop: "4px solid var(--amarillo)" }}>
        <h2 style={{ fontWeight: 800, fontSize: "1.4rem", textAlign: "center", marginBottom: 4 }}>
          Recuperar Contraseña
        </h2>
        <p style={{ textAlign: "center", color: "var(--gris)", fontSize: 14, marginBottom: 28 }}>
          Te enviaremos un mail para restablecer tu contraseña
        </p>

        {sent ? (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>✉️</div>
            <p style={{ color: "var(--gris)", marginBottom: 24, lineHeight: 1.6 }}>
              Si existe una cuenta con <strong>{email}</strong>, vas a recibir un mail con instrucciones para restablecer tu contraseña.
            </p>
            <Link href="/login" className="btn btn-primary btn-full">
              Volver al login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 24 }}>
              <label className="label">Correo electrónico</label>
              <input className="input" type="email" placeholder="tu@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              {loading ? "Enviando..." : "Enviar mail de recuperación"}
            </button>
          </form>
        )}

        <p style={{ textAlign: "center", marginTop: 24, fontSize: 14, color: "var(--gris)" }}>
          <Link href="/login" style={{ fontWeight: 600, color: "var(--verde)" }}>
            Volver al login
          </Link>
        </p>
      </div>
    </div>
  );
}
