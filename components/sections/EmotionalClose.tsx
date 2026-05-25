'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function EmotionalClose() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1, 1.04]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.6]);

  return (
    <section
      ref={ref}
      style={{
        background: 'var(--black)',
        padding: '180px 0',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '80vh',
      }}
    >
      {/* Large ambient circle */}
      <motion.div
        style={{
          position: 'absolute',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(192,57,43,0.07) 0%, transparent 70%)',
          left: '50%',
          top: '50%',
          x: '-50%',
          y: '-50%',
          scale,
          opacity,
          pointerEvents: 'none',
        }}
      />

      {/* Rings */}
      {[1, 2, 3].map(i => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            width: `${i * 220}px`,
            height: `${i * 220}px`,
            borderRadius: '50%',
            border: '1px solid rgba(255,255,255,0.03)',
            left: '50%',
            top: '50%',
            x: '-50%',
            y: '-50%',
            scale,
          }}
        />
      ))}

      <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 24px' }}>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '48px' }}
        >
          <span style={{ width: '30px', height: '1px', background: 'rgba(255,255,255,0.2)' }} />
          <span style={{ fontSize: '10px', letterSpacing: '0.25em', color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase' }}>
            A new era
          </span>
          <span style={{ width: '30px', height: '1px', background: 'rgba(255,255,255,0.2)' }} />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.3, ease: [0.25, 0.1, 0.25, 1] }}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(44px, 7vw, 96px)',
            fontWeight: 300,
            lineHeight: 1.05,
            color: 'white',
            maxWidth: '800px',
            margin: '0 auto 36px',
            letterSpacing: '-0.01em',
          }}
        >
          The next era of<br />
          live sports<br />
          <em style={{ color: 'var(--red)', fontStyle: 'italic' }}>begins now.</em>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 1 }}
          style={{
            fontSize: '16px',
            color: 'rgba(255,255,255,0.3)',
            fontWeight: 300,
            maxWidth: '420px',
            margin: '0 auto 60px',
            lineHeight: 1.8,
          }}
        >
          Quiet. Inevitable. The shift is already in motion.
          The question isn't whether — it's who gets there first.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.9 }}
          onClick={() => document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })}
          style={{
            background: 'transparent',
            border: '1px solid rgba(255,255,255,0.2)',
            color: 'rgba(255,255,255,0.7)',
            cursor: 'pointer',
            fontSize: '12px',
            letterSpacing: '0.18em',
            fontFamily: 'var(--font-body)',
            fontWeight: 400,
            padding: '18px 44px',
            borderRadius: '2px',
            textTransform: 'uppercase',
            transition: 'all 0.4s ease',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLButtonElement).style.background = 'white';
            (e.currentTarget as HTMLButtonElement).style.color = 'var(--black)';
            (e.currentTarget as HTMLButtonElement).style.borderColor = 'white';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
            (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.7)';
            (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.2)';
          }}
        >
          Secure Your Position
        </motion.button>
      </div>
    </section>
  );
}
