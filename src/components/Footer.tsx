import { motion } from 'framer-motion'

export function Footer() {
  return (
    <footer style={{
      background: 'var(--color-surface-lowest)',
      borderTop: '1px solid var(--color-outline-variant)',
      padding: '40px 0',
    }}>
      <div style={{
        maxWidth: 1280,
        margin: '0 auto',
        padding: '0 40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 24,
      }}>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: 18,
          fontWeight: 800,
          color: 'var(--color-on-surface)',
          letterSpacing: '-0.02em',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}>
          <span style={{
            display: 'inline-block',
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: 'var(--color-accent)',
          }} />
          NextTouch Outsourcing
        </div>

        <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
          {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Global Compliance'].map((item) => (
            <motion.a
              key={item}
              href="#"
              whileHover={{ color: 'var(--color-accent)' }}
              style={{
                fontSize: 12,
                color: 'var(--color-on-surface-variant)',
                textDecoration: 'none',
                transition: 'color 0.2s',
                fontWeight: 500,
              }}
            >
              {item}
            </motion.a>
          ))}
        </div>

        <div style={{ fontSize: 12, color: 'var(--color-on-surface-variant)' }}>
          © 2025 NextTouch Outsourcing. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
