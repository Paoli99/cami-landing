import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export function CTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="contact" style={{ padding: '120px 0', position: 'relative', overflow: 'hidden' }}>
      {/* Background glow */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(110,140,255,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div ref={ref} style={{ maxWidth: 1280, margin: '0 auto', padding: '0 40px' }}>
        <div style={{
          background: 'var(--color-surface-low)',
          border: '1px solid var(--color-outline-variant)',
          borderRadius: 20,
          padding: 'clamp(40px, 6vw, 80px)',
          position: 'relative',
          overflow: 'hidden',
          maxWidth: 680,
          margin: '0 auto',
        }}>
          {/* Top accent */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 2,
            background: 'linear-gradient(90deg, var(--color-accent), var(--color-secondary), transparent)',
          }} />

          {/* BG image faint */}
          <div style={{
            position: 'absolute',
            right: 0,
            top: 0,
            bottom: 0,
            width: '45%',
            backgroundImage: 'url(https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=60&auto=format)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.05,
          }} />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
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
              Get Started
            </span>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(28px, 3.5vw, 40px)',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              color: 'var(--color-on-surface)',
              marginBottom: 20,
              lineHeight: 1.15,
            }}>
              Ready to expand your global footprint?
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.65, color: 'var(--color-on-surface-variant)', marginBottom: 32 }}>
              Connect with one of our solutions experts and get a customized quote for your business today.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                { label: 'Email us', value: 'cameda.88@gmail.com', href: 'mailto:cameda.88@gmail.com' },
                { label: 'WhatsApp / Call', value: '+591 77703121', href: 'tel:+1' },
              ].map((item) => (
                <div key={item.label}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-on-surface-variant)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>
                    {item.label}
                  </div>
                  <a href={item.href} style={{
                    fontSize: 15,
                    fontWeight: 600,
                    color: 'var(--color-accent)',
                    textDecoration: 'none',
                    fontFamily: 'var(--font-display)',
                  }}>
                    {item.value}
                  </a>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
