import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'How It Works', href: '#process' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('Services')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: 'all 0.4s ease',
        background: scrolled
          ? 'rgba(16, 20, 21, 0.85)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(69, 70, 77, 0.5)' : 'none',
      }}
    >
      <div style={{
        maxWidth: 1280,
        margin: '0 auto',
        padding: '0 40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 72,
      }}>
        {/* Logo */}
        <motion.a
          href="#"
          whileHover={{ opacity: 0.8 }}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 22,
            fontWeight: 800,
            color: 'var(--color-on-surface)',
            textDecoration: 'none',
            letterSpacing: '-0.02em',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span style={{
            display: 'inline-block',
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: 'var(--color-accent)',
            marginRight: 2,
          }} />
          NextTouch Outsourcing
        </motion.a>

        {/* Desktop Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 36 }} className="hidden-mobile">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setActive(link.label)}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 14,
                fontWeight: 500,
                textDecoration: 'none',
                color: active === link.label
                  ? 'var(--color-on-surface)'
                  : 'var(--color-on-surface-variant)',
                borderBottom: active === link.label
                  ? '1.5px solid var(--color-accent)'
                  : '1.5px solid transparent',
                paddingBottom: 2,
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => {
                if (active !== link.label) {
                  (e.target as HTMLElement).style.color = 'var(--color-on-surface)'
                }
              }}
              onMouseLeave={e => {
                if (active !== link.label) {
                  (e.target as HTMLElement).style.color = 'var(--color-on-surface-variant)'
                }
              }}
            >
              {link.label}
            </a>
          ))}

          <motion.a
            href="https://wa.me/59177703121"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            style={{
              background: 'var(--color-accent)',
              color: '#fff',
              padding: '10px 24px',
              borderRadius: 6,
              fontSize: 14,
              fontWeight: 600,
              fontFamily: 'var(--font-display)',
              textDecoration: 'none',
              letterSpacing: '0.01em',
              transition: 'box-shadow 0.2s',
              boxShadow: '0 0 20px rgba(110,140,255,0.25)',
            }}
          >
            Get a Quote
          </motion.a>
        </div>

        {/* Mobile menu button */}
        <button
          className="show-mobile"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--color-on-surface)',
            cursor: 'pointer',
            padding: 4,
          }}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              background: 'var(--color-surface-low)',
              borderTop: '1px solid var(--color-outline-variant)',
              padding: '16px 24px 24px',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => { setActive(link.label); setMenuOpen(false) }}
                style={{
                  color: 'var(--color-on-surface)',
                  textDecoration: 'none',
                  fontSize: 16,
                  fontWeight: 500,
                  padding: '8px 0',
                  borderBottom: '1px solid var(--color-outline-variant)',
                }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/59177703121"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              style={{
                background: 'var(--color-accent)',
                color: '#fff',
                padding: '12px 24px',
                borderRadius: 6,
                fontSize: 15,
                fontWeight: 600,
                textDecoration: 'none',
                textAlign: 'center',
                marginTop: 8,
              }}
            >
              Get a Quote
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </motion.nav>
  )
}
