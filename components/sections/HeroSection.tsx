'use client';

import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const scale = useTransform(scrollYProgress, [0, 0.8], [1, 1.08]);

  // Animated particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let W = window.innerWidth;
    let H = window.innerHeight;

    canvas.width = W;
    canvas.height = H;

    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W;
      canvas.height = H;
    };
    window.addEventListener('resize', resize);

    const particles: { x: number; y: number; vx: number; vy: number; size: number; alpha: number; decay: number }[] = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.15 - 0.1,
        size: Math.random() * 1.5 + 0.3,
        alpha: Math.random() * 0.4 + 0.1,
        decay: Math.random() * 0.001 + 0.0005,
      });
    }

    const tick = () => {
      ctx.clearRect(0, 0, W, H);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
        ctx.fill();
      });
      // Subtle red ambient
      const grad = ctx.createRadialGradient(W * 0.5, H * 0.75, 0, W * 0.5, H * 0.75, W * 0.5);
      grad.addColorStop(0, 'rgba(192, 57, 43, 0.06)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      animId = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const scrollToWaitlist = () => {
    document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={ref}
      id="experience"
      style={{
        position: 'relative',
        height: '100vh',
        minHeight: '700px',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--black)',
      }}
    >
      {/* Ambient canvas */}
      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1 }}
      />

      {/* Background radial gradient */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(40,35,30,0.8) 0%, rgba(10,9,8,1) 70%)',
        zIndex: 0,
      }} />

      {/* VR Headset Illustration — SVG-based cinematic graphic */}
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2,
          y,
          scale,
        }}
      >
        <svg
          viewBox="0 0 900 500"
          style={{ width: '90vw', maxWidth: '1000px', opacity: 0.18 }}
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Abstract VR Headset Shape */}
          <defs>
            <radialGradient id="hg" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
            <filter id="blur">
              <feGaussianBlur stdDeviation="2" />
            </filter>
          </defs>
          <ellipse cx="450" cy="250" rx="380" ry="180" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <rect x="120" y="160" width="660" height="180" rx="90" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
          <rect x="170" y="185" width="560" height="130" rx="65" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          {/* Lens Left */}
          <ellipse cx="310" cy="250" rx="100" ry="75" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
          <ellipse cx="310" cy="250" rx="75" ry="55" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          <ellipse cx="310" cy="250" rx="45" ry="33" fill="rgba(192,57,43,0.06)" stroke="rgba(192,57,43,0.2)" strokeWidth="1" />
          {/* Lens Right */}
          <ellipse cx="590" cy="250" rx="100" ry="75" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
          <ellipse cx="590" cy="250" rx="75" ry="55" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          <ellipse cx="590" cy="250" rx="45" ry="33" fill="rgba(192,57,43,0.06)" stroke="rgba(192,57,43,0.2)" strokeWidth="1" />
          {/* Bridge */}
          <line x1="410" y1="250" x2="490" y2="250" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
          {/* Strap hints */}
          <path d="M120 200 Q60 250 120 300" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
          <path d="M780 200 Q840 250 780 300" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
          {/* Floating UI lines */}
          <line x1="200" y1="120" x2="400" y2="120" stroke="rgba(192,57,43,0.4)" strokeWidth="0.8" strokeDasharray="4 6" />
          <line x1="500" y1="120" x2="700" y2="120" stroke="rgba(255,255,255,0.15)" strokeWidth="0.8" strokeDasharray="4 6" />
          <line x1="200" y1="380" x2="450" y2="380" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" strokeDasharray="4 6" />
          <circle cx="200" cy="120" r="3" fill="rgba(192,57,43,0.6)" />
          <circle cx="700" cy="120" r="3" fill="rgba(255,255,255,0.3)" />
          <circle cx="450" cy="380" r="3" fill="rgba(255,255,255,0.2)" />
        </svg>
      </motion.div>

      {/* Floating glass UI badges */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.8, duration: 1.2, ease: 'easeOut' }}
        style={{
          position: 'absolute',
          top: '32%',
          left: '6%',
          zIndex: 10,
          padding: '12px 20px',
          background: 'rgba(255,255,255,0.04)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '6px',
        }}
        className="hidden-mobile"
      >
        <div style={{ fontSize: '10px', letterSpacing: '0.15em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: '4px' }}>Live Feed</div>
        <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.85)', fontWeight: 300 }}>Monza Circuit</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '6px' }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--red)', display: 'block', animation: 'pulse 2s infinite' }} />
          <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em' }}>SPATIAL LIVE</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.0, duration: 1.2, ease: 'easeOut' }}
        style={{
          position: 'absolute',
          top: '28%',
          right: '5%',
          zIndex: 10,
          padding: '12px 18px',
          background: 'rgba(255,255,255,0.04)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '6px',
          textAlign: 'right',
        }}
        className="hidden-mobile"
      >
        <div style={{ fontSize: '10px', letterSpacing: '0.15em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: '4px' }}>Immersion</div>
        <div style={{ fontSize: '20px', fontFamily: 'var(--font-display)', color: 'white', fontWeight: 300 }}>6DOF</div>
        <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.08em' }}>Spatial Audio Active</div>
      </motion.div>

      {/* Hero content */}
      <motion.div
        style={{ opacity, position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 24px' }}
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            marginBottom: '36px',
          }}
        >
          <span style={{ width: '30px', height: '1px', background: 'var(--red)', display: 'block' }} />
          <span style={{
            fontSize: '11px',
            letterSpacing: '0.22em',
            color: 'rgba(255,255,255,0.45)',
            textTransform: 'uppercase',
            fontWeight: 300,
          }}>
            Spatial Computing · Live Sports · 2025
          </span>
          <span style={{ width: '30px', height: '1px', background: 'var(--red)', display: 'block' }} />
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(42px, 7vw, 100px)',
            fontWeight: 300,
            lineHeight: 1.0,
            letterSpacing: '-0.01em',
            color: 'white',
            maxWidth: '900px',
            margin: '0 auto 28px',
          }}
        >
          The future of sports<br />
          <em style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.7)' }}>broadcasting</em> is immersive.
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          style={{
            fontSize: 'clamp(14px, 1.8vw, 18px)',
            color: 'rgba(255,255,255,0.4)',
            fontWeight: 300,
            letterSpacing: '0.02em',
            maxWidth: '480px',
            margin: '0 auto 56px',
            lineHeight: 1.7,
          }}
        >
          APEXA is building the next generation<br />
          of live motorsport experiences.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ display: 'flex', gap: '16px', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' }}
        >
          <button
            onClick={scrollToWaitlist}
            style={{
              background: 'white',
              color: 'var(--black)',
              border: 'none',
              cursor: 'pointer',
              fontSize: '12px',
              letterSpacing: '0.14em',
              fontFamily: 'var(--font-body)',
              fontWeight: 500,
              padding: '16px 36px',
              borderRadius: '2px',
              textTransform: 'uppercase',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.background = 'var(--red)';
              (e.currentTarget as HTMLButtonElement).style.color = 'white';
              (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1.02)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.background = 'white';
              (e.currentTarget as HTMLButtonElement).style.color = 'var(--black)';
              (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)';
            }}
          >
            Get Early Access
          </button>
          <button
            onClick={() => document.getElementById('presence')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              background: 'none',
              color: 'rgba(255,255,255,0.4)',
              border: '1px solid rgba(255,255,255,0.12)',
              cursor: 'pointer',
              fontSize: '12px',
              letterSpacing: '0.14em',
              fontFamily: 'var(--font-body)',
              fontWeight: 300,
              padding: '15px 32px',
              borderRadius: '2px',
              textTransform: 'uppercase',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.35)';
              (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.8)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.12)';
              (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.4)';
            }}
          >
            Explore
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        style={{
          position: 'absolute',
          bottom: '36px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          zIndex: 10,
        }}
      >
        <span style={{ fontSize: '10px', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase' }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          style={{ width: '1px', height: '30px', background: 'linear-gradient(to bottom, rgba(255,255,255,0.3), transparent)' }}
        />
      </motion.div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
        }
      `}</style>
    </section>
  );
}
