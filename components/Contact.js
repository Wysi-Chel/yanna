import { useState } from "react"
import { motion } from "framer-motion"
import { FiMail, FiPhone, FiMapPin, FiCheck } from "react-icons/fi"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = "Name is required"
    if (!formData.email.trim()) newErrors.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Invalid email"
    if (!formData.subject.trim()) newErrors.subject = "Subject is required"
    if (!formData.message.trim()) newErrors.message = "Message is required"
    return newErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    setErrors({})
    setSubmitted(true)
    setFormData({ name: "", email: "", subject: "", message: "" })
    setTimeout(() => setSubmitted(false), 5000)
  }

  const contactInfo = [
    { icon: FiMail, text: "hello@example.com" },
    { icon: FiPhone, text: "+1 (555) 123-4567" },
    { icon: FiMapPin, text: "San Francisco, CA" },
  ]

  return (
    <section className="py-20 px-6 bg-light dark:bg-slate-900" id="contact">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-neutral/70 dark:text-light/70 text-lg max-w-2xl mx-auto">
            Have a project in mind? I would love to hear from you. Let us create something amazing together.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {contactInfo.map((item, idx) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={idx}
                  whileHover={{ x: 10 }}
                  className="flex gap-4 items-start p-4 rounded-lg hover:bg-primary/5 dark:hover:bg-primary/10 transition-colors"
                >
                  <div className="p-3 bg-primary/10 dark:bg-primary/20 rounded-lg flex-shrink-0">
                    <Icon className="text-primary text-xl" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral dark:text-light mb-1">
                      {item.text.split(" ")[0]}
                    </h3>
                    <p className="text-neutral/70 dark:text-light/70">{item.text}</p>
                  </div>
                </motion.div>
              )
            })}

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="pt-8 border-t border-neutral/20 dark:border-primary/20"
            >
              <h3 className="font-semibold text-neutral dark:text-light mb-4">
                Follow Me
              </h3>
              <div className="flex gap-4">
                {["Twitter", "LinkedIn", "GitHub"].map((social) => (
                  <motion.a
                    key={social}
                    whileHover={{ scale: 1.1, y: -5 }}
                    href="#"
                    className="w-10 h-10 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors border border-primary/20"
                  >
                    {social[0]}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg flex items-center gap-3 text-green-700 dark:text-green-400"
                >
                  <FiCheck size={20} />
                  <span>Message sent successfully! I will get back to you soon.</span>
                </motion.div>
              )}

              {["name", "email", "subject"].map((field) => (
                <div key={field}>
                  <input
                    type={field === "email" ? "email" : "text"}
                    name={field}
                    placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                    value={formData[field]}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-white dark:bg-neutral border rounded-lg transition-all duration-300 text-neutral dark:text-light placeholder-neutral/50 dark:placeholder-light/50 focus:outline-none ${
                      errors[field]
                        ? "border-red-500 dark:border-red-500"
                        : "border-neutral/20 dark:border-primary/20 focus:border-primary dark:focus:border-accent"
                    }`}
                  />
                  {errors[field] && (
                    <p className="text-red-500 text-sm mt-1">{errors[field]}</p>
                  )}
                </div>
              ))}

              <div>
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-white dark:bg-neutral border rounded-lg transition-all duration-300 text-neutral dark:text-light placeholder-neutral/50 dark:placeholder-light/50 focus:outline-none resize-none ${
                    errors.message
                      ? "border-red-500"
                      : "border-neutral/20 dark:border-primary/20 focus:border-primary dark:focus:border-accent"
                  }`}
                />
                {errors.message && (
                  <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                )}
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 border border-primary/50"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
