'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const FloatingOverlay = ({ top, left, right, label, value, delay }: {
  top?: string; left?: string; right?: string; label: string; value: string; delay: number;
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.8, ease: 'easeOut' }}
    style={{
      position: 'absolute',
      top, left, right,
      padding: '10px 16px',
      background: 'rgba(10,9,8,0.7)',
      backdropFilter: 'blur(16px)',
      border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: '4px',
      zIndex: 10,
    }}
  >
    <div style={{ fontSize: '9px', letterSpacing: '0.18em', color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', marginBottom: '3px' }}>{label}</div>
    <div style={{ fontSize: '15px', fontFamily: 'var(--font-display)', color: 'white', fontWeight: 300 }}>{value}</div>
  </motion.div>
);

export default function ImmersionSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const lineWidth = useTransform(scrollYProgress, [0.1, 0.5], ['0%', '100%']);

  return (
    <section
      ref={ref}
      style={{
        background: 'linear-gradient(180deg, var(--black) 0%, #0d0c0a 50%, var(--black) 100%)',
        padding: '160px 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 40px' }}>
        {/* Label */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '100px' }}
        >
          <span style={{ width: '40px', height: '1px', background: 'var(--red)' }} />
          <span style={{ fontSize: '11px', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase' }}>
            03 — Inside The Experience
          </span>
        </motion.div>

        {/* Central visual */}
        <div style={{ position: 'relative', marginBottom: '100px' }}>
          {/* SVG cinematic race scene */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
            style={{
              position: 'relative',
              borderRadius: '6px',
              overflow: 'hidden',
              border: '1px solid rgba(255,255,255,0.07)',
              background: 'rgba(255,255,255,0.02)',
              aspectRatio: '16/7',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg viewBox="0 0 1200 525" style={{ width: '100%', height: '100%' }} xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="rg1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0a0908" />
                  <stop offset="50%" stopColor="#141210" />
                  <stop offset="100%" stopColor="#0a0908" />
                </linearGradient>
                <radialGradient id="spotlight" cx="50%" cy="60%" r="50%">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.06)" />
                  <stop offset="100%" stopColor="rgba(0,0,0,0)" />
                </radialGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                  <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
              </defs>
              <rect width="1200" height="525" fill="url(#rg1)" />
              <rect width="1200" height="525" fill="url(#spotlight)" />

              {/* Horizon line */}
              <line x1="0" y1="280" x2="1200" y2="280" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />

              {/* Track perspective lines */}
              <path d="M600 525 L350 280 L500 280 L600 380 L700 280 L850 280 Z" fill="rgba(255,255,255,0.015)" />
              <line x1="600" y1="525" x2="350" y2="280" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <line x1="600" y1="525" x2="850" y2="280" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

              {/* Abstract car silhouette */}
              <g transform="translate(480, 320)">
                <ellipse cx="120" cy="60" rx="120" ry="18" fill="rgba(255,255,255,0.03)" />
                <rect x="20" y="25" width="200" height="32" rx="8" fill="rgba(255,255,255,0.07)" />
                <rect x="50" y="10" width="140" height="28" rx="6" fill="rgba(255,255,255,0.05)" />
                {/* Red accent stripe */}
                <rect x="20" y="42" width="200" height="2" rx="1" fill="var(--red)" opacity="0.7" />
                {/* Wheels */}
                <ellipse cx="55" cy="57" rx="20" ry="10" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.15)" strokeWidth="0.8" />
                <ellipse cx="185" cy="57" rx="20" ry="10" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.15)" strokeWidth="0.8" />
                {/* Headlight glow */}
                <ellipse cx="215" cy="35" rx="8" ry="4" fill="rgba(192,57,43,0.6)" filter="url(#glow)" />
              </g>

              {/* Spatial UI overlays */}
              {/* Telemetry bars */}
              <g transform="translate(60, 60)">
                <rect x="0" y="0" width="130" height="100" rx="4" fill="rgba(10,9,8,0.6)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
                <text x="10" y="18" fontFamily="monospace" fontSize="8" fill="rgba(255,255,255,0.35)" letterSpacing="1">TELEMETRY</text>
                {[
                  { label: 'Speed', val: 312, max: 360, unit: 'km/h' },
                  { label: 'Throttle', val: 94, max: 100, unit: '%' },
                  { label: 'Brake', val: 0, max: 100, unit: '%' },
                ].map((item, i) => (
                  <g key={i} transform={`translate(8, ${30 + i * 24})`}>
                    <text x="0" y="8" fontFamily="monospace" fontSize="7" fill="rgba(255,255,255,0.3)">{item.label}</text>
                    <rect x="0" y="12" width="114" height="4" rx="2" fill="rgba(255,255,255,0.05)" />
                    <rect x="0" y="12" width={`${(item.val / item.max) * 114}`} height="4" rx="2" fill={i === 0 ? 'rgba(192,57,43,0.8)' : 'rgba(255,255,255,0.4)'} />
                    <text x="116" y="16" fontFamily="monospace" fontSize="7" fill="rgba(255,255,255,0.5)" textAnchor="end">{item.val}</text>
                  </g>
                ))}
              </g>

              {/* Lap time */}
              <g transform="translate(1010, 60)">
                <rect x="0" y="0" width="130" height="70" rx="4" fill="rgba(10,9,8,0.6)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
                <text x="10" y="18" fontFamily="monospace" fontSize="8" fill="rgba(255,255,255,0.35)" letterSpacing="1">LAP TIME</text>
                <text x="65" y="50" fontFamily="monospace" fontSize="22" fill="white" textAnchor="middle" fontWeight="300">1:23.451</text>
              </g>

              {/* Position indicator */}
              <g transform="translate(535, 60)">
                <rect x="0" y="0" width="130" height="55" rx="4" fill="rgba(192,57,43,0.12)" stroke="rgba(192,57,43,0.25)" strokeWidth="0.8" />
                <text x="10" y="18" fontFamily="monospace" fontSize="8" fill="rgba(192,57,43,0.7)" letterSpacing="1">POSITION</text>
                <text x="65" y="42" fontFamily="monospace" fontSize="28" fill="white" textAnchor="middle">P1</text>
              </g>

              {/* Scanning line animation would be here */}
              <line x1="0" y1="200" x2="1200" y2="200" stroke="rgba(192,57,43,0.08)" strokeWidth="0.5" strokeDasharray="8 12" />
              <line x1="0" y1="340" x2="1200" y2="340" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" strokeDasharray="8 12" />

              {/* Corner markers */}
              <rect x="0" y="0" width="30" height="1" fill="rgba(192,57,43,0.5)" />
              <rect x="0" y="0" width="1" height="30" fill="rgba(192,57,43,0.5)" />
              <rect x="1170" y="0" width="30" height="1" fill="rgba(192,57,43,0.5)" />
              <rect x="1199" y="0" width="1" height="30" fill="rgba(192,57,43,0.5)" />
              <rect x="0" y="524" width="30" height="1" fill="rgba(192,57,43,0.5)" />
              <rect x="0" y="495" width="1" height="30" fill="rgba(192,57,43,0.5)" />
            </svg>

            {/* Floating overlays on top of SVG */}
            <FloatingOverlay top="12px" right="180px" label="View Mode" value="Cockpit POV" delay={0.4} />
          </motion.div>
        </div>

        {/* Animated progress line */}
        <div style={{ marginBottom: '80px', position: 'relative', height: '1px', background: 'rgba(255,255,255,0.05)' }}>
          <motion.div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: lineWidth, background: 'var(--red)' }} />
        </div>

        {/* Bottom text */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '60px' }}>
          {[
            { title: 'Lived. Not watched.', body: 'APEXA reframes what it means to experience sport. This is presence beyond broadcast.' },
            { title: 'Every angle. Your choice.', body: 'Switch between cockpit, trackside, and aerial in real time. You control the perspective.' },
            { title: 'Data meets immersion.', body: 'Live telemetry, spatial overlays, and race data fused into one seamless visual layer.' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.8 }}
            >
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '22px',
                fontWeight: 400,
                color: 'white',
                marginBottom: '12px',
                letterSpacing: '0.01em',
              }}>{item.title}</h3>
              <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.35)', lineHeight: 1.75, fontWeight: 300 }}>{item.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
