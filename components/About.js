import { motion } from "framer-motion"
import { useEffect, useState } from "react"

const skills = [
  { name: "Frontend Development", level: 95 },
  { name: "Backend Development", level: 85 },
  { name: "UI/UX Design", level: 80 },
  { name: "Database Design", level: 88 },
  { name: "DevOps & Cloud", level: 82 },
  { name: "Team Leadership", level: 90 },
]

const stats = [
  { label: "Projects Completed", value: 50 },
  { label: "Happy Clients", value: 30 },
  { label: "Years Experience", value: 5 },
  { label: "Technologies", value: 25 },
]

function AnimatedCounter({ value, duration = 2 }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const increment = value / (duration * 60)
    const interval = setInterval(() => {
      start += increment
      if (start >= value) {
        setCount(value)
        clearInterval(interval)
      } else {
        setCount(Math.floor(start))
      }
    }, 1000 / 60)
    return () => clearInterval(interval)
  }, [value, duration])

  return count
}

export default function About() {
  return (
    <section className="py-20 px-6 bg-white dark:bg-slate-900" id="about">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-neutral/70 dark:text-light/70 text-lg max-w-3xl mx-auto">
            I am a full-stack developer with 5+ years of experience building scalable web applications. Passionate about clean code, innovative solutions, and creating seamless user experiences.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-neutral dark:text-light">Core Skills</h3>
            {skills.map((skill, idx) => (
              <div key={skill.name}>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-neutral/80 dark:text-light/80">
                    {skill.name}
                  </span>
                  <span className="text-primary font-bold">{skill.level}%</span>
                </div>
                <motion.div className="h-2 bg-neutral/20 dark:bg-neutral rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-primary to-secondary"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1, duration: 0.8 }}
                  />
                </motion.div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-gradient-to-br from-primary/10 to-secondary/10 dark:from-primary/20 dark:to-secondary/20 p-6 rounded-xl text-center border border-primary/20 dark:border-primary/30"
              >
                <motion.div className="text-4xl font-bold text-primary mb-2">
                  <AnimatedCounter value={stat.value} />+
                </motion.div>
                <p className="text-neutral/70 dark:text-light/70 font-semibold">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary/10 to-secondary/10 dark:from-primary/20 dark:to-secondary/20 p-8 rounded-xl border border-primary/20 dark:border-primary/30"
        >
          <h3 className="text-2xl font-bold mb-4 text-neutral dark:text-light">
            Tech Stack
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL", "MongoDB", "Docker", "AWS"].map((tech) => (
              <motion.div
                key={tech}
                whileHover={{ scale: 1.05, y: -5 }}
                className="px-4 py-3 bg-white dark:bg-neutral rounded-lg text-center font-semibold text-primary dark:text-accent shadow-md border border-primary/10 dark:border-primary/20"
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
