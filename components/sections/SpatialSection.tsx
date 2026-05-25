'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const ViewCard = ({ title, sub, active, delay }: { title: string; sub: string; active?: boolean; delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
    style={{
      padding: '24px 28px',
      background: active ? 'rgba(192,57,43,0.08)' : 'rgba(255,255,255,0.02)',
      border: `1px solid ${active ? 'rgba(192,57,43,0.3)' : 'rgba(255,255,255,0.07)'}`,
      borderRadius: '4px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      position: 'relative',
    }}
  >
    {active && (
      <span style={{
        position: 'absolute', top: '12px', right: '14px',
        fontSize: '9px', letterSpacing: '0.15em', color: 'var(--red)',
        textTransform: 'uppercase',
      }}>Active</span>
    )}
    <div style={{ fontSize: '14px', color: active ? 'white' : 'rgba(255,255,255,0.6)', marginBottom: '6px', letterSpacing: '0.02em' }}>{title}</div>
    <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)', fontWeight: 300 }}>{sub}</div>
  </motion.div>
);

export default function SpatialSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-3, 3]);

  return (
    <section
      id="technology"
      ref={ref}
      style={{
        background: '#0a0908',
        padding: '160px 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Ambient glow top right */}
      <div style={{
        position: 'absolute', top: '-10%', right: '-10%',
        width: '50%', height: '50%', borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(192,57,43,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 40px' }}>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '80px' }}
        >
          <span style={{ width: '40px', height: '1px', background: 'var(--red)' }} />
          <span style={{ fontSize: '11px', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase' }}>
            04 — Spatial Viewing Technology
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(40px, 5.5vw, 78px)',
            fontWeight: 300,
            lineHeight: 1.05,
            color: 'white',
            maxWidth: '700px',
            marginBottom: '80px',
          }}
        >
          Your perspective.<br />
          <em style={{ color: 'rgba(255,255,255,0.4)', fontStyle: 'italic' }}>Infinite possibilities.</em>
        </motion.h2>

        {/* Main visual + side panel */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: '32px', alignItems: 'start' }}>
          {/* Central spatial UI mock */}
          <motion.div
            style={{ rotate }}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div style={{
              position: 'relative',
              borderRadius: '12px',
              overflow: 'hidden',
              border: '1px solid rgba(255,255,255,0.08)',
              background: 'rgba(255,255,255,0.01)',
              aspectRatio: '16/9',
            }}>
              <svg viewBox="0 0 900 506" style={{ width: '100%', height: '100%' }} xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <radialGradient id="sg1" cx="50%" cy="50%" r="60%">
                    <stop offset="0%" stopColor="#1a1612" />
                    <stop offset="100%" stopColor="#0a0908" />
                  </radialGradient>
                  <filter id="sglow">
                    <feGaussianBlur stdDeviation="4" result="blur"/>
                    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                  </filter>
                </defs>
                <rect width="900" height="506" fill="url(#sg1)" />

                {/* Grid floor perspective */}
                {[...Array(12)].map((_, i) => (
                  <line key={`h${i}`}
                    x1={0} y1={280 + i * 22}
                    x2={900} y2={280 + i * 22}
                    stroke="rgba(255,255,255,0.03)" strokeWidth="0.8"
                  />
                ))}
                {[...Array(20)].map((_, i) => (
                  <line key={`v${i}`}
                    x1={450 + (i - 10) * 50} y1={280}
                    x2={450 + (i - 10) * 200} y2={506}
                    stroke="rgba(255,255,255,0.025)" strokeWidth="0.8"
                  />
                ))}

                {/* Horizon */}
                <line x1="0" y1="280" x2="900" y2="280" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />

                {/* Central floating UI panels */}
                {/* Main view window */}
                <rect x="200" y="60" width="500" height="200" rx="8"
                  fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />
                <text x="450" y="155" fontFamily="Georgia, serif" fontSize="18"
                  fill="rgba(255,255,255,0.15)" textAnchor="middle" fontStyle="italic">
                  Cockpit — Live View
                </text>
                <rect x="200" y="60" width="500" height="3" rx="1" fill="rgba(192,57,43,0.5)" />

                {/* Left mini panel */}
                <rect x="50" y="100" width="130" height="90" rx="6"
                  fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
                <text x="115" y="122" fontFamily="monospace" fontSize="8"
                  fill="rgba(255,255,255,0.3)" textAnchor="middle" letterSpacing="1">TRACKSIDE</text>
                <rect x="65" y="132" width="100" height="42" rx="4" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5"/>

                {/* Right mini panel */}
                <rect x="720" y="100" width="130" height="90" rx="6"
                  fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
                <text x="785" y="122" fontFamily="monospace" fontSize="8"
                  fill="rgba(255,255,255,0.3)" textAnchor="middle" letterSpacing="1">AERIAL</text>
                <rect x="735" y="132" width="100" height="42" rx="4" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5"/>

                {/* Connecting lines */}
                <line x1="180" y1="145" x2="200" y2="145" stroke="rgba(255,255,255,0.06)" strokeWidth="0.8" strokeDasharray="4 3" />
                <line x1="700" y1="145" x2="720" y2="145" stroke="rgba(255,255,255,0.06)" strokeWidth="0.8" strokeDasharray="4 3" />

                {/* Bottom controls */}
                <rect x="300" y="290" width="300" height="44" rx="22"
                  fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" />
                {['●', '◎', '✦', '◈', '◉'].map((icon, i) => (
                  <text key={i} x={330 + i * 50} y="318" fontFamily="monospace" fontSize="11"
                    fill={i === 0 ? 'rgba(192,57,43,0.8)' : 'rgba(255,255,255,0.2)'} textAnchor="middle">
                    {icon}
                  </text>
                ))}

                {/* Spatial depth indicators */}
                <ellipse cx="450" cy="450" rx="300" ry="30" fill="none"
                  stroke="rgba(255,255,255,0.04)" strokeWidth="1" strokeDasharray="6 8" />
                <ellipse cx="450" cy="450" rx="200" ry="18" fill="none"
                  stroke="rgba(192,57,43,0.06)" strokeWidth="0.8" strokeDasharray="6 8" />

                {/* Corner marks */}
                {[[0,0,1,0,0,1],[899,0,-1,0,0,1],[0,505,1,0,0,-1],[899,505,-1,0,0,-1]].map(([x,y,dx1,dy1,dx2,dy2],i) => (
                  <g key={i}>
                    <line x1={x} y1={y} x2={x + dx1 * 20} y2={y + dy1 * 20}
                      stroke="rgba(192,57,43,0.4)" strokeWidth="1" />
                    <line x1={x} y1={y} x2={x + dx2 * 20} y2={y + dy2 * 20}
                      stroke="rgba(192,57,43,0.4)" strokeWidth="1" />
                  </g>
                ))}
              </svg>
            </div>
          </motion.div>

          {/* Side view selector */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingTop: '8px' }}>
            <div style={{ fontSize: '10px', letterSpacing: '0.18em', color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', marginBottom: '8px' }}>
              Viewing Perspectives
            </div>
            <ViewCard title="Cockpit POV" sub="Driver's seat immersion" active delay={0} />
            <ViewCard title="Trackside" sub="Pitlane & corner views" delay={0.05} />
            <ViewCard title="Aerial" sub="Bird's eye spatial view" delay={0.1} />
            <ViewCard title="Garage" sub="Team operations view" delay={0.15} />
            <ViewCard title="Director Cut" sub="AI-curated broadcast" delay={0.2} />
          </div>
        </div>
      </div>
    </section>
  );
}
