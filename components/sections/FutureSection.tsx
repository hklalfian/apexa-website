'use client';

import { motion } from 'framer-motion';

const SportCard = ({ sport, status, delay }: { sport: string; status: string; delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.7 }}
    style={{
      padding: '28px 24px',
      background: 'rgba(255,255,255,0.02)',
      border: '1px solid rgba(255,255,255,0.06)',
      borderRadius: '4px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
    }}
  >
    <div style={{ fontSize: '11px', letterSpacing: '0.18em', color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase' }}>{sport}</div>
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: '8px',
      padding: '4px 10px',
      background: status === 'Launch' ? 'rgba(192,57,43,0.1)' : 'rgba(255,255,255,0.04)',
      border: `1px solid ${status === 'Launch' ? 'rgba(192,57,43,0.25)' : 'rgba(255,255,255,0.07)'}`,
      borderRadius: '2px',
      alignSelf: 'flex-start',
    }}>
      <span style={{
        width: '5px', height: '5px', borderRadius: '50%',
        background: status === 'Launch' ? 'var(--red)' : 'rgba(255,255,255,0.2)',
        display: 'block',
      }} />
      <span style={{
        fontSize: '10px', letterSpacing: '0.1em',
        color: status === 'Launch' ? 'rgba(192,57,43,0.8)' : 'rgba(255,255,255,0.25)',
      }}>{status}</span>
    </div>
  </motion.div>
);

export default function FutureSection() {
  return (
    <section
      style={{
        background: 'var(--black)',
        padding: '160px 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Ambient left glow */}
      <div style={{
        position: 'absolute', bottom: '0', left: '-15%',
        width: '50%', height: '50%',
        background: 'radial-gradient(ellipse, rgba(192,57,43,0.04) 0%, transparent 70%)',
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
            08 — Global Expansion
          </span>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center', marginBottom: '80px' }}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(38px, 5vw, 70px)',
              fontWeight: 300,
              lineHeight: 1.05,
              color: 'white',
              marginBottom: '32px',
            }}>
              Motorsport<br />
              is the<br />
              <em style={{ color: 'rgba(255,255,255,0.4)', fontStyle: 'italic' }}>beginning.</em>
            </h2>
            <p style={{
              fontSize: '15px',
              color: 'rgba(255,255,255,0.35)',
              lineHeight: 1.8,
              fontWeight: 300,
              maxWidth: '360px',
            }}>
              We're starting with the most cinematic sport on earth.
              Then we're bringing every major live sport into the spatial era.
            </p>
          </motion.div>

          {/* Sport grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <SportCard sport="Formula Racing" status="Launch" delay={0} />
            <SportCard sport="Football" status="2026" delay={0.05} />
            <SportCard sport="UFC / MMA" status="2026" delay={0.1} />
            <SportCard sport="Basketball" status="2027" delay={0.15} />
            <SportCard sport="Tennis" status="2027" delay={0.2} />
            <SportCard sport="Live Concerts" status="2027" delay={0.25} />
          </div>
        </div>

        {/* Scale visual */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 1 }}
          style={{
            padding: '56px',
            background: 'rgba(255,255,255,0.015)',
            border: '1px solid rgba(255,255,255,0.05)',
            borderRadius: '6px',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: '11px', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', marginBottom: '32px' }}>
            Market Opportunity
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '64px', flexWrap: 'wrap' }}>
            {[
              { num: '3.5B', label: 'Global sports fans' },
              { num: '$500B', label: 'Sports industry value' },
              { num: '2028', label: 'Spatial computing mainstream' },
            ].map((item, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(36px, 4vw, 56px)',
                  fontWeight: 300,
                  color: i === 2 ? 'var(--red)' : 'white',
                  lineHeight: 1,
                  marginBottom: '8px',
                }}>{item.num}</div>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.06em' }}>{item.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
