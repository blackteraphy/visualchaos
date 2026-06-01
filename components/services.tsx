"use client"

import { motion } from "framer-motion"
import { Palette, PenTool, Share2, Compass } from "lucide-react"

const services = [
  {
    icon: Palette,
    title: "Design de Branding",
    desc: "Logos, sistemas de identidade e diretrizes que dão à sua marca uma voz destemida e reconhecível.",
  },
  {
    icon: PenTool,
    title: "Ilustração",
    desc: "Ilustração autoral e traços únicos — expressivos, estranhos e totalmente seus.",
  },
  {
    icon: Share2,
    title: "Design para Redes Sociais",
    desc: "Templates e campanhas que param o feed, feitos para manter consistência em todas as redes.",
  },
  {
    icon: Compass,
    title: "Direção Criativa",
    desc: "Direção de arte de ponta a ponta que mantém cada ponto de contato marcante, coeso e na mensagem.",
  },
]

export function Services() {
  return (
    <section id="services" className="border-t border-border px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-2xl"
        >
          <p className="flex items-center gap-3 text-sm font-medium uppercase tracking-[0.3em] text-primary">
            <span className="h-px w-10 bg-primary" />
            Serviços
          </p>
          <h2 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight text-foreground sm:text-6xl">
            O que criamos para você
          </h2>
        </motion.div>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative bg-card p-8 transition-colors duration-300 hover:bg-secondary md:p-12"
            >
              <div className="mb-8 flex size-14 items-center justify-center rounded-full border border-primary text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                <s.icon className="size-6" />
              </div>
              <h3 className="font-display text-2xl tracking-tight text-foreground md:text-3xl">{s.title}</h3>
              <p className="mt-4 max-w-sm text-pretty leading-relaxed text-muted-foreground">{s.desc}</p>
              <span className="mt-6 inline-block font-display text-5xl text-border transition-colors duration-300 group-hover:text-primary/30">
                0{i + 1}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
