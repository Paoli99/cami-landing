import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Headphones, Languages, FileText, CheckCircle2 } from 'lucide-react'

const services = [
  {
    icon: Headphones,
    title: 'Customer Support',
    description: 'Dedicated bilingual agents representing your brand with professionalism and care.',
    items: ['Inbound/outbound calls', 'Live chat assistance', 'Professional Email handling'],
    accent: 'var(--color-accent)',
    accentBg: 'rgba(110,140,255,0.08)',
  },
  {
    icon: Languages,
    title: 'Live Interpretation',
    description: 'Real-time language bridging across every channel your customers use.',
    items: ['Phone interpretation', 'Video call support', 'Real-time bilingual flow'],
    accent: 'var(--color-secondary)',
    accentBg: 'rgba(183,200,225,0.08)',
  },
  {
    icon: FileText,
    title: 'Translation Services',
    description: 'Precise, context-aware translations that preserve your brand voice.',
    items: ['Document translation', 'Website localization', 'App content adaptation'],
    accent: 'var(--color-tertiary)',
    accentBg: 'rgba(222,194,154,0.08)',
  },
]

export function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="services" style={{ padding: '120px 0', position: 'relative' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 40px' }}>

        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: 'center', marginBottom: 72 }}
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
            Our Expertise
          </span>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(28px, 4vw, 44px)',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            color: 'var(--color-on-surface)',
            margin: 0,
          }}>
            Tailored Outsourcing Services
          </h2>
        </motion.div>

        {/* Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 24,
        }} className="services-grid">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} inView={inView} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .services-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

function ServiceCard({ service, index, inView }: {
  service: typeof services[0]
  index: number
  inView: boolean
}) {
  const Icon = service.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.15 * index, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      style={{
        background: 'var(--color-surface-low)',
        border: '1px solid var(--color-outline-variant)',
        borderRadius: 16,
        padding: '36px 32px',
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
        background: `linear-gradient(90deg, ${service.accent}, transparent)`,
      }} />

      {/* Icon */}
      <div style={{
        width: 52,
        height: 52,
        borderRadius: 12,
        background: service.accentBg,
        border: `1px solid ${service.accent}30`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 24,
      }}>
        <Icon size={24} color={service.accent} strokeWidth={1.5} />
      </div>

      <h3 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 20,
        fontWeight: 700,
        color: 'var(--color-on-surface)',
        marginBottom: 12,
        letterSpacing: '-0.01em',
      }}>
        {service.title}
      </h3>

      <p style={{
        fontSize: 14,
        lineHeight: 1.65,
        color: 'var(--color-on-surface-variant)',
        marginBottom: 24,
      }}>
        {service.description}
      </p>

      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {service.items.map((item) => (
          <li key={item} style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            fontSize: 14,
            color: 'var(--color-on-surface-variant)',
          }}>
            <CheckCircle2 size={15} color={service.accent} strokeWidth={2} style={{ flexShrink: 0 }} />
            {item}
          </li>
        ))}
      </ul>
    </motion.div>
  )
}
