import "./globals.css";
import { AuthProvider } from "@/lib/AuthContext";
import { ToastProvider } from "@/components/Toast";
import AnimatedBackground from "@/components/AnimatedBackground";

export const metadata = {
  title: "ARAYÉ — Percusión & Festividad Afrobrasilera",
  description:
    "Shows de percusión afrobrasilera a medida para tu evento. Casamientos, cumpleaños, corporativos y más.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <AnimatedBackground />
        <AuthProvider>
          <ToastProvider>
            <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
          </ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
