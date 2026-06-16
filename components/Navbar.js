import Link from "next/link"
import { useState } from "react"
import { motion } from "framer-motion"
import { FiMenu, FiX, FiMoon, FiSun } from "react-icons/fi"
import { useTheme } from "../context/ThemeContext"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { isDark, toggleTheme, mounted } = useTheme()

  const links = [
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#blog", label: "Blog" },
    { href: "#contact", label: "Contact" },
  ]

  return (
    <nav className="fixed w-full z-50">
      <div className="backdrop-blur-sm bg-white/70 dark:bg-slate-900/60 border-b border-gray-200/60 dark:border-slate-800/60 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-600 to-rose-500 flex items-center justify-center text-white font-bold shadow-md">
              JL
            </div>
            <div className="leading-4">
              <div className="text-lg font-semibold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-emerald-500">JLeonise</div>
              <div className="text-xs text-neutral/60 dark:text-light/60">Accounting · VA</div>
            </div>
          </motion.div>

          <div className="hidden md:flex items-center space-x-6">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 rounded-md text-neutral dark:text-light hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-700 transition-colors duration-200 font-medium"
              >
                {link.label}
              </Link>
            ))}

            {mounted && (
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full bg-white/60 dark:bg-slate-800/40 hover:scale-105 transform transition"
                aria-label="Toggle theme"
              >
                {isDark ? (
                  <FiSun size={18} className="text-amber-400" />
                ) : (
                  <FiMoon size={18} className="text-indigo-600" />
                )}
              </button>
            )}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md bg-white/60 dark:bg-slate-800/40 shadow-sm"
            aria-label="Toggle menu"
          >
            {isOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>

          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute left-4 right-4 top-full mt-2 bg-white dark:bg-slate-900 rounded-lg shadow-lg p-4 md:hidden"
            >
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block py-2 px-3 rounded-md text-neutral dark:text-light hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2">
                {mounted && (
                  <button
                    onClick={() => {
                      toggleTheme()
                      setIsOpen(false)
                    }}
                    className="w-full text-left px-3 py-2 rounded-md hover:bg-indigo-50 dark:hover:bg-indigo-900/30"
                  >
                    {isDark ? "Switch to Light" : "Switch to Dark"}
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </nav>
  )
}
