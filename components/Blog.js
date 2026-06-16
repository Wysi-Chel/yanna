import { motion } from "framer-motion"
import { FiArrowRight, FiCalendar, FiUser } from "react-icons/fi"

const posts = [
  {
    id: 1,
    title: "Building Scalable Applications with React and Node.js",
    excerpt: "Explore best practices for architecting large-scale web applications using modern JavaScript.",
    author: "You",
    date: "Jun 10, 2024",
    category: "Development",
    readTime: "8 min read",
  },
  {
    id: 2,
    title: "The Future of Web Design: Trends to Watch in 2024",
    excerpt: "Discover emerging design patterns reshaping the web development landscape.",
    author: "You",
    date: "Jun 5, 2024",
    category: "Design",
    readTime: "6 min read",
  },
  {
    id: 3,
    title: "Optimizing Database Queries for Performance",
    excerpt: "Learn advanced techniques for improving database performance in production systems.",
    author: "You",
    date: "May 28, 2024",
    category: "Backend",
    readTime: "10 min read",
  },
]

export default function Blog() {
  return (
    <section className="py-20 px-6 bg-white dark:bg-slate-900" id="blog">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Latest Articles
          </h2>
          <p className="text-neutral/70 dark:text-light/70 text-lg max-w-2xl mx-auto">
            Insights, tutorials, and stories about web development, design, and technology trends.
          </p>
        </motion.div>

        <motion.div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-light dark:bg-neutral rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-neutral/10 dark:border-primary/20 flex flex-col"
            >
              <div className="h-48 bg-gradient-to-br from-primary/20 to-secondary/20 dark:from-primary/10 dark:to-secondary/10 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-primary/30 to-secondary/30 transition-opacity duration-300" />
                <span className="text-neutral/40 dark:text-primary/30 text-sm font-semibold">
                  {post.category}
                </span>
              </div>

              <div className="p-6 flex flex-col justify-between h-full">
                <div>
                  <h3 className="text-xl font-bold mb-3 text-neutral dark:text-light group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-neutral/70 dark:text-light/70 mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>

                <div>
                  <div className="flex flex-col gap-3 mb-4 pb-4 border-t border-neutral/20 dark:border-primary/20 pt-4">
                    <div className="flex items-center gap-2 text-sm text-neutral/60 dark:text-light/60">
                      <FiCalendar size={16} />
                      {post.date}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-neutral/60 dark:text-light/60">
                      <FiUser size={16} />
                      {post.author} • {post.readTime}
                    </div>
                  </div>
                  <motion.a
                    whileHover={{ x: 5 }}
                    href="#"
                    className="inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors font-semibold"
                  >
                    Read More
                    <FiArrowRight size={18} />
                  </motion.a>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mt-12">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#"
            className="inline-block px-8 py-3 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-lg hover:shadow-lg transition-all border border-primary/50"
          >
            View All Articles
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
