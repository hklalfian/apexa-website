'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer style={{
      background: '#080706',
      borderTop: '1px solid rgba(255,255,255,0.05)',
      padding: '64px 0 40px',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 40px' }}>
        {/* Top row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr 1fr',
          gap: '40px',
          marginBottom: '60px',
          paddingBottom: '60px',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
        }}>
          {/* Logo + tagline */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: '20px',
                fontWeight: 600,
                letterSpacing: '0.15em',
                color: 'white',
              }}>APEXA</span>
              <span style={{
                width: '5px', height: '5px', borderRadius: '50%',
                background: 'var(--red)', display: 'block',
              }} />
            </div>
            <p style={{
              fontSize: '12px',
              color: 'rgba(255,255,255,0.25)',
              lineHeight: 1.7,
              fontWeight: 300,
              maxWidth: '200px',
            }}>
              The future of immersive sports broadcasting.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <div style={{ fontSize: '10px', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', marginBottom: '20px' }}>
              Navigate
            </div>
            {[
              { label: 'Experience', id: 'experience' },
              { label: 'Technology', id: 'technology' },
              { label: 'Advertising', id: 'advertising' },
              { label: 'Early Access', id: 'waitlist' },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                style={{
                  display: 'block',
                  background: 'none', border: 'none',
                  cursor: 'pointer',
                  color: 'rgba(255,255,255,0.35)',
                  fontSize: '13px',
                  fontFamily: 'var(--font-body)',
                  fontWeight: 300,
                  marginBottom: '10px',
                  padding: 0,
                  textAlign: 'left',
                  transition: 'color 0.3s',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.75)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.35)')}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Investors */}
          <div>
            <div style={{ fontSize: '10px', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', marginBottom: '20px' }}>
              Investors
            </div>
            <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.3)', lineHeight: 1.7, fontWeight: 300, marginBottom: '14px' }}>
              Seeking strategic partners for the future of immersive sports media.
            </p>
            <a
              href="mailto:invest@apexa.io"
              style={{
                fontSize: '13px',
                color: 'rgba(192,57,43,0.7)',
                textDecoration: 'none',
                letterSpacing: '0.02em',
                transition: 'color 0.3s',
              }}
              onMouseEnter={e => ((e.target as HTMLAnchorElement).style.color = 'rgba(192,57,43,1)')}
              onMouseLeave={e => ((e.target as HTMLAnchorElement).style.color = 'rgba(192,57,43,0.7)')}
            >
              invest@apexa.io →
            </a>
          </div>

          {/* Social */}
          <div>
            <div style={{ fontSize: '10px', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', marginBottom: '20px' }}>
              Connect
            </div>
            {['X / Twitter', 'LinkedIn', 'Instagram'].map(s => (
              <div
                key={s}
                style={{
                  fontSize: '13px',
                  color: 'rgba(255,255,255,0.3)',
                  marginBottom: '10px',
                  cursor: 'pointer',
                  transition: 'color 0.3s',
                  fontWeight: 300,
                }}
                onMouseEnter={e => ((e.currentTarget as HTMLDivElement).style.color = 'rgba(255,255,255,0.7)')}
                onMouseLeave={e => ((e.currentTarget as HTMLDivElement).style.color = 'rgba(255,255,255,0.3)')}
              >
                {s}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
        }}>
          <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.2)', fontWeight: 300 }}>
            © 2025 APEXA. All rights reserved.
          </span>
          <div style={{ display: 'flex', gap: '28px' }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(link => (
              <span
                key={link}
                style={{
                  fontSize: '12px',
                  color: 'rgba(255,255,255,0.2)',
                  cursor: 'pointer',
                  fontWeight: 300,
                  transition: 'color 0.3s',
                }}
                onMouseEnter={e => ((e.currentTarget as HTMLSpanElement).style.color = 'rgba(255,255,255,0.5)')}
                onMouseLeave={e => ((e.currentTarget as HTMLSpanElement).style.color = 'rgba(255,255,255,0.2)')}
              >
                {link}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
