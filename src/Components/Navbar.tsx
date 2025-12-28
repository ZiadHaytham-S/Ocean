import Logo from './Logo'
import Link from 'next/link'
import { navLinks } from '@/constants/nav-links'
import MobileNav from './MobileNav'

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full bg-slate-900/50 backdrop-blur-md z-30">
      <div className="container mx-auto px-4 md:px-8 py-6 flex justify-between items-center">
        <Logo />

        <nav className="hidden md:flex gap-8 capitalize">
          {navLinks.map((link, index) => (
            <Link
              key={index}
              href={`#${link}`}
              className="text-sm font-semibold tracking-wide hover:text-sky-700 transition-all  text-slate-200"
            >
              {link}
            </Link>
          ))}
        </nav>

        <MobileNav />
      </div>
    </header>
  )
}
