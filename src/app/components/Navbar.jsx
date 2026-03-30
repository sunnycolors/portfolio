'use client'
import { useState } from 'react'

const liens = [
  { label: 'A propos', href: '#about' },
  { label: 'Missions', href: '#cases' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed top-4 left-0 right-0 z-50 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Navbar pill */}
        <nav className="flex justify-between items-center px-4 py-3 rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl">
          <span className="font-bold text-white text-sm">Karl Chareyre</span>

          {/* Liens desktop */}
          <ul className="hidden md:flex gap-6 text-sm text-gray-400">
            {liens.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-white transition">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA desktop */}
          <a
            href="mailto:karlchareyre@gmail.com"
            className="hidden md:flex items-center gap-2 bg-white text-black text-sm font-medium px-4 py-2 rounded-xl hover:bg-gray-200 transition"
          >
            Me contacter
          </a>

        {/* Hamburger mobile */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen(!open)}
        >
          <span className={`block w-5 h-0.5 bg-white transition-all ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-5 h-0.5 bg-white transition-all ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-0.5 bg-white transition-all ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </nav>

      {/* Menu mobile ouvert */}
      {open && (
        <div className="md:hidden mt-2 flex flex-col gap-3 px-4 py-4 rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl">
          {liens.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-gray-300 hover:text-white transition text-sm"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}

          <a
            href="mailto:karlchareyre@gmail.com"
            className="mt-2 bg-white text-black text-sm font-medium px-4 py-2 rounded-xl text-center hover:bg-gray-200 transition"
          >
            Me contacter
          </a>
        </div>
      )}
      </div >
    </div >
  )
}