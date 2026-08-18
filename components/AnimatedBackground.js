"use client";

export default function AnimatedBackground() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        overflow: "hidden",
      }}
      aria-hidden="true"
    >
      <style>{`
        @keyframes pulse1 {
          0%, 100% { transform: translate(-50%, -50%) scale(0.8); opacity: 0.18; }
          50% { transform: translate(-50%, -50%) scale(1.5); opacity: 0.06; }
        }
        @keyframes pulse2 {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.15; }
          50% { transform: translate(-50%, -50%) scale(1.7); opacity: 0.05; }
        }
        @keyframes pulse3 {
          0%, 100% { transform: translate(-50%, -50%) scale(0.9); opacity: 0.14; }
          50% { transform: translate(-50%, -50%) scale(1.6); opacity: 0.04; }
        }
        @keyframes drift1 {
          0%, 100% { transform: translate(-50%, -50%) translateX(0) translateY(0); }
          25% { transform: translate(-50%, -50%) translateX(40px) translateY(-30px); }
          50% { transform: translate(-50%, -50%) translateX(-25px) translateY(20px); }
          75% { transform: translate(-50%, -50%) translateX(20px) translateY(35px); }
        }
        @keyframes drift2 {
          0%, 100% { transform: translate(-50%, -50%) translateX(0) translateY(0); }
          33% { transform: translate(-50%, -50%) translateX(-35px) translateY(25px); }
          66% { transform: translate(-50%, -50%) translateX(25px) translateY(-20px); }
        }
        @keyframes ripple {
          0% { transform: translate(-50%, -50%) scale(0.3); opacity: 0.2; border-width: 3px; }
          100% { transform: translate(-50%, -50%) scale(3); opacity: 0; border-width: 1px; }
        }
      `}</style>

      {/* Surdo - slow deep pulse */}
      <div style={{
        position: "absolute", left: "15%", bottom: "20%",
        width: 500, height: 500, borderRadius: "50%",
        background: "radial-gradient(circle, #1D6B4F 0%, transparent 70%)",
        animation: "pulse1 4s ease-in-out infinite, drift1 25s ease-in-out infinite",
      }} />

      {/* Repique - medium tempo */}
      <div style={{
        position: "absolute", right: "10%", top: "15%",
        width: 420, height: 420, borderRadius: "50%",
        background: "radial-gradient(circle, #D45225 0%, transparent 70%)",
        animation: "pulse2 3s ease-in-out infinite, drift2 20s ease-in-out infinite",
      }} />

      {/* Timbal - faster */}
      <div style={{
        position: "absolute", left: "55%", top: "50%",
        width: 380, height: 380, borderRadius: "50%",
        background: "radial-gradient(circle, #EC9F28 0%, transparent 70%)",
        animation: "pulse3 2.5s ease-in-out infinite, drift1 18s ease-in-out infinite reverse",
      }} />

      {/* Redoblante - accent */}
      <div style={{
        position: "absolute", left: "35%", top: "10%",
        width: 280, height: 280, borderRadius: "50%",
        background: "radial-gradient(circle, #293845 0%, transparent 70%)",
        animation: "pulse1 2s ease-in-out infinite 0.5s, drift2 22s ease-in-out infinite",
      }} />

      {/* Ripple rings */}
      <div style={{
        position: "absolute", left: "70%", bottom: "30%",
        width: 300, height: 300, borderRadius: "50%",
        border: "3px solid rgba(29,107,79,0.25)",
        animation: "ripple 5s ease-out infinite",
      }} />
      <div style={{
        position: "absolute", left: "20%", top: "55%",
        width: 250, height: 250, borderRadius: "50%",
        border: "3px solid rgba(212,82,37,0.25)",
        animation: "ripple 4.5s ease-out infinite 1.5s",
      }} />
      <div style={{
        position: "absolute", right: "25%", top: "25%",
        width: 220, height: 220, borderRadius: "50%",
        border: "3px solid rgba(236,159,40,0.25)",
        animation: "ripple 6s ease-out infinite 3s",
      }} />
    </div>
  );
}
