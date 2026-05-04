import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Globe } from 'lucide-react'

export function Hero() {
  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: 72,
      }}
    >
      {/* Background grid */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(110,140,255,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(110,140,255,0.04) 1px, transparent 1px)
        `,
        backgroundSize: '48px 48px',
        zIndex: 0,
      }} />

      <div style={{
        position: 'absolute',
        top: '10%',
        right: '-10%',
        width: 600,
        height: 600,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(110,140,255,0.12) 0%, transparent 70%)',
        zIndex: 0,
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute',
        bottom: '0%',
        left: '-5%',
        width: 400,
        height: 400,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(222,194,154,0.07) 0%, transparent 70%)',
        zIndex: 0,
        pointerEvents: 'none',
      }} />

      <div style={{
        maxWidth: 1280,
        margin: '0 auto',
        padding: '80px 40px',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 64,
        alignItems: 'center',
        position: 'relative',
        zIndex: 1,
        width: '100%',
      }} className="hero-grid">

        <div>
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: 'rgba(110,140,255,0.1)',
              border: '1px solid rgba(110,140,255,0.25)',
              borderRadius: 9999,
              padding: '6px 14px',
              marginBottom: 28,
            }}
          >
            <Globe size={13} color="var(--color-accent)" />
            <span style={{
              fontSize: 12,
              fontWeight: 600,
              color: 'var(--color-accent)',
              fontFamily: 'var(--font-display)',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
            }}>
              English · Spanish · 24/7
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(36px, 5vw, 58px)',
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
              color: 'var(--color-on-surface)',
              marginBottom: 24,
            }}
          >
            Bilingual Support &{' '}
            <span style={{
              background: 'linear-gradient(135deg, var(--color-accent), var(--color-secondary))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Real-Time Translation
            </span>
            {' '}for Growing Businesses
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{
              fontSize: 18,
              lineHeight: 1.65,
              color: 'var(--color-on-surface-variant)',
              maxWidth: 480,
              marginBottom: 40,
            }}
          >
            We provide bilingual (English–Spanish) customer support and real-time translation
            services to help businesses communicate, convert, and support their customers effectively.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03, boxShadow: '0 0 32px rgba(110,140,255,0.35)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                background: 'var(--color-accent)',
                color: '#fff',
                padding: '14px 28px',
                borderRadius: 8,
                fontSize: 15,
                fontWeight: 700,
                fontFamily: 'var(--font-display)',
                textDecoration: 'none',
                letterSpacing: '0.01em',
                boxShadow: '0 0 20px rgba(110,140,255,0.2)',
              }}
            >
              Start Scaling Today <ArrowRight size={16} />
            </motion.a>

            <motion.a
              href="#services"
              whileHover={{ background: 'rgba(255,255,255,0.05)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                background: 'transparent',
                color: 'var(--color-on-surface)',
                padding: '14px 28px',
                borderRadius: 8,
                fontSize: 15,
                fontWeight: 600,
                fontFamily: 'var(--font-display)',
                textDecoration: 'none',
                border: '1.5px solid var(--color-outline-variant)',
                transition: 'background 0.2s',
              }}
            >
              View Solutions
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            style={{ marginTop: 48, display: 'flex', gap: 24, flexWrap: 'wrap' }}
          >
            {['Verified Bilingual Agents', 'CRM Integration', 'No Setup Fees'].map((item) => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--color-on-surface-variant)' }}>
                <CheckCircle2 size={15} color="var(--color-accent)" />
                {item}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          style={{ position: 'relative' }}
        >
          <div style={{
            borderRadius: 16,
            overflow: 'hidden',
            border: '1px solid var(--color-outline-variant)',
            background: 'var(--color-surface-container)',
            position: 'relative',
            aspectRatio: '4/3',
          }}>
            <img
              src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80&auto=format"
              alt="Professional team in a modern office"
              style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.7 }}
            />
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, transparent 40%, rgba(10,14,15,0.8) 100%)',
            }} />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              style={{
                position: 'absolute',
                bottom: 20,
                left: 20,
                background: 'rgba(29, 32, 34, 0.9)',
                border: '1px solid var(--color-outline-variant)',
                borderRadius: 12,
                padding: '14px 18px',
                backdropFilter: 'blur(12px)',
              }}
            >
              <div style={{ fontSize: 24, fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--color-on-surface)' }}>99%</div>
              <div style={{ fontSize: 12, color: 'var(--color-on-surface-variant)', marginTop: 2 }}>Customer Satisfaction</div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            style={{
              position: 'absolute',
              top: -16,
              right: -16,
              background: 'var(--color-surface-high)',
              border: '1px solid var(--color-outline-variant)',
              borderRadius: 12,
              padding: '14px 18px',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              backdropFilter: 'blur(8px)',
              zIndex: 2,
            }}
          >
            <div style={{
              width: 40, height: 40, borderRadius: '50%',
              background: 'rgba(110,140,255,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <CheckCircle2 size={20} color="var(--color-accent)" />
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-on-surface)', fontFamily: 'var(--font-display)' }}>Verified Experts</div>
              <div style={{ fontSize: 12, color: 'var(--color-on-surface-variant)' }}>Bilingual Professionals</div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              bottom: -20,
              right: 24,
              background: 'var(--color-accent)',
              borderRadius: 9999,
              padding: '8px 18px',
              fontSize: 13,
              fontWeight: 700,
              color: '#fff',
              fontFamily: 'var(--font-display)',
              letterSpacing: '0.02em',
              boxShadow: '0 4px 20px rgba(110,140,255,0.4)',
            }}
          >
            EN · ES
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            padding: 80px 20px !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </section>
  )
}
