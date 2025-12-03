import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const towers = [
    { name: "FLOOR TOWER A", href: "/essentials" },
    { name: "FLOOR TOWER B", href: "/essentials" },
    { name: "FLOOR TOWER C", href: "/essentials" },
    { name: "SITE PLAN", href: "/essentials" }
  ];

  if (!mounted) {
    return <div style={{ width: '100vw', height: '100vh', background: '#000' }} />;
  }

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden', background: '#000' }}>
      {/* Flowing Green Background Animations */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        {/* Smooth flowing gradients only */}
        <div className="green-wave wave-1" />
        <div className="green-wave wave-2" />
        <div className="green-wave wave-3" />
        <div className="green-glow glow-1" />
        <div className="green-glow glow-2" />

        {/* Morphing Color Gradients for Smooth Flowing Effect */}
        <div className="color-morph morph-1" />
        <div className="color-morph morph-2" />
        <div className="color-morph morph-3" />
        <div className="color-morph morph-4" />
      </div>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '0 20px' }}>
        <div style={{ maxWidth: '1100px', width: '100%', textAlign: 'center' }}>

          {/* UrbanFlatKit Branding - Centered with Elevate Below */}
          <div style={{
            marginBottom: '56px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '16px'
          }}>
            {/* Main Brand */}
            <div style={{
              background: 'rgba(16, 185, 129, 0.08)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(16, 185, 129, 0.15)',
              borderRadius: '16px',
              padding: '24px 56px',
              boxShadow: '0 8px 32px rgba(16, 185, 129, 0.1)',
            }}>
              <h2 style={{
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 300,
                background: 'linear-gradient(135deg, #ffffff 0%, #10b981 50%, #059669 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                letterSpacing: '2px',
                margin: 0,
                textTransform: 'uppercase'
              }}>
                Urban<span style={{ fontWeight: 600 }}>Flat</span>Kit
              </h2>
              <div style={{
                height: '2px',
                background: 'linear-gradient(90deg, transparent 0%, #10b981 50%, transparent 100%)',
                marginTop: '12px',
                borderRadius: '2px'
              }}></div>
            </div>

            {/* Elevate Badge - Green Theme */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(5, 150, 105, 0.15) 100%)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              borderRadius: '50px',
              padding: '10px 28px',
              boxShadow: '0 4px 20px rgba(16, 185, 129, 0.2)',
            }}>
              <span style={{
                fontSize: '12px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '2px',
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                Elevate Your Living
              </span>
            </div>
          </div>

          {/* Main Title */}
          <h1 style={{
            fontSize: 'clamp(2.5rem, 6vw, 5rem)',
            fontWeight: 300,
            color: '#fff',
            lineHeight: 1.2,
            marginBottom: '20px',
            letterSpacing: '-0.02em'
          }}>
            Choose Your
            <br />
            <span style={{ color: '#10b981', fontWeight: 400 }}>Perfect Floor Plan</span>
          </h1>

          {/* Subtitle */}
          <p style={{
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            color: 'rgba(255,255,255,0.6)',
            maxWidth: '700px',
            margin: '0 auto 40px',
            lineHeight: 1.6
          }}>
            Discover premium residential spaces designed for modern living.
            <br />Select your tower and explore curated flat essentials.
          </p>

          {/* 4 Floor Options Grid - ALL IN ONE ROW */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '16px',
            maxWidth: '1200px',
            margin: '0 auto 48px'
          }}>
            {towers.map((tower, idx) => (
              <Link
                key={idx}
                href={tower.href}
                style={{ textDecoration: 'none' }}
                className="tower-option"
              >
                <div style={{
                  position: 'relative',
                  padding: '24px 20px',
                  background: 'rgba(16, 185, 129, 0.05)',
                  border: '1px solid rgba(16, 185, 129, 0.2)',
                  borderRadius: '12px',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  cursor: 'pointer'
                }}>
                  <div style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    color: '#fff',
                    textTransform: 'uppercase',
                    letterSpacing: '1.5px',
                    textAlign: 'center'
                  }}>
                    {tower.name}
                  </div>
                  <div className="tower-arrow" style={{
                    color: '#10b981',
                    fontSize: '24px',
                    opacity: 0,
                    transform: 'translateX(-10px)',
                    transition: 'all 0.3s ease'
                  }}>
                    →
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Features */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '32px',
            fontSize: '14px',
            color: 'rgba(255,255,255,0.4)'
          }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981' }} className="pulse-dot" />
              Premium Furniture
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981' }} className="pulse-dot" />
              Modern Appliances
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981' }} className="pulse-dot" />
              Complete Setup
            </span>
          </div>

        </div>
      </div>

      <style jsx global>{`
        .green-wave {
          position: absolute;
          width: 150%;
          height: 150%;
          background: radial-gradient(ellipse at center, rgba(16, 185, 129, 0.2) 0%, transparent 70%);
          filter: blur(80px);
        }

        .wave-1 {
          top: -25%;
          left: -25%;
          animation: float-wave 18s ease-in-out infinite;
        }

        .wave-2 {
          bottom: -25%;
          right: -25%;
          animation: float-wave 22s ease-in-out infinite reverse;
          animation-delay: -5s;
        }

        .wave-3 {
          top: 30%;
          right: -20%;
          animation: float-wave 25s ease-in-out infinite;
          animation-delay: -10s;
        }

        @keyframes float-wave {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg) scale(1);
            opacity: 0.4;
          }
          33% {
            transform: translate(40px, -50px) rotate(10deg) scale(1.15);
            opacity: 0.6;
          }
          66% {
            transform: translate(-40px, 40px) rotate(-10deg) scale(0.9);
            opacity: 0.5;
          }
        }

        .green-glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
          animation: glow-float 20s ease-in-out infinite;
        }

        .glow-1 {
          width: 600px;
          height: 600px;
          top: 15%;
          left: 10%;
          background: radial-gradient(circle, rgba(16, 185, 129, 0.25) 0%, transparent 70%);
        }

        .glow-2 {
          width: 500px;
          height: 500px;
          bottom: 20%;
          right: 15%;
          background: radial-gradient(circle, rgba(5, 150, 105, 0.2) 0%, transparent 70%);
          animation-delay: -10s;
        }

        @keyframes glow-float {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.5;
          }
          50% {
            transform: translate(30px, -30px) scale(1.2);
            opacity: 0.7;
          }
        }

        .tower-option:hover > div {
          background: rgba(16, 185, 129, 0.15) !important;
          border-color: rgba(16, 185, 129, 0.5) !important;
          transform: translateY(-4px);
          box-shadow: 0 0 40px rgba(16, 185, 129, 0.3);
        }

        .tower-option:hover .tower-arrow {
          opacity: 1 !important;
          transform: translateX(0) !important;
        }

        .pulse-dot {
          animation: pulse-glow 2s ease-in-out infinite;
        }

        @keyframes pulse-glow {
          0%, 100% {
            opacity: 0.6;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.2);
          }
        }

        /* Smooth Morphing Color Gradients - Slow & Organic Flow */
        .color-morph {
          position: absolute;
          width: 120%;
          height: 120%;
          filter: blur(140px);
          opacity: 0.5;
          mix-blend-mode: screen;
        }

        .morph-1 {
          background: radial-gradient(
            ellipse 800px 600px at 30% 40%,
            rgba(16, 185, 129, 0.4) 0%,
            rgba(5, 150, 105, 0.3) 30%,
            transparent 70%
          );
          animation: morph-flow-1 35s ease-in-out infinite;
        }

        .morph-2 {
          background: radial-gradient(
            ellipse 700px 700px at 70% 60%,
            rgba(5, 150, 105, 0.35) 0%,
            rgba(16, 185, 129, 0.25) 30%,
            transparent 70%
          );
          animation: morph-flow-2 45s ease-in-out infinite;
          animation-delay: -15s;
        }

        .morph-3 {
          background: radial-gradient(
            ellipse 600px 800px at 50% 50%,
            rgba(16, 185, 129, 0.3) 0%,
            rgba(5, 150, 105, 0.2) 30%,
            transparent 70%
          );
          animation: morph-flow-3 40s ease-in-out infinite;
          animation-delay: -25s;
        }

        .morph-4 {
          background: radial-gradient(
            ellipse 750px 550px at 60% 30%,
            rgba(16, 185, 129, 0.25) 0%,
            rgba(5, 150, 105, 0.3) 30%,
            transparent 70%
          );
          animation: morph-flow-4 50s ease-in-out infinite;
          animation-delay: -35s;
        }

        @keyframes morph-flow-1 {
          0%, 100% {
            transform: translate(-10%, -10%) scale(1) rotate(0deg);
          }
          25% {
            transform: translate(8%, -8%) scale(1.15) rotate(45deg);
          }
          50% {
            transform: translate(12%, 5%) scale(0.95) rotate(90deg);
          }
          75% {
            transform: translate(-5%, 8%) scale(1.1) rotate(135deg);
          }
        }

        @keyframes morph-flow-2 {
          0%, 100% {
            transform: translate(5%, 10%) scale(1) rotate(0deg);
          }
          33% {
            transform: translate(-8%, -5%) scale(1.2) rotate(60deg);
          }
          66% {
            transform: translate(10%, -10%) scale(0.9) rotate(120deg);
          }
        }

        @keyframes morph-flow-3 {
          0%, 100% {
            transform: translate(0%, 5%) scale(1.05) rotate(0deg);
          }
          40% {
            transform: translate(-12%, -8%) scale(1.15) rotate(80deg);
          }
          80% {
            transform: translate(8%, 10%) scale(0.95) rotate(160deg);
          }
        }

        @keyframes morph-flow-4 {
          0%, 100% {
            transform: translate(8%, -5%) scale(1) rotate(0deg);
          }
          30% {
            transform: translate(-10%, 8%) scale(1.1) rotate(50deg);
          }
          60% {
            transform: translate(5%, -10%) scale(1.2) rotate(100deg);
          }
          90% {
            transform: translate(-8%, 5%) scale(0.9) rotate(150deg);
          }
        }

        @media (max-width: 768px) {
          h1 {
            font-size: 2.5rem !important;
          }
          p {
            font-size: 1rem !important;
          }
          /* Stack floor options on mobile */
          .grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
