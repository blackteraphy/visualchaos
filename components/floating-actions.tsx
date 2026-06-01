"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUp, MessageCircle, X, Mail, Phone, Instagram, Check } from "lucide-react"

const contacts = [
  { icon: Mail, label: "E-mail", value: "blackteraphy@gmail.com", href: "mailto:blackteraphy@gmail.com" },
  { icon: Phone, label: "Telefone", value: "(13) 99192-8012", href: "tel:+5513991928012" },
  { icon: Instagram, label: "Instagram", value: "@y2k.bl4ck", href: "https://instagram.com/y2k.bl4ck" },
]

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false)
  const [open, setOpen] = useState(false)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" })

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => {
      setSent(false)
      setOpen(false)
    }, 2200)
  }

  return (
    <>
      {/* Botões flutuantes */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-3">
        <AnimatePresence>
          {showTop && (
            <motion.button
              key="top"
              type="button"
              onClick={scrollToTop}
              aria-label="Voltar ao início da página"
              initial={{ opacity: 0, scale: 0.5, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: 10 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.92 }}
              className="flex size-12 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-lg transition-colors hover:border-primary hover:text-primary"
            >
              <ArrowUp className="size-5" />
            </motion.button>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Abrir popup de contato"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.92 }}
          className="flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30"
        >
          <MessageCircle className="size-6" />
        </motion.button>
      </div>

      {/* Popup de contato */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-end justify-center p-4 sm:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Fale conosco"
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.96 }}
              transition={{ type: "spring", damping: 24, stiffness: 280 }}
              className="relative w-full max-w-md overflow-hidden rounded-3xl border border-border bg-card p-8"
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fechar"
                className="absolute right-5 top-5 text-muted-foreground transition-colors hover:text-primary"
              >
                <X className="size-6" />
              </button>

              <p className="flex items-center gap-3 text-sm font-medium uppercase tracking-[0.3em] text-primary">
                <span className="h-px w-8 bg-primary" />
                Contato
              </p>
              <h3 className="mt-4 font-display text-4xl leading-none tracking-tight text-foreground">
                FALE <span className="text-primary">CONOSCO</span>
              </h3>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                Escolha o canal que preferir ou mande uma mensagem rápida agora mesmo.
              </p>

              <div className="mt-6 flex flex-col gap-2">
                {contacts.map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    className="flex items-center gap-4 rounded-xl border border-border px-4 py-3 transition-colors hover:border-primary hover:bg-secondary"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                      <c.icon className="size-5" />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-xs uppercase tracking-wider text-muted-foreground">{c.label}</span>
                      <span className="text-sm font-medium text-foreground">{c.value}</span>
                    </span>
                  </a>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3">
                <input
                  required
                  type="email"
                  placeholder="Seu e-mail"
                  aria-label="Seu e-mail"
                  className="rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
                />
                <textarea
                  required
                  rows={3}
                  placeholder="Sua mensagem..."
                  aria-label="Sua mensagem"
                  className="resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
                >
                  {sent ? (
                    <>
                      <Check className="size-5" /> Mensagem enviada
                    </>
                  ) : (
                    "Enviar mensagem"
                  )}
                </motion.button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
