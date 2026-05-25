'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function WaitlistSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!name.trim() || !email.trim()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  const inputStyle = {
    width: '100%',
    padding: '18px 20px',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '2px',
    color: 'white',
    fontSize: '14px',
    fontFamily: 'var(--font-body)',
    fontWeight: 300,
    outline: 'none',
    transition: 'border-color 0.3s ease',
    letterSpacing: '0.02em',
  };

  return (
    <section
      id="waitlist"
      style={{
        background: 'linear-gradient(180deg, var(--black) 0%, #0d0c0a 100%)',
        padding: '160px 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top border line */}
      <div style={{
        position: 'absolute', top: 0, left: '10%', right: '10%',
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(192,57,43,0.4), transparent)',
      }} />

      <div style={{ maxWidth: '560px', margin: '0 auto', padding: '0 40px', textAlign: 'center' }}>
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '48px' }}
        >
          <span style={{ width: '30px', height: '1px', background: 'var(--red)' }} />
          <span style={{ fontSize: '11px', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase' }}>
            Invitation Only
          </span>
          <span style={{ width: '30px', height: '1px', background: 'var(--red)' }} />
        </motion.div>

        {!submitted ? (
          <>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(36px, 5vw, 60px)',
                fontWeight: 300,
                color: 'white',
                lineHeight: 1.1,
                marginBottom: '20px',
              }}
            >
              Get Early Access
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.9 }}
              style={{
                fontSize: '14px',
                color: 'rgba(255,255,255,0.3)',
                fontWeight: 300,
                lineHeight: 1.7,
                marginBottom: '56px',
              }}
            >
              APEXA is accepting a limited number of early access members.
              Join the waitlist to be first inside the experience.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.9 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
            >
              <input
                type="text"
                placeholder="Full name"
                value={name}
                onChange={e => setName(e.target.value)}
                style={inputStyle}
                onFocus={e => (e.target.style.borderColor = 'rgba(255,255,255,0.3)')}
                onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
              />
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                style={inputStyle}
                onFocus={e => (e.target.style.borderColor = 'rgba(255,255,255,0.3)')}
                onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
              />
              <button
                onClick={handleSubmit}
                disabled={loading || !name || !email}
                style={{
                  width: '100%',
                  padding: '18px',
                  background: loading ? 'rgba(192,57,43,0.5)' : (!name || !email) ? 'rgba(255,255,255,0.06)' : 'var(--red)',
                  border: 'none',
                  borderRadius: '2px',
                  color: (!name || !email) ? 'rgba(255,255,255,0.3)' : 'white',
                  fontSize: '12px',
                  letterSpacing: '0.18em',
                  fontFamily: 'var(--font-body)',
                  fontWeight: 500,
                  textTransform: 'uppercase',
                  cursor: (!name || !email) ? 'not-allowed' : 'pointer',
                  transition: 'all 0.3s ease',
                  marginTop: '4px',
                }}
              >
                {loading ? 'Securing your position...' : 'Get Early Access →'}
              </button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              style={{
                fontSize: '11px',
                color: 'rgba(255,255,255,0.2)',
                marginTop: '20px',
                letterSpacing: '0.05em',
              }}
            >
              No spam. No selling. Only signal.
            </motion.p>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            style={{
              padding: '60px 40px',
              background: 'rgba(192,57,43,0.06)',
              border: '1px solid rgba(192,57,43,0.2)',
              borderRadius: '6px',
            }}
          >
            <div style={{
              width: '48px', height: '48px',
              borderRadius: '50%',
              background: 'rgba(192,57,43,0.15)',
              border: '1px solid rgba(192,57,43,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 24px',
              fontSize: '20px',
            }}>
              ✓
            </div>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '32px',
              fontWeight: 300,
              color: 'white',
              marginBottom: '16px',
            }}>
              You're on the list.
            </h3>
            <p style={{
              fontSize: '14px',
              color: 'rgba(255,255,255,0.35)',
              lineHeight: 1.7,
              fontWeight: 300,
            }}>
              Welcome, {name.split(' ')[0]}. We'll be in touch when your access is ready.
              The future of sports is coming — and you'll be first inside it.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
