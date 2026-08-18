"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/lib/AuthContext";
import { useToast } from "@/components/Toast";
import Icon, { GoogleIcon } from "@/components/Icons";
import { DRUM_LINES } from "@/lib/constants";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [instrument, setInstrument] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register, loginWithGoogle } = useAuth();
  const { showToast } = useToast();
  const router = useRouter();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres");
      return;
    }
    setLoading(true);
    try {
      await register(email, password, name, instrument);
      showToast("¡Registro exitoso! Bienvenido, " + name);
      router.push("/dashboard");
    } catch (err) {
      const msgs = {
        "auth/email-already-in-use": "Ya existe una cuenta con este correo",
        "auth/weak-password": "La contraseña es muy débil",
        "auth/invalid-email": "Correo electrónico inválido",
      };
      setError(msgs[err.code] || "Error al registrarse");
    }
    setLoading(false);
  };

  const handleGoogle = async () => {
    setLoading(true);
    try {
      await loginWithGoogle();
      showToast("¡Bienvenido!");
      router.push("/dashboard");
    } catch (err) {
      setError("Error con Google Sign-In");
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
        <span style={{ fontFamily: "Poppins", fontWeight: 800, fontSize: "1.5rem", color: "var(--azul)" }}>
          ARAYÉ
        </span>
      </Link>

      <div className="card" style={{ width: "100%", maxWidth: 420, padding: 36, borderTop: "4px solid var(--naranja)" }}>
        <h2 style={{ fontWeight: 800, fontSize: "1.4rem", textAlign: "center", marginBottom: 4 }}>
          Crear Cuenta
        </h2>
        <p style={{ textAlign: "center", color: "var(--gris)", fontSize: 14, marginBottom: 28 }}>
          Unite al equipo de percusionistas
        </p>

        {error && <div className="error-box">{error}</div>}

        <form onSubmit={handleRegister}>
          <div style={{ marginBottom: 16 }}>
            <label className="label">Nombre completo</label>
            <input className="input" placeholder="Ej: Lucas Martínez" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>

          <div style={{ marginBottom: 16 }}>
            <label className="label">Correo electrónico</label>
            <input className="input" type="email" placeholder="tu@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>

          <div style={{ marginBottom: 16 }}>
            <label className="label">Contraseña</label>
            <div className="password-wrapper">
              <input
                className="input"
                type={showPw ? "text" : "password"}
                placeholder="Mínimo 6 caracteres"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ paddingRight: 48 }}
                required
              />
              <button type="button" className="password-toggle" onClick={() => setShowPw(!showPw)}>
                <Icon name={showPw ? "eyeOff" : "eye"} size={18} />
              </button>
            </div>
          </div>

          <div style={{ marginBottom: 24 }}>
            <label className="label">Instrumento principal</label>
            <select className="input input-select" value={instrument} onChange={(e) => setInstrument(e.target.value)}>
              <option value="">Seleccionar...</option>
              {DRUM_LINES.map((d) => (
                <option key={d.key} value={d.key}>
                  {d.label}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? "Creando cuenta..." : "Crear Cuenta"}
          </button>
        </form>

        <div className="divider">o</div>

        <button type="button" className="btn btn-google btn-full btn-no-diamond" onClick={handleGoogle} disabled={loading}>
          <GoogleIcon />
          Continuar con Google
        </button>

        <p style={{ textAlign: "center", marginTop: 24, fontSize: 14, color: "var(--gris)" }}>
          ¿Ya tenés cuenta?{" "}
          <Link href="/login" style={{ fontWeight: 600, color: "var(--verde)" }}>
            Iniciá sesión
          </Link>
        </p>
      </div>
    </div>
  );
}
