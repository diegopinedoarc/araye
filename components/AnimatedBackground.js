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
      {/* Pulse circles - polyrhythmic tempos like different drums */}
      <style>{`
        @keyframes pulse1 {
          0%, 100% { transform: translate(-50%, -50%) scale(0.8); opacity: 0.07; }
          50% { transform: translate(-50%, -50%) scale(1.4); opacity: 0.03; }
        }
        @keyframes pulse2 {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.06; }
          50% { transform: translate(-50%, -50%) scale(1.6); opacity: 0.02; }
        }
        @keyframes pulse3 {
          0%, 100% { transform: translate(-50%, -50%) scale(0.9); opacity: 0.05; }
          50% { transform: translate(-50%, -50%) scale(1.5); opacity: 0.02; }
        }
        @keyframes drift1 {
          0%, 100% { transform: translate(-50%, -50%) translateX(0px) translateY(0px) scale(1); }
          25% { transform: translate(-50%, -50%) translateX(30px) translateY(-20px) scale(1.1); }
          50% { transform: translate(-50%, -50%) translateX(-20px) translateY(15px) scale(0.95); }
          75% { transform: translate(-50%, -50%) translateX(15px) translateY(25px) scale(1.05); }
        }
        @keyframes drift2 {
          0%, 100% { transform: translate(-50%, -50%) translateX(0px) translateY(0px) scale(1); }
          33% { transform: translate(-50%, -50%) translateX(-25px) translateY(20px) scale(1.08); }
          66% { transform: translate(-50%, -50%) translateX(20px) translateY(-15px) scale(0.92); }
        }
        @keyframes ripple {
          0% { transform: translate(-50%, -50%) scale(0.3); opacity: 0.08; }
          100% { transform: translate(-50%, -50%) scale(2.5); opacity: 0; }
        }
      `}</style>

      {/* Surdo - slow deep pulse (bottom left) */}
      <div
        style={{
          position: "absolute",
          left: "15%",
          bottom: "20%",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle, #1D6B4F 0%, transparent 70%)",
          animation: "pulse1 4s ease-in-out infinite, drift1 25s ease-in-out infinite",
        }}
      />

      {/* Repique - medium tempo (top right) */}
      <div
        style={{
          position: "absolute",
          right: "10%",
          top: "15%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, #D45225 0%, transparent 70%)",
          animation: "pulse2 3s ease-in-out infinite, drift2 20s ease-in-out infinite",
        }}
      />

      {/* Timbal - faster pulse (center) */}
      <div
        style={{
          position: "absolute",
          left: "55%",
          top: "45%",
          width: 350,
          height: 350,
          borderRadius: "50%",
          background: "radial-gradient(circle, #EC9F28 0%, transparent 70%)",
          animation: "pulse3 2.5s ease-in-out infinite, drift1 18s ease-in-out infinite reverse",
        }}
      />

      {/* Redoblante - quick accent (top left) */}
      <div
        style={{
          position: "absolute",
          left: "30%",
          top: "10%",
          width: 250,
          height: 250,
          borderRadius: "50%",
          background: "radial-gradient(circle, #293845 0%, transparent 70%)",
          animation: "pulse1 2s ease-in-out infinite 0.5s, drift2 22s ease-in-out infinite",
        }}
      />

      {/* Ripple rings - like drum hits */}
      <div
        style={{
          position: "absolute",
          left: "70%",
          bottom: "30%",
          width: 300,
          height: 300,
          borderRadius: "50%",
          border: "2px solid #1D6B4F",
          animation: "ripple 6s ease-out infinite",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "25%",
          top: "60%",
          width: 250,
          height: 250,
          borderRadius: "50%",
          border: "2px solid #D45225",
          animation: "ripple 5s ease-out infinite 2s",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: "30%",
          top: "30%",
          width: 200,
          height: 200,
          borderRadius: "50%",
          border: "2px solid #EC9F28",
          animation: "ripple 7s ease-out infinite 3.5s",
        }}
      />
    </div>
  );
}
