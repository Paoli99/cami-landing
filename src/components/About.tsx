import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Languages, Headphones, Zap } from 'lucide-react'

const pillars = [
  { icon: Languages, label: 'Bilingual', desc: 'English & Spanish, native-level fluency' },
  { icon: Headphones, label: 'Customer Support', desc: 'Dedicated agents for your clients' },
  { icon: Zap, label: 'Real-Time Translation', desc: 'Instant, accurate communication' },
]

export function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="about" style={{ padding: '100px 0' }}>
      <div ref={ref} style={{ maxWidth: 1280, margin: '0 auto', padding: '0 40px' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ maxWidth: 720, marginBottom: 64 }}
        >
          <span style={{
            fontSize: 11,
            fontWeight: 700,
            color: 'var(--color-accent)',
            fontFamily: 'var(--font-display)',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            display: 'block',
            marginBottom: 16,
          }}>
            About Us
          </span>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(28px, 3.5vw, 42px)',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            color: 'var(--color-on-surface)',
            lineHeight: 1.2,
            marginBottom: 20,
          }}>
            Bridging language gaps for growing businesses
          </h2>
          <p style={{
            fontSize: 17,
            lineHeight: 1.7,
            color: 'var(--color-on-surface-variant)',
          }}>
            We provide bilingual (English–Spanish) customer support and real-time translation
            services to help businesses communicate, convert, and support their customers effectively.
          </p>
        </motion.div>

        {/* Pillars */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }} className="about-grid">
          {pillars.map(({ icon: Icon, label, desc }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 * i }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              style={{
                background: 'var(--color-surface-low)',
                border: '1px solid var(--color-outline-variant)',
                borderRadius: 14,
                padding: '32px 28px',
                cursor: 'default',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Top accent bar */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 2,
                background: 'linear-gradient(90deg, var(--color-accent), transparent)',
              }} />

              <div style={{
                width: 44,
                height: 44,
                borderRadius: 10,
                background: 'rgba(110,140,255,0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 20,
              }}>
                <Icon size={22} color="var(--color-accent)" />
              </div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: 17,
                fontWeight: 700,
                color: 'var(--color-on-surface)',
                marginBottom: 8,
              }}>
                {label}
              </div>
              <div style={{ fontSize: 14, color: 'var(--color-on-surface-variant)', lineHeight: 1.6 }}>
                {desc}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
