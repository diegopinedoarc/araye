"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/lib/AuthContext";
import { useToast } from "@/components/Toast";
import Icon, { GoogleIcon } from "@/components/Icons";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login, loginWithGoogle } = useAuth();
  const { showToast } = useToast();
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      showToast("¡Bienvenido!");
      router.push("/admin");
    } catch (err) {
      const msgs = {
        "auth/invalid-credential": "Correo o contraseña incorrectos",
        "auth/user-not-found": "No existe una cuenta con este correo",
        "auth/wrong-password": "Contraseña incorrecta",
        "auth/too-many-requests": "Demasiados intentos. Esperá un momento.",
      };
      setError(msgs[err.code] || "Error al iniciar sesión");
    }
    setLoading(false);
  };

  const handleGoogle = async () => {
    setLoading(true);
    try {
      await loginWithGoogle();
      showToast("¡Bienvenido!");
      router.push("/admin");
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

      <div className="card" style={{ width: "100%", maxWidth: 420, padding: 36, borderTop: "4px solid var(--verde)" }}>
        <h2 style={{ fontWeight: 800, fontSize: "1.4rem", textAlign: "center", marginBottom: 4 }}>
          Iniciar Sesión
        </h2>
        <p style={{ textAlign: "center", color: "var(--gris)", fontSize: 14, marginBottom: 28 }}>
          Acceso para el equipo de Arayé
        </p>

        {error && <div className="error-box">{error}</div>}

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: 16 }}>
            <label className="label">Correo electrónico</label>
            <input
              className="input"
              type="email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div style={{ marginBottom: 8 }}>
            <label className="label">Contraseña</label>
            <div className="password-wrapper">
              <input
                className="input"
                type={showPw ? "text" : "password"}
                placeholder="••••••••"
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

          <div style={{ textAlign: "right", marginBottom: 20 }}>
            <Link
              href="/forgot"
              style={{ fontSize: 13, fontWeight: 600, color: "var(--verde)" }}
            >
              ¿Olvidaste tu contraseña?
            </Link>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-full"
            disabled={loading}
          >
            {loading ? "Ingresando..." : "Ingresar"}
          </button>
        </form>

        <div className="divider">o</div>

        <button
          type="button"
          className="btn btn-google btn-full btn-no-diamond"
          onClick={handleGoogle}
          disabled={loading}
        >
          <GoogleIcon />
          Continuar con Google
        </button>

        <p style={{ textAlign: "center", marginTop: 24, fontSize: 14, color: "var(--gris)" }}>
          ¿No tenés cuenta?{" "}
          <Link href="/register" style={{ fontWeight: 600, color: "var(--verde)" }}>
            Registrate
          </Link>
        </p>
      </div>
    </div>
  );
}
