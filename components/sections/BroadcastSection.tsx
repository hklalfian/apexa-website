'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function BroadcastSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const xLeft = useTransform(scrollYProgress, [0.1, 0.6], ['-40px', '0px']);
  const xRight = useTransform(scrollYProgress, [0.1, 0.6], ['40px', '0px']);
  const opacityFade = useTransform(scrollYProgress, [0.1, 0.5], [0, 1]);

  return (
    <section
      ref={ref}
      style={{
        background: 'linear-gradient(180deg, #0a0908 0%, #0f0e0c 50%, #0a0908 100%)',
        padding: '160px 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 40px' }}>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '80px' }}
        >
          <span style={{ width: '40px', height: '1px', background: 'var(--red)' }} />
          <span style={{ fontSize: '11px', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase' }}>
            06 — The Evolution of Broadcasting
          </span>
        </motion.div>

        {/* Center headline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ textAlign: 'center', marginBottom: '100px' }}
        >
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(36px, 5vw, 72px)',
            fontWeight: 300,
            color: 'white',
            lineHeight: 1.1,
            marginBottom: '24px',
          }}>
            Flat screens had their era.
          </h2>
          <p style={{
            fontSize: '16px',
            color: 'rgba(255,255,255,0.35)',
            fontWeight: 300,
            maxWidth: '420px',
            margin: '0 auto',
            lineHeight: 1.8,
          }}>
            Sports broadcasting hasn't fundamentally changed in 50 years. APEXA is what comes next.
          </p>
        </motion.div>

        {/* Before vs After comparison */}
        <motion.div style={{ opacity: opacityFade }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto 1fr',
            gap: '32px',
            alignItems: 'center',
          }}>
            {/* Before — flat broadcast */}
            <motion.div style={{ x: xLeft }}>
              <div style={{
                padding: '40px',
                background: 'rgba(255,255,255,0.015)',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '4px',
              }}>
                <div style={{
                  fontSize: '10px', letterSpacing: '0.2em',
                  color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', marginBottom: '24px',
                }}>Before</div>

                {/* Old TV mockup */}
                <svg viewBox="0 0 320 200" style={{ width: '100%', marginBottom: '28px', opacity: 0.6 }} xmlns="http://www.w3.org/2000/svg">
                  <rect x="20" y="10" width="280" height="160" rx="6" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
                  <rect x="30" y="20" width="260" height="140" rx="4" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                  <line x1="20" y1="180" x2="120" y2="190" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />
                  <line x1="300" y1="180" x2="200" y2="190" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />
                  <rect x="120" y="188" width="80" height="6" rx="3" fill="rgba(255,255,255,0.06)" />
                  <text x="160" y="97" fontFamily="Georgia, serif" fontSize="14" fill="rgba(255,255,255,0.1)" textAnchor="middle">2D Broadcast</text>
                  <line x1="30" y1="175" x2="290" y2="175" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
                </svg>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {['Fixed single camera angle', 'Passive viewing experience', 'Zero spatial presence', 'No viewer agency'].map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ width: '16px', height: '1px', background: 'rgba(255,255,255,0.15)', display: 'block', flexShrink: 0 }} />
                      <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.3)', fontWeight: 300 }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Divider arrow */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '1px', height: '40px', background: 'rgba(255,255,255,0.08)' }} />
              <div style={{
                width: '44px', height: '44px', borderRadius: '50%',
                background: 'rgba(192,57,43,0.12)',
                border: '1px solid rgba(192,57,43,0.25)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '18px', color: 'var(--red)',
              }}>→</div>
              <div style={{ width: '1px', height: '40px', background: 'rgba(255,255,255,0.08)' }} />
            </div>

            {/* After — APEXA */}
            <motion.div style={{ x: xRight }}>
              <div style={{
                padding: '40px',
                background: 'rgba(192,57,43,0.04)',
                border: '1px solid rgba(192,57,43,0.15)',
                borderRadius: '4px',
                position: 'relative',
              }}>
                <div style={{
                  fontSize: '10px', letterSpacing: '0.2em',
                  color: 'rgba(192,57,43,0.7)', textTransform: 'uppercase', marginBottom: '24px',
                }}>APEXA</div>

                {/* VR mockup */}
                <svg viewBox="0 0 320 200" style={{ width: '100%', marginBottom: '28px' }} xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <radialGradient id="vr_glow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="rgba(192,57,43,0.15)" />
                      <stop offset="100%" stopColor="rgba(0,0,0,0)" />
                    </radialGradient>
                  </defs>
                  <ellipse cx="160" cy="100" rx="140" ry="80" fill="url(#vr_glow)" />
                  <rect x="40" y="60" width="240" height="80" rx="40"
                    fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
                  <ellipse cx="110" cy="100" rx="45" ry="32"
                    fill="rgba(192,57,43,0.06)" stroke="rgba(192,57,43,0.25)" strokeWidth="1" />
                  <ellipse cx="210" cy="100" rx="45" ry="32"
                    fill="rgba(192,57,43,0.06)" stroke="rgba(192,57,43,0.25)" strokeWidth="1" />
                  <line x1="155" y1="100" x2="165" y2="100" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
                  {/* Floating data points */}
                  <circle cx="60" cy="40" r="3" fill="rgba(192,57,43,0.6)" />
                  <line x1="60" y1="43" x2="75" y2="58" stroke="rgba(192,57,43,0.2)" strokeWidth="0.8" strokeDasharray="3 3" />
                  <circle cx="260" cy="40" r="3" fill="rgba(255,255,255,0.3)" />
                  <circle cx="160" cy="165" r="3" fill="rgba(255,255,255,0.2)" />
                </svg>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {['Full 6DOF spatial presence', 'Choose your own perspective', 'Real-time telemetry overlay', 'Live social spatial viewing'].map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--red)', display: 'block', flexShrink: 0 }} />
                      <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.65)', fontWeight: 300 }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom stat */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.9 }}
          style={{ textAlign: 'center', marginTop: '100px' }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '24px',
            padding: '24px 48px',
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '4px',
          }}>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '48px', fontWeight: 300, color: 'white', lineHeight: 1 }}>$180B</div>
              <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em', marginTop: '4px' }}>Global sports media market</div>
            </div>
            <div style={{ width: '1px', height: '50px', background: 'rgba(255,255,255,0.08)' }} />
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '48px', fontWeight: 300, color: 'var(--red)', lineHeight: 1 }}>0%</div>
              <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em', marginTop: '4px' }}>Currently immersive</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
