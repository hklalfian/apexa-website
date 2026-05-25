'use client';

import { motion } from 'framer-motion';

const AdCard = ({ icon, title, body, delay }: { icon: string; title: string; body: string; delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
    style={{
      padding: '36px 32px',
      background: 'rgba(255,255,255,0.025)',
      border: '1px solid rgba(255,255,255,0.07)',
      borderRadius: '4px',
      position: 'relative',
      overflow: 'hidden',
    }}
  >
    <div style={{ fontSize: '28px', marginBottom: '20px' }}>{icon}</div>
    <h3 style={{
      fontFamily: 'var(--font-display)',
      fontSize: '22px',
      fontWeight: 400,
      color: 'white',
      marginBottom: '12px',
      letterSpacing: '0.01em',
    }}>{title}</h3>
    <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.35)', lineHeight: 1.75, fontWeight: 300 }}>{body}</p>

    {/* Hover top line */}
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0,
      height: '1px',
      background: 'linear-gradient(90deg, transparent, rgba(192,57,43,0.4), transparent)',
    }} />
  </motion.div>
);

export default function AdvertisingSection() {
  return (
    <section
      id="advertising"
      style={{
        background: '#0a0908',
        padding: '160px 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background grid texture */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 0%, transparent 100%)',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 40px', position: 'relative' }}>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '80px' }}
        >
          <span style={{ width: '40px', height: '1px', background: 'var(--red)' }} />
          <span style={{ fontSize: '11px', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase' }}>
            07 — Advertising Infrastructure
          </span>
        </motion.div>

        {/* Headline */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', marginBottom: '80px', alignItems: 'end' }}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(38px, 5vw, 72px)',
              fontWeight: 300,
              lineHeight: 1.05,
              color: 'white',
              marginBottom: '0',
            }}>
              A new canvas<br />
              for the world's<br />
              <em style={{ color: 'rgba(255,255,255,0.4)', fontStyle: 'italic' }}>biggest brands.</em>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.9 }}
          >
            <p style={{
              fontSize: '16px',
              color: 'rgba(255,255,255,0.4)',
              lineHeight: 1.8,
              fontWeight: 300,
              marginBottom: '32px',
            }}>
              APEXA isn't just building the viewing experience.
              We're building the advertising infrastructure for the next era of sports media.
            </p>
            <p style={{
              fontSize: '14px',
              color: 'rgba(255,255,255,0.25)',
              lineHeight: 1.8,
              fontWeight: 300,
            }}>
              Dynamic spatial placements. Contextual sponsor integration.
              VR-native ad formats that feel like part of the environment — not interruptions.
            </p>
          </motion.div>
        </div>

        {/* Ad infrastructure visual */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1 }}
          style={{ marginBottom: '60px' }}
        >
          <div style={{
            padding: '48px',
            background: 'rgba(192,57,43,0.03)',
            border: '1px solid rgba(192,57,43,0.12)',
            borderRadius: '6px',
            position: 'relative',
            overflow: 'hidden',
          }}>
            {/* Spatial ad mock SVG */}
            <svg viewBox="0 0 1000 280" style={{ width: '100%' }} xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient id="ag1" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(192,57,43,0.08)" />
                  <stop offset="100%" stopColor="rgba(0,0,0,0)" />
                </radialGradient>
              </defs>

              {/* Central environment */}
              <ellipse cx="500" cy="200" rx="400" ry="60" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />

              {/* Spatial ad placements */}
              {/* Left floating ad */}
              <rect x="60" y="60" width="180" height="100" rx="6"
                fill="rgba(192,57,43,0.06)" stroke="rgba(192,57,43,0.2)" strokeWidth="1" />
              <text x="150" y="95" fontFamily="monospace" fontSize="8"
                fill="rgba(192,57,43,0.6)" textAnchor="middle" letterSpacing="1">SPATIAL BANNER</text>
              <rect x="80" y="105" width="140" height="16" rx="3"
                fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
              <text x="150" y="117" fontFamily="monospace" fontSize="7"
                fill="rgba(255,255,255,0.2)" textAnchor="middle">Brand Name Here</text>
              <text x="150" y="148" fontFamily="monospace" fontSize="7"
                fill="rgba(192,57,43,0.4)" textAnchor="middle">DYNAMIC · CONTEXTUAL</text>
              <line x1="240" y1="110" x2="320" y2="140" stroke="rgba(192,57,43,0.15)" strokeWidth="0.8" strokeDasharray="4 4" />

              {/* Center sponsor board */}
              <rect x="360" y="80" width="280" height="120" rx="6"
                fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              <text x="500" y="108" fontFamily="monospace" fontSize="9"
                fill="rgba(255,255,255,0.3)" textAnchor="middle" letterSpacing="2">IMMERSIVE SPONSOR BOARD</text>
              <rect x="380" y="118" width="240" height="1" fill="rgba(255,255,255,0.06)" />
              <text x="500" y="155" fontFamily="Georgia, serif" fontSize="20"
                fill="rgba(255,255,255,0.08)" textAnchor="middle" fontStyle="italic">SPONSOR</text>
              <text x="500" y="188" fontFamily="monospace" fontSize="7"
                fill="rgba(255,255,255,0.15)" textAnchor="middle">Real-time · Targeted · Non-intrusive</text>

              {/* Right floating ad */}
              <rect x="760" y="60" width="180" height="100" rx="6"
                fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
              <text x="850" y="95" fontFamily="monospace" fontSize="8"
                fill="rgba(255,255,255,0.25)" textAnchor="middle" letterSpacing="1">VIRTUAL SIGNAGE</text>
              <rect x="780" y="105" width="140" height="16" rx="3"
                fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
              <text x="850" y="148" fontFamily="monospace" fontSize="7"
                fill="rgba(255,255,255,0.2)" textAnchor="middle">ENVIRONMENT-NATIVE</text>
              <line x1="760" y1="110" x2="680" y2="140" stroke="rgba(255,255,255,0.06)" strokeWidth="0.8" strokeDasharray="4 4" />

              {/* Data flow lines */}
              <path d="M 500 200 Q 200 230 60 200" fill="none" stroke="rgba(192,57,43,0.08)" strokeWidth="1" strokeDasharray="6 8" />
              <path d="M 500 200 Q 800 230 940 200" fill="none" stroke="rgba(192,57,43,0.08)" strokeWidth="1" strokeDasharray="6 8" />

              {/* Audience nodes */}
              {[[150,230],[280,250],[420,260],[500,265],[580,260],[720,250],[850,230]].map(([x,y],i) => (
                <circle key={i} cx={x} cy={y} r={3} fill="rgba(255,255,255,0.12)" />
              ))}
              <text x="500" y="278" fontFamily="monospace" fontSize="8"
                fill="rgba(255,255,255,0.15)" textAnchor="middle" letterSpacing="2">LIVE AUDIENCE</text>
            </svg>
          </div>
        </motion.div>

        {/* Feature cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
          <AdCard
            delay={0}
            icon="◈"
            title="Dynamic Placement"
            body="Ad surfaces that adapt to viewer position, attention, and context. Every placement is spatial-first."
          />
          <AdCard
            delay={0.1}
            icon="◎"
            title="Sponsor Integration"
            body="Virtual pitlane branding, trackside signage, and in-environment sponsor surfaces rendered in real-time."
          />
          <AdCard
            delay={0.2}
            icon="✦"
            title="Audience Intelligence"
            body="Deep spatial engagement analytics. Know exactly where attention lives inside the immersive environment."
          />
        </div>

        {/* Investor note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.9 }}
          style={{
            marginTop: '60px',
            padding: '28px 40px',
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '4px',
            display: 'flex',
            alignItems: 'center',
            gap: '24px',
          }}
        >
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--red)', flexShrink: 0, display: 'block' }} />
          <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.4)', lineHeight: 1.7, fontWeight: 300 }}>
            <strong style={{ color: 'rgba(255,255,255,0.7)', fontWeight: 400 }}>For investors:</strong> The global sports advertising market exceeds $60B annually.
            APEXA is building the infrastructure layer for where that spend moves next.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
