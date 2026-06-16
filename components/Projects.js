import { useState } from "react"
import { motion } from "framer-motion"
import { FiGithub, FiExternalLink } from "react-icons/fi"

const projectsData = [
  {
    id: 1,
    title: "Modern SaaS Platform",
    description: "Full-stack SaaS application with real-time collaboration and advanced analytics.",
    tags: ["React", "Node.js", "PostgreSQL", "WebSocket"],
    category: "fullstack",
  },
  {
    id: 2,
    title: "AI Chat Application",
    description: "Intelligent chatbot powered by GPT with custom training capabilities.",
    tags: ["React", "Python", "AI/ML", "Firebase"],
    category: "ai",
  },
  {
    id: 3,
    title: "E-Commerce Platform",
    description: "Scalable e-commerce solution with payment integration.",
    tags: ["Next.js", "Stripe", "MongoDB", "Tailwind"],
    category: "ecommerce",
  },
  {
    id: 4,
    title: "Design System",
    description: "Comprehensive component library for enterprise applications.",
    tags: ["React", "Storybook", "TypeScript", "CSS"],
    category: "design",
  },
  {
    id: 5,
    title: "Data Visualization Tool",
    description: "Interactive dashboard for real-time data analysis.",
    tags: ["D3.js", "React", "PostgreSQL", "Analytics"],
    category: "fullstack",
  },
  {
    id: 6,
    title: "Mobile App",
    description: "Cross-platform mobile application with offline-first architecture.",
    tags: ["React Native", "Firebase", "Redux", "Expo"],
    category: "mobile",
  },
]

const categories = ["all", "fullstack", "ai", "ecommerce", "design", "mobile"]

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("all")

  const filtered =
    activeCategory === "all"
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory)

  return (
    <section className="py-20 px-6 bg-light dark:bg-slate-900" id="projects">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-neutral/70 dark:text-light/70 text-lg max-w-2xl mx-auto">
            A selection of recent projects showcasing my skills in full-stack development, design, and innovation.
          </p>
        </motion.div>

        <motion.div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 capitalize border ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-primary to-secondary text-white shadow-lg border-primary/50"
                  : "bg-white dark:bg-neutral text-neutral dark:text-light border-neutral/20 dark:border-neutral/50 hover:border-primary/50"
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((project, idx) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-white dark:bg-neutral rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-neutral/10 dark:border-primary/20"
            >
              <div className="relative h-48 bg-gradient-to-br from-primary/20 to-secondary/20 dark:from-primary/10 dark:to-secondary/10 flex items-center justify-center overflow-hidden">
                <motion.div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                  <div className="flex gap-4">
                    <motion.a
                      whileHover={{ scale: 1.2 }}
                      href="#"
                      className="p-2 bg-white rounded-full text-neutral hover:bg-primary hover:text-white transition-colors"
                    >
                      <FiGithub size={20} />
                    </motion.a>
                    <motion.a
                      whileHover={{ scale: 1.2 }}
                      href="#"
                      className="p-2 bg-white rounded-full text-neutral hover:bg-primary hover:text-white transition-colors"
                    >
                      <FiExternalLink size={20} />
                    </motion.a>
                  </div>
                </motion.div>
                <span className="text-neutral/40 dark:text-primary/30 font-semibold">Image</span>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2 text-neutral dark:text-light">
                  {project.title}
                </h3>
                <p className="text-neutral/70 dark:text-light/70 mb-4 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-semibold bg-primary/10 dark:bg-primary/20 text-primary rounded-full border border-primary/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
