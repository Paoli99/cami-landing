import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Search, UserCheck, Plug, BarChart3 } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Assessment',
    description: 'We deep-dive into your specific business needs and support requirements to craft the perfect coverage plan.',
  },
  {
    number: '02',
    icon: UserCheck,
    title: 'Assignment',
    description: 'We assign hand-picked, trained bilingual agents that match your brand voice and customer profile.',
  },
  {
    number: '03',
    icon: Plug,
    title: 'Integration',
    description: 'Our team integrates flawlessly with your CRM, helpdesk, and communication platforms.',
  },
  {
    number: '04',
    icon: BarChart3,
    title: 'Optimization',
    description: 'We continuously monitor performance metrics and iterate to optimize every customer interaction.',
  },
]

export function Process() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="process" style={{
      padding: '120px 0',
      background: 'var(--color-surface-lowest)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* BG accent */}
      <div style={{
        position: 'absolute',
        left: '-10%',
        top: '50%',
        transform: 'translateY(-50%)',
        width: 500,
        height: 500,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(110,140,255,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 40px' }} ref={ref}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 72, flexWrap: 'wrap', gap: 24 }}>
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
              The Process
            </span>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(28px, 4vw, 44px)',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              color: 'var(--color-on-surface)',
              margin: 0,
              maxWidth: 480,
            }}>
              Seamless Integration into Your Workflow
            </h2>
          </motion.div>

          <motion.a
            href="#contact"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ x: 4 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              color: 'var(--color-accent)',
              fontSize: 14,
              fontWeight: 600,
              fontFamily: 'var(--font-display)',
              textDecoration: 'none',
              letterSpacing: '0.01em',
            }}
          >
            Learn about our tech stack →
          </motion.a>
        </div>

        {/* Steps */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 0,
          position: 'relative',
        }} className="steps-grid">

          {/* Connector line */}
          <div style={{
            position: 'absolute',
            top: 28,
            left: '6%',
            right: '6%',
            height: 1,
            background: 'linear-gradient(90deg, var(--color-outline-variant), var(--color-outline-variant))',
            zIndex: 0,
          }} className="connector-line" />

          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
                style={{ position: 'relative', zIndex: 1, padding: '0 16px 0 0' }}
              >
                {/* Number bubble */}
                <motion.div
                  whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(110,140,255,0.4)' }}
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: '50%',
                    background: 'var(--color-surface-lowest)',
                    border: '1.5px solid var(--color-accent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 28,
                    position: 'relative',
                    transition: 'box-shadow 0.2s',
                  }}
                >
                  <Icon size={20} color="var(--color-accent)" strokeWidth={1.5} />
                </motion.div>

                <div style={{
                  fontSize: 11,
                  fontWeight: 800,
                  fontFamily: 'var(--font-display)',
                  color: 'var(--color-accent)',
                  letterSpacing: '0.08em',
                  marginBottom: 10,
                  opacity: 0.7,
                }}>
                  STEP {step.number}
                </div>

                <h4 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 18,
                  fontWeight: 700,
                  color: 'var(--color-on-surface)',
                  marginBottom: 12,
                  letterSpacing: '-0.01em',
                }}>
                  {step.title}
                </h4>

                <p style={{
                  fontSize: 14,
                  lineHeight: 1.65,
                  color: 'var(--color-on-surface-variant)',
                  margin: 0,
                }}>
                  {step.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .steps-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 40px !important; }
          .connector-line { display: none; }
        }
        @media (max-width: 560px) {
          .steps-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
