'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const PresenceCard = ({ delay, title, sub, metric, unit }: {
  delay: number; title: string; sub: string; metric: string; unit: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ delay, duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
    style={{
      padding: '36px',
      background: 'rgba(255,255,255,0.03)',
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(255,255,255,0.07)',
      borderRadius: '4px',
      position: 'relative',
      overflow: 'hidden',
    }}
  >
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0,
      height: '1px',
      background: 'linear-gradient(90deg, transparent, rgba(192,57,43,0.5), transparent)',
    }} />
    <div style={{
      fontFamily: 'var(--font-display)',
      fontSize: '52px',
      fontWeight: 300,
      color: 'white',
      lineHeight: 1,
      marginBottom: '4px',
    }}>
      {metric}<span style={{ fontSize: '22px', color: 'rgba(255,255,255,0.35)' }}>{unit}</span>
    </div>
    <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.55)', letterSpacing: '0.06em', marginBottom: '8px' }}>{title}</div>
    <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.25)', fontWeight: 300 }}>{sub}</div>
  </motion.div>
);

export default function PresenceSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0px', '-40px']);

  return (
    <section
      id="presence"
      ref={ref}
      style={{
        background: 'var(--black)',
        padding: '160px 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* BG ambient */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '-20%',
        width: '60%',
        height: '60%',
        borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(192,57,43,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 40px' }}>
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '80px' }}
        >
          <span style={{ width: '40px', height: '1px', background: 'var(--red)' }} />
          <span style={{ fontSize: '11px', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase' }}>
            02 — Presence
          </span>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
          {/* Left: Big Text */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(48px, 6vw, 82px)',
                fontWeight: 300,
                lineHeight: 1.05,
                color: 'white',
                marginBottom: '36px',
              }}
            >
              Presence<br />
              <em style={{ color: 'rgba(255,255,255,0.45)', fontStyle: 'italic' }}>changes</em><br />
              everything.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.9 }}
              style={{
                fontSize: '16px',
                lineHeight: 1.8,
                color: 'rgba(255,255,255,0.4)',
                fontWeight: 300,
                maxWidth: '380px',
                marginBottom: '48px',
              }}
            >
              Standing trackside as engines ignite. Feeling the pitlane atmosphere from inside the garage.
              APEXA doesn't stream sport — it transports you there.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.8 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
            >
              {['Trackside immersion', 'Cockpit point-of-view', 'Pitlane atmosphere', 'Spatial audio environment'].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--red)', display: 'block' }} />
                  <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.45)', letterSpacing: '0.04em' }}>{item}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Cards */}
          <motion.div style={{ display: 'flex', flexDirection: 'column', gap: '16px', y }}>
            <PresenceCard delay={0} title="Field of View" sub="Cinematic 180° spatial capture" metric="180" unit="°" />
            <PresenceCard delay={0.1} title="Latency" sub="Near real-time spatial transmission" metric="< 80" unit="ms" />
            <PresenceCard delay={0.2} title="Audio Channels" sub="Spatial audio layers active" metric="48" unit="ch" />
          </motion.div>
        </div>
      </div>

      {/* Visual divider */}
      <div style={{
        marginTop: '120px',
        borderTop: '1px solid rgba(255,255,255,0.05)',
      }} />

      <style>{`
        @media (max-width: 900px) {
          #presence .grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
