'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export default function VRJourneySection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });

  // Scene transitions: 0-0.25 = VR on, 0.25-0.5 = entering, 0.5-0.75 = cockpit, 0.75-1 = full F1
  const phase = smooth;

  // Human figure opacity
  const humanOpacity = useTransform(phase, [0, 0.08, 0.35, 0.5], [0, 1, 1, 0]);
  const humanScale = useTransform(phase, [0, 0.08, 0.4, 0.5], [0.85, 1, 1.05, 1.15]);

  // VR headset glow
  const vrGlow = useTransform(phase, [0.05, 0.2, 0.4], [0, 1, 0]);

  // Portal / tunnel effect
  const portalScale = useTransform(phase, [0.2, 0.55], [0, 1]);
  const portalOpacity = useTransform(phase, [0.2, 0.32, 0.62, 0.72], [0, 1, 1, 0]);

  // F1 scene
  const f1Opacity = useTransform(phase, [0.5, 0.68, 1], [0, 1, 1]);
  const f1Scale = useTransform(phase, [0.5, 0.75, 1], [0.75, 1, 1.08]);
  const f1Y = useTransform(phase, [0.5, 0.75], [60, 0]);

  // Speed lines
  const speedOpacity = useTransform(phase, [0.65, 0.78, 1], [0, 1, 1]);

  // Text overlays
  const text1Opacity = useTransform(phase, [0, 0.06, 0.22, 0.3], [0, 1, 1, 0]);
  const text2Opacity = useTransform(phase, [0.28, 0.38, 0.52, 0.6], [0, 1, 1, 0]);
  const text3Opacity = useTransform(phase, [0.62, 0.72, 1], [0, 1, 1]);

  return (
    <section
      id="vr-journey"
      ref={ref}
      style={{ position: 'relative', height: '500vh', background: 'var(--black)' }}
    >
      {/* Sticky viewport */}
      <div style={{
        position: 'sticky', top: 0, height: '100vh',
        overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {/* Background ambient */}
        <div style={{ position: 'absolute', inset: 0, background: '#060504' }} />

        {/* === SCENE 1: Human putting on VR headset === */}
        <motion.div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          opacity: humanOpacity,
        }}>
          {/* Ambient red glow behind figure */}
          <motion.div style={{
            position: 'absolute', width: '600px', height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse, rgba(192,57,43,0.12) 0%, transparent 65%)',
            opacity: vrGlow,
          }} />

          {/* Human figure SVG */}
          <motion.div style={{ scale: humanScale, position: 'relative' }}>
            <svg viewBox="0 0 400 520" width="340" style={{ display: 'block' }} xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient id="bodyGrad" cx="50%" cy="40%" r="55%">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.12)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0.03)" />
                </radialGradient>
                <radialGradient id="vrGlow2" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(192,57,43,0.6)" />
                  <stop offset="100%" stopColor="rgba(192,57,43,0)" />
                </radialGradient>
                <filter id="softGlow">
                  <feGaussianBlur stdDeviation="6" result="blur" />
                  <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
              </defs>

              {/* Floor shadow */}
              <ellipse cx="200" cy="500" rx="90" ry="12" fill="rgba(0,0,0,0.5)" />

              {/* Body silhouette */}
              {/* Legs */}
              <rect x="155" y="340" width="38" height="140" rx="12" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" />
              <rect x="207" y="340" width="38" height="140" rx="12" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" />

              {/* Torso */}
              <rect x="138" y="195" width="124" height="158" rx="16" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />

              {/* Left arm - raised holding headset */}
              <path d="M138 230 Q80 190 75 155 Q72 135 90 130 Q110 128 115 155 Q120 180 138 210"
                fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.1)" strokeWidth="8" strokeLinecap="round" />
              {/* Right arm - raised holding headset */}
              <path d="M262 230 Q320 190 325 155 Q328 135 310 130 Q290 128 285 155 Q280 180 262 210"
                fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.1)" strokeWidth="8" strokeLinecap="round" />

              {/* Hands near headset */}
              <ellipse cx="88" cy="128" rx="16" ry="12" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.15)" strokeWidth="0.8" />
              <ellipse cx="312" cy="128" rx="16" ry="12" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.15)" strokeWidth="0.8" />

              {/* Neck */}
              <rect x="185" y="155" width="30" height="42" rx="8" fill="rgba(255,255,255,0.07)" />

              {/* Head */}
              <ellipse cx="200" cy="138" rx="48" ry="55" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" />

              {/* VR HEADSET on face */}
              <rect x="155" y="108" width="90" height="50" rx="10"
                fill="rgba(20,18,16,0.9)" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" />
              {/* Headset strap */}
              <path d="M155 120 Q130 115 125 133 Q125 150 155 148" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
              <path d="M245 120 Q270 115 275 133 Q275 150 245 148" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
              {/* Lenses */}
              <ellipse cx="178" cy="133" rx="18" ry="14"
                fill="rgba(192,57,43,0.2)" stroke="rgba(192,57,43,0.6)" strokeWidth="1" filter="url(#softGlow)" />
              <ellipse cx="222" cy="133" rx="18" ry="14"
                fill="rgba(192,57,43,0.2)" stroke="rgba(192,57,43,0.6)" strokeWidth="1" filter="url(#softGlow)" />
              {/* Lens inner glow */}
              <ellipse cx="178" cy="133" rx="10" ry="8" fill="url(#vrGlow2)" />
              <ellipse cx="222" cy="133" rx="10" ry="8" fill="url(#vrGlow2)" />

              {/* Red accent on headset */}
              <rect x="155" y="108" width="90" height="3" rx="1" fill="rgba(192,57,43,0.8)" />

              {/* UI floating around head */}
              <rect x="40" y="75" width="80" height="30" rx="4" fill="rgba(10,9,8,0.7)" stroke="rgba(192,57,43,0.3)" strokeWidth="0.8" />
              <text x="80" y="86" fontFamily="monospace" fontSize="7" fill="rgba(192,57,43,0.7)" textAnchor="middle" letterSpacing="1">CONNECTING</text>
              <text x="80" y="97" fontFamily="monospace" fontSize="7" fill="rgba(255,255,255,0.4)" textAnchor="middle">APEXA VR</text>
              <line x1="120" y1="90" x2="155" y2="120" stroke="rgba(192,57,43,0.2)" strokeWidth="0.8" strokeDasharray="3 3" />

              <rect x="280" y="75" width="80" height="30" rx="4" fill="rgba(10,9,8,0.7)" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />
              <text x="320" y="86" fontFamily="monospace" fontSize="7" fill="rgba(255,255,255,0.35)" textAnchor="middle" letterSpacing="1">LATENCY</text>
              <text x="320" y="97" fontFamily="monospace" fontSize="9" fill="rgba(255,255,255,0.6)" textAnchor="middle">{'< 80ms'}</text>
              <line x1="280" y1="90" x2="245" y2="120" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" strokeDasharray="3 3" />
            </svg>
          </motion.div>
        </motion.div>

        {/* === SCENE 2: Portal / Wormhole tunnel === */}
        <motion.div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          opacity: portalOpacity, pointerEvents: 'none',
        }}>
          <motion.div style={{ scale: portalScale, width: '100%', height: '100%', position: 'absolute' }}>
            <svg viewBox="0 0 1440 900" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient id="tunnelGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(192,57,43,0.0)" />
                  <stop offset="60%" stopColor="rgba(192,57,43,0.08)" />
                  <stop offset="100%" stopColor="rgba(0,0,0,0.95)" />
                </radialGradient>
              </defs>
              <rect width="1440" height="900" fill="#060504" />
              {/* Tunnel rings */}
              {[1,2,3,4,5,6,7,8,9,10].map((i) => (
                <ellipse key={i} cx="720" cy="450"
                  rx={i * 72} ry={i * 45}
                  fill="none"
                  stroke={i % 2 === 0 ? 'rgba(192,57,43,0.15)' : 'rgba(255,255,255,0.04)'}
                  strokeWidth={i === 1 ? '2' : '0.8'}
                />
              ))}
              {/* Perspective lines */}
              {[...Array(16)].map((_,i) => {
                const angle = (i / 16) * Math.PI * 2;
                const ox = Math.round((720 + Math.cos(angle) * 700) * 100) / 100;
                const oy = Math.round((450 + Math.sin(angle) * 440) * 100) / 100;
                return <line key={i} x1="720" y1="450" x2={ox} y2={oy} stroke="rgba(255,255,255,0.03)" strokeWidth="0.8" />;
              })}
              {/* Center glow */}
              <ellipse cx="720" cy="450" rx="50" ry="35" fill="rgba(192,57,43,0.25)" />
              <ellipse cx="720" cy="450" rx="20" ry="14" fill="rgba(255,255,255,0.15)" />
              <rect width="1440" height="900" fill="url(#tunnelGrad)" />
              {/* Speed particles */}
              {[...Array(30)].map((_,i) => {
                const angle = (i / 30) * Math.PI * 2;
                const dist = 60 + (i % 5) * 80;
                return (
                  <line key={i}
                    x1={Math.round((720 + Math.cos(angle) * dist * 0.3) * 100) / 100}
                    y1={Math.round((450 + Math.sin(angle) * dist * 0.3) * 100) / 100}
                    x2={Math.round((720 + Math.cos(angle) * dist) * 100) / 100}
                    y2={Math.round((450 + Math.sin(angle) * dist) * 100) / 100}
                    stroke="rgba(192,57,43,0.4)" strokeWidth="1"
                  />
                );
              })}
            </svg>
          </motion.div>
        </motion.div>

        {/* === SCENE 3: F1 Cockpit view === */}
        <motion.div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          opacity: f1Opacity,
        }}>
          <motion.div style={{ scale: f1Scale, y: f1Y, width: '100%', height: '100%', position: 'absolute' }}>
            <svg viewBox="0 0 1440 900" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient id="skyGrad" cx="50%" cy="30%" r="60%">
                  <stop offset="0%" stopColor="#1a1209" />
                  <stop offset="100%" stopColor="#060504" />
                </radialGradient>
                <radialGradient id="trackGrad" cx="50%" cy="100%" r="60%">
                  <stop offset="0%" stopColor="#1c1c1c" />
                  <stop offset="100%" stopColor="#0a0a0a" />
                </radialGradient>
                <filter id="f1glow">
                  <feGaussianBlur stdDeviation="8" result="blur" />
                  <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
                <filter id="blur2">
                  <feGaussianBlur stdDeviation="2" />
                </filter>
              </defs>

              {/* Sky */}
              <rect width="1440" height="520" fill="url(#skyGrad)" />
              {/* Track */}
              <rect x="0" y="520" width="1440" height="380" fill="url(#trackGrad)" />

              {/* Horizon line */}
              <line x1="0" y1="520" x2="1440" y2="520" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

              {/* Track perspective */}
              <path d="M720 520 L200 900 L1240 900 Z" fill="rgba(255,255,255,0.02)" />
              <line x1="720" y1="520" x2="200" y2="900" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
              <line x1="720" y1="520" x2="1240" y2="900" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
              {/* Track markings */}
              {[0,1,2,3,4].map(i => (
                <rect key={i} x={660} y={570 + i * 80} width={120} height={12} rx="2" fill="rgba(255,255,255,0.06)" />
              ))}

              {/* Grandstand left */}
              <rect x="0" y="180" width="320" height="340" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.04)" strokeWidth="0.8" />
              {[...Array(8)].map((_,i) => (
                <rect key={i} x="0" y={180 + i * 42} width="320" height="1" fill="rgba(255,255,255,0.03)" />
              ))}
              {[...Array(12)].map((_,i) => (
                <rect key={i} x={i * 27} y="180" width="1" height="340" fill="rgba(255,255,255,0.02)" />
              ))}

              {/* Grandstand right */}
              <rect x="1120" y="180" width="320" height="340" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.04)" strokeWidth="0.8" />
              {[...Array(8)].map((_,i) => (
                <rect key={i} x="1120" y={180 + i * 42} width="320" height="1" fill="rgba(255,255,255,0.03)" />
              ))}

              {/* F1 CAR - Main silhouette (cockpit POV, car ahead) */}
              <g transform="translate(560, 360)">
                {/* Car body main */}
                <path d="M160 60 Q160 20 120 15 Q80 10 40 20 Q10 28 5 60 Q0 90 10 120 L310 120 Q320 90 315 60 Q310 28 280 20 Q240 10 200 15 Q160 20 160 60Z"
                  fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.2" />
                {/* Nose cone */}
                <path d="M120 15 Q160 0 200 15 L190 -20 Q160 -30 130 -20 Z"
                  fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                {/* Red accent stripe */}
                <rect x="5" y="62" width="310" height="3" rx="1" fill="rgba(192,57,43,0.9)" />
                {/* Front wing */}
                <rect x="-30" y="115" width="380" height="12" rx="4"
                  fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" />
                {/* Halo */}
                <path d="M100 35 Q160 22 220 35" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="5" strokeLinecap="round" />
                {/* Cockpit opening */}
                <ellipse cx="160" cy="48" rx="38" ry="18" fill="rgba(10,9,8,0.8)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" />
                {/* Driver helmet visible */}
                <ellipse cx="160" cy="42" rx="22" ry="20" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.15)" strokeWidth="0.8" />
                <rect x="148" y="32" width="24" height="8" rx="3" fill="rgba(192,57,43,0.5)" />
                {/* Wheel left front */}
                <ellipse cx="-10" cy="100" rx="32" ry="14" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
                {/* Wheel right front */}
                <ellipse cx="330" cy="100" rx="32" ry="14" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
                {/* Headlights glow */}
                <ellipse cx="30" cy="70" rx="12" ry="6" fill="rgba(192,57,43,0.7)" filter="url(#f1glow)" />
                <ellipse cx="290" cy="70" rx="12" ry="6" fill="rgba(192,57,43,0.7)" filter="url(#f1glow)" />
              </g>

              {/* TELEMETRY HUD overlays */}
              {/* Top left - speed */}
              <rect x="40" y="40" width="200" height="130" rx="6" fill="rgba(6,5,4,0.75)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
              <text x="55" y="62" fontFamily="monospace" fontSize="9" fill="rgba(255,255,255,0.3)" letterSpacing="2">SPEED</text>
              <text x="55" y="105" fontFamily="monospace" fontSize="42" fill="white" fontWeight="300">312</text>
              <text x="175" y="105" fontFamily="monospace" fontSize="14" fill="rgba(255,255,255,0.35)">km/h</text>
              <rect x="55" y="115" width="170" height="3" rx="1" fill="rgba(255,255,255,0.05)" />
              <rect x="55" y="115" width="148" height="3" rx="1" fill="rgba(192,57,43,0.8)" />
              <text x="55" y="155" fontFamily="monospace" fontSize="8" fill="rgba(255,255,255,0.25)" letterSpacing="1">THROTTLE 94%</text>

              {/* Top right - lap time */}
              <rect x="1200" y="40" width="200" height="130" rx="6" fill="rgba(6,5,4,0.75)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
              <text x="1215" y="62" fontFamily="monospace" fontSize="9" fill="rgba(255,255,255,0.3)" letterSpacing="2">LAP TIME</text>
              <text x="1300" y="108" fontFamily="monospace" fontSize="28" fill="white" textAnchor="middle">1:23.451</text>
              <text x="1215" y="145" fontFamily="monospace" fontSize="8" fill="rgba(255,255,255,0.25)" letterSpacing="1">BEST: 1:22.904</text>
              <text x="1215" y="160" fontFamily="monospace" fontSize="8" fill="rgba(192,57,43,0.6)" letterSpacing="1">+0.547</text>

              {/* Center top - position */}
              <rect x="620" y="30" width="200" height="70" rx="6" fill="rgba(192,57,43,0.12)" stroke="rgba(192,57,43,0.3)" strokeWidth="0.8" />
              <text x="720" y="52" fontFamily="monospace" fontSize="9" fill="rgba(192,57,43,0.7)" textAnchor="middle" letterSpacing="2">POSITION</text>
              <text x="720" y="85" fontFamily="monospace" fontSize="36" fill="white" textAnchor="middle">P1</text>

              {/* Bottom mini map */}
              <rect x="650" y="800" width="140" height="80" rx="6" fill="rgba(6,5,4,0.75)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
              <text x="720" y="818" fontFamily="monospace" fontSize="7" fill="rgba(255,255,255,0.25)" textAnchor="middle" letterSpacing="1">MONZA</text>
              <path d="M680 840 Q700 830 720 835 Q740 840 750 850 Q755 860 740 862 Q720 865 700 858 Q685 852 680 840Z"
                fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
              <circle cx="685" cy="841" r="4" fill="rgba(192,57,43,0.9)" />

              {/* Corner markers */}
              <rect x="0" y="0" width="40" height="1" fill="rgba(192,57,43,0.5)" />
              <rect x="0" y="0" width="1" height="40" fill="rgba(192,57,43,0.5)" />
              <rect x="1400" y="0" width="40" height="1" fill="rgba(192,57,43,0.5)" />
              <rect x="1439" y="0" width="1" height="40" fill="rgba(192,57,43,0.5)" />
              <rect x="0" y="899" width="40" height="1" fill="rgba(192,57,43,0.5)" />
              <rect x="0" y="860" width="1" height="40" fill="rgba(192,57,43,0.5)" />
              <rect x="1400" y="899" width="40" height="1" fill="rgba(192,57,43,0.5)" />
              <rect x="1439" y="860" width="1" height="40" fill="rgba(192,57,43,0.5)" />
            </svg>
          </motion.div>

          {/* Speed lines overlay */}
          <motion.div style={{ opacity: speedOpacity, position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            <svg viewBox="0 0 1440 900" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
              {[...Array(20)].map((_,i) => {
                const y = 80 + (i / 19) * 740;
                const len = 40 + (i % 4) * 60;
                const side = i % 2;
                return (
                  <g key={i}>
                    <line x1={side ? 1440 - len : 0} y1={y} x2={side ? 1440 : len} y2={y}
                      stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
                  </g>
                );
              })}
            </svg>
          </motion.div>
        </motion.div>

        {/* === TEXT CAPTIONS === */}
        {/* Phase 1 caption */}
        <motion.div style={{
          position: 'absolute', bottom: '12%', left: '50%', transform: 'translateX(-50%)',
          textAlign: 'center', opacity: text1Opacity, pointerEvents: 'none', zIndex: 20,
          whiteSpace: 'nowrap',
        }}>
          <div style={{ fontSize: '11px', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', marginBottom: '10px' }}>
            01 — The Experience Begins
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(22px, 3vw, 40px)', fontWeight: 300, color: 'white' }}>
            Put on the headset.
          </div>
        </motion.div>

        {/* Phase 2 caption */}
        <motion.div style={{
          position: 'absolute', bottom: '12%', left: '50%', transform: 'translateX(-50%)',
          textAlign: 'center', opacity: text2Opacity, pointerEvents: 'none', zIndex: 20,
          whiteSpace: 'nowrap',
        }}>
          <div style={{ fontSize: '11px', letterSpacing: '0.22em', color: 'rgba(192,57,43,0.7)', textTransform: 'uppercase', marginBottom: '10px' }}>
            02 — Transporting
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(22px, 3vw, 40px)', fontWeight: 300, color: 'white' }}>
            <em>You're being transported.</em>
          </div>
        </motion.div>

        {/* Phase 3 caption */}
        <motion.div style={{
          position: 'absolute', bottom: '12%', left: '50%', transform: 'translateX(-50%)',
          textAlign: 'center', opacity: text3Opacity, pointerEvents: 'none', zIndex: 20,
          whiteSpace: 'nowrap',
        }}>
          <div style={{ fontSize: '11px', letterSpacing: '0.22em', color: 'rgba(192,57,43,0.7)', textTransform: 'uppercase', marginBottom: '10px' }}>
            03 — You're Inside
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(22px, 3vw, 40px)', fontWeight: 300, color: 'white' }}>
            Monza. Pole position. <em style={{ color: 'var(--red)' }}>P1.</em>
          </div>
        </motion.div>

        {/* Section label top */}
        <div style={{
          position: 'absolute', top: '40px', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', alignItems: 'center', gap: '16px', zIndex: 20,
        }}>
          <span style={{ width: '30px', height: '1px', background: 'var(--red)' }} />
          <span style={{ fontSize: '10px', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase' }}>
            The Journey — Scroll to Experience
          </span>
          <span style={{ width: '30px', height: '1px', background: 'var(--red)' }} />
        </div>
      </div>
    </section>
  );
}
