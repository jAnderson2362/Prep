import { useEffect, useState } from 'react'
import { Link, useNavigate, useRouterState } from '@tanstack/react-router'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'motion/react'
import { Menu, X } from 'lucide-react'

import { cn } from '#/lib/utils'
import { Avatar, useAvatar } from './avatar'
import { Button } from './ui/button'
import { Logo } from './logo'
import { ThemeToggle } from './theme-toggle'

type NavItem = {
  label: string
  to: '/' | '/about' | '/products' | '/subject-selection' | '/dashboard' | '/progress' 
  /** Only show when signed in. */
  auth?: boolean
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Dashboard', to: '/dashboard', auth: true },
  { label: 'About', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Subjects', to: '/subject-selection' },
  { label: 'Community', to: '/' },

  { label: 'Progress', to: '/progress', auth: true },
]

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navigate = useNavigate()
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const avatar = useAvatar()

  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 8))

  useEffect(() => {
    const token = localStorage.getItem('access_token')
    setIsLoggedIn(!!token)
    setMenuOpen(false)
  }, [pathname])

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const handleSignOut = () => {
    localStorage.removeItem('access_token')
    setIsLoggedIn(false)
    setMenuOpen(false)
    navigate({ to: '/' })
  }

  const visibleItems = NAV_ITEMS.filter((item) => !item.auth || isLoggedIn)
  // Only the first item matching the path is "active" (Community currently
  // points at "/" as a placeholder, so it must not light up alongside Home).
  const activeLabel = visibleItems.find((item) => item.to === pathname)?.label

  return (
    <nav className="sticky top-0 z-50 flex w-full items-center justify-between bg-[#81a3f8] px-5 py-4 shadow-sm lg:px-8 xl:px-[8%]">
      {/* Logo placeholder*/}
      <Link to="/" className="font-bold text-lg w-28">
        PREP
      </Link>

      {/* Nav */}
      <ul className="hidden md:flex items-center gap-8 rounded-full px-12 py-3">
        <li>
          <Link
            to="/"
            activeOptions={{ exact: true }}
            activeProps={{
              className: 'border-b-2 border-blue-600 text-blue-600',
            }}
            inactiveProps={{
              className: 'hover:text-blue-600',
            }}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/about"
            activeOptions={{ exact: true }}
            activeProps={{
              className: 'border-b-2 border-blue-600 text-blue-600',
            }}
            inactiveProps={{
              className: 'hover:text-blue-600',
            }}
          >
            About
          </Link>
        </li>
        <li>
          <Link
            to="/products"
            activeOptions={{ exact: true }}
            activeProps={{
              className: 'border-b-2 border-blue-600 text-blue-600',
            }}
            inactiveProps={{
              className: 'hover:text-blue-600',
            }}
          >
            Products
          </Link>
        </li>
        <li>
          <Link
            to="/subject-selection"
            activeOptions={{ exact: true }}
            activeProps={{
              className: 'border-b-2 border-blue-600 text-blue-600',
            }}
            inactiveProps={{
              className: 'hover:text-blue-600',
            }}
          >
            Subject Selection
          </Link>
        </li>
        <li>
          <Link
             to="/community-page"
             activeOptions={{ exact: true }}
             activeProps={{
             className: 'border-b-2 border-blue-600 text-blue-600',
             }}
             inactiveProps={{
              className: 'hover:text-blue-600',
            }}
            >
            Community
          </Link>
        </li>
        <li>
          <Link
            to="/"
            activeOptions={{ exact: true }}
            activeProps={{
              className: 'border-b-2 border-blue-600 text-blue-600',
            }}
            inactiveProps={{
              className: 'hover:text-blue-600',
            }}
          >
            Pricing
          </Link>
        </li>
        <li>
          <Link
            to="/"
            activeOptions={{ exact: true }}
            activeProps={{
              className: 'border-b-2 border-blue-600 text-blue-600',
            }}
            inactiveProps={{
              className: 'hover:text-blue-600',
            }}
          >
            Contact
          </Link>
        </li>
        <li>
          {isLoggedIn && (
            <Link
              to="/dashboard"
              activeOptions={{ exact: true }}
              activeProps={{
                className: 'border-b-2 border-blue-600 text-blue-600',
              }}
              inactiveProps={{
                className: 'hover:text-blue-600',
              }}
            >
              <Menu />
            </Button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="backdrop"
              className="fixed inset-0 z-[60] bg-foreground/40 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.aside
              key="drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="fixed inset-y-0 right-0 z-[70] flex w-[min(20rem,85vw)] flex-col border-l border-border bg-card shadow-lift lg:hidden"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            >
              <div className="flex h-16 items-center justify-between border-b border-border px-5">
                <Logo onClick={() => setMenuOpen(false)} />
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Close menu"
                  onClick={() => setMenuOpen(false)}
                >
                  <X />
                </Button>
              </div>

              <motion.ul
                className="flex flex-1 flex-col gap-1 overflow-y-auto p-4"
                initial="hidden"
                animate="show"
                variants={{
                  hidden: {},
                  show: {
                    transition: { staggerChildren: 0.05, delayChildren: 0.1 },
                  },
                }}
              >
                {visibleItems.map((item) => {
                  const isActive = item.label === activeLabel
                  return (
                    <motion.li
                      key={item.label}
                      variants={{
                        hidden: { opacity: 0, x: 16 },
                        show: { opacity: 1, x: 0 },
                      }}
                    >
                      <Link
                        to={item.to}
                        onClick={() => setMenuOpen(false)}
                        className={cn(
                          'block rounded-xl px-4 py-3 text-base font-medium transition-colors',
                          isActive
                            ? 'bg-primary text-primary-foreground'
                            : 'text-foreground hover:bg-muted',
                        )}
                      >
                        {item.label}
                      </Link>
                    </motion.li>
                  )
                })}
              </motion.ul>

      {/* Mobile Nav */}
      <div
        className={`fixed top-0 right-0 h-screen w-64 bg-[#81a3f8] transition-transform duration-300 md:hidden
                ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <button
          className="absolute top-4 right-4"
          onClick={() => setMenuOpen(false)}
        >
          ✕
        </button>

        <div className="flex flex-col gap-6 mt-20 px-6">
          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          <Link to="/about" onClick={() => setMenuOpen(false)}>
            About
          </Link>
          <Link to="/products" onClick={() => setMenuOpen(false)}>
            Products
          </Link>
          <Link to="/" onClick={() => setMenuOpen(false)}>
            Features
          </Link>
          <Link to="/community-page" onClick={() => setMenuOpen(false)}>
            Community
          </Link>
          <Link to="/" onClick={() => setMenuOpen(false)}>
            Pricing
          </Link>
          <Link to="/" onClick={() => setMenuOpen(false)}>
            Contact
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
