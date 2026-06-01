"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { Instagram, Mail, Phone, Check } from "lucide-react"

const socials = [
  { icon: Instagram, label: "@y2k.bl4ck no Instagram", href: "https://instagram.com/y2k.bl4ck" },
  { icon: Mail, label: "blackteraphy@gmail.com", href: "mailto:blackteraphy@gmail.com" },
  { icon: Phone, label: "(13) 99192-8012", href: "tel:+5513991928012" },
]

export function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="border-t border-border px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-2">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-5xl leading-[0.95] tracking-tight text-foreground sm:text-7xl"
          >
            VAMOS CRIAR
            <br />
            <span className="text-primary">CAOS</span>
          </motion.h2>
          <p className="mt-8 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
            Tem um projeto que precisa se destacar? Mande uma mensagem e vamos construir algo marcante juntos.
          </p>

          <div className="mt-10 flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="flex size-12 items-center justify-center rounded-full border border-border text-foreground transition-all duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                <s.icon className="size-5" />
              </a>
            ))}
          </div>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-col gap-6"
        >
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="text-sm font-medium text-muted-foreground">
              Nome
            </label>
            <input
              id="name"
              name="name"
              required
              placeholder="Seu nome"
              className="rounded-xl border border-border bg-card px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-sm font-medium text-muted-foreground">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="voce@email.com"
              className="rounded-xl border border-border bg-card px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-sm font-medium text-muted-foreground">
              Mensagem
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              placeholder="Conte sobre o seu projeto..."
              className="resize-none rounded-xl border border-border bg-card px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
            />
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground"
          >
            {sent ? (
              <>
                <Check className="size-5" /> Mensagem enviada
              </>
            ) : (
              "Enviar mensagem"
            )}
          </motion.button>
        </motion.form>
      </div>
    </section>
  )
}
