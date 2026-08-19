"use client";

export default function AnimatedBackground() {
  return (
    <>
      <style>{`
        .araye-bg-layer {
          position: fixed;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .araye-circle {
          position: absolute;
          border-radius: 50%;
          will-change: transform, opacity;
        }

        .araye-ripple {
          position: absolute;
          border-radius: 50%;
          will-change: transform, opacity;
        }

        @keyframes surdo {
          0%   { transform: translate(-50%,-50%) scale(0.8)  translate(0,0);      opacity: 0.18; }
          25%  { transform: translate(-50%,-50%) scale(1.1)  translate(40px,-30px); opacity: 0.12; }
          50%  { transform: translate(-50%,-50%) scale(1.5)  translate(-25px,20px); opacity: 0.06; }
          75%  { transform: translate(-50%,-50%) scale(1.2)  translate(20px,35px);  opacity: 0.10; }
          100% { transform: translate(-50%,-50%) scale(0.8)  translate(0,0);      opacity: 0.18; }
        }

        @keyframes repique {
          0%   { transform: translate(-50%,-50%) scale(1.0)  translate(0,0);       opacity: 0.16; }
          33%  { transform: translate(-50%,-50%) scale(1.4)  translate(-35px,25px); opacity: 0.06; }
          66%  { transform: translate(-50%,-50%) scale(0.9)  translate(25px,-20px); opacity: 0.14; }
          100% { transform: translate(-50%,-50%) scale(1.0)  translate(0,0);       opacity: 0.16; }
        }

        @keyframes timbal {
          0%   { transform: translate(-50%,-50%) scale(0.9)  translate(0,0);       opacity: 0.15; }
          20%  { transform: translate(-50%,-50%) scale(1.3)  translate(20px,-15px); opacity: 0.07; }
          40%  { transform: translate(-50%,-50%) scale(1.0)  translate(-15px,25px); opacity: 0.13; }
          60%  { transform: translate(-50%,-50%) scale(1.5)  translate(30px,10px);  opacity: 0.05; }
          80%  { transform: translate(-50%,-50%) scale(1.1)  translate(-20px,-20px);opacity: 0.11; }
          100% { transform: translate(-50%,-50%) scale(0.9)  translate(0,0);       opacity: 0.15; }
        }

        @keyframes redoblante {
          0%   { transform: translate(-50%,-50%) scale(1.0)  translate(0,0);       opacity: 0.12; }
          50%  { transform: translate(-50%,-50%) scale(1.4)  translate(-20px,15px); opacity: 0.04; }
          100% { transform: translate(-50%,-50%) scale(1.0)  translate(0,0);       opacity: 0.12; }
        }

        @keyframes ripple {
          0%   { transform: translate(-50%,-50%) scale(0.2); opacity: 0.3; }
          100% { transform: translate(-50%,-50%) scale(3.0); opacity: 0; }
        }
      `}</style>

      <div className="araye-bg-layer" aria-hidden="true">
        {/* Surdo — slow, deep, 8s cycle */}
        <div className="araye-circle" style={{
          left: "15%", bottom: "20%", width: 500, height: 500,
          background: "radial-gradient(circle, #1D6B4F 0%, transparent 70%)",
          animation: "surdo 8s ease-in-out infinite",
        }} />

        {/* Repique — medium, 6s cycle */}
        <div className="araye-circle" style={{
          right: "10%", top: "15%", width: 420, height: 420,
          background: "radial-gradient(circle, #D45225 0%, transparent 70%)",
          animation: "repique 6s ease-in-out infinite",
        }} />

        {/* Timbal — faster, complex, 5s cycle */}
        <div className="araye-circle" style={{
          left: "55%", top: "50%", width: 380, height: 380,
          background: "radial-gradient(circle, #EC9F28 0%, transparent 70%)",
          animation: "timbal 5s ease-in-out infinite",
        }} />

        {/* Redoblante — quick accent, 2s cycle */}
        <div className="araye-circle" style={{
          left: "35%", top: "10%", width: 280, height: 280,
          background: "radial-gradient(circle, #293845 0%, transparent 70%)",
          animation: "redoblante 2s ease-in-out infinite",
        }} />

        {/* Ripples — expanding rings */}
        <div className="araye-ripple" style={{
          left: "70%", bottom: "30%", width: 200, height: 200,
          border: "3px solid rgba(29,107,79,0.35)",
          animation: "ripple 5s ease-out infinite",
        }} />
        <div className="araye-ripple" style={{
          left: "20%", top: "55%", width: 180, height: 180,
          border: "3px solid rgba(212,82,37,0.35)",
          animation: "ripple 4.5s ease-out infinite 1.5s",
        }} />
        <div className="araye-ripple" style={{
          right: "25%", top: "25%", width: 160, height: 160,
          border: "3px solid rgba(236,159,40,0.35)",
          animation: "ripple 6s ease-out infinite 3s",
        }} />
      </div>
    </>
  );
}
