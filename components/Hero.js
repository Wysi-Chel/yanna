import { motion } from "framer-motion"
import Image from "next/image"
import { useEffect, useState } from "react"

export default function Hero() {
  const [scrollY, setScrollY] = useState(0)
  const [imageError, setImageError] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section
      className="relative h-screen bg-gradient-to-br from-indigo-50 via-white to-sky-50 dark:from-neutral/90 dark:via-slate-900 dark:to-neutral overflow-hidden pt-20 flex items-center justify-center"
      id="hero"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-100/30 dark:bg-indigo-900/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-rose-100/30 dark:bg-rose-900/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center"
          >
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-6"
            >
              <span className="inline-block px-4 py-2 rounded-full bg-indigo-100/40 dark:bg-indigo-800/40 text-indigo-700 dark:text-indigo-200 text-sm font-semibold">
                Welcome to my portfolio
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-indigo-600 via-emerald-500 to-rose-500 bg-clip-text text-transparent"
            >
              Hello, I'm Julianna Leonise
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-neutral/70 dark:text-light/70 max-w-2xl mb-12 leading-relaxed"
            >
              I'm an emerging accounting and executive virtual assistant professional dedicated to helping business owners and entrepreneurs manage their finances and administrative tasks with care and precision. As someone passionate about building strong foundational business practices, I bring enthusiasm, reliability, and a commitment to continuous learning to every client engagement.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.a
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(61, 89, 65, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                href="#projects"
                className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-emerald-500 text-white font-semibold rounded-lg transition-all duration-300 text-center shadow-lg hover:shadow-indigo-400/30"
              >
                View My Work
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                className="px-8 py-4 border-2 border-indigo-600 text-indigo-600 dark:text-accent dark:border-accent font-semibold rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/40 transition-all duration-300 text-center"
              >
                Get in Touch
              </motion.a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative h-96 md:h-full min-h-[400px]"
          >
            <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-indigo-50 to-rose-50 dark:from-slate-800 dark:to-neutral flex items-center justify-center ring-1 ring-indigo-200/40">
              {!imageError && (
                <Image
                  src="/photo.jpeg"
                  alt="Profile Photo"
                  fill
                  priority
                  className="object-cover"
                  onError={() => setImageError(true)}
                  onLoadingComplete={() => setImageError(false)}
                />
              )}

              {imageError && (
                <div className="flex items-center justify-center w-full h-full bg-gradient-to-br from-indigo-100 to-rose-50 dark:from-slate-700 dark:to-neutral rounded-2xl">
                  <span className="text-indigo-700 dark:text-indigo-200 font-semibold text-2xl">
                    Your Photo Here
                  </span>
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-70 transition-opacity duration-300"></div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10"
      >
        <svg className="w-6 h-6 text-primary dark:text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  )
}
