"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

type Project = {
  title: string
  category: string
  image: string
  span: string
}

const projects: Project[] = [
  { title: "BrandBoard - Visual Chaos", category: "Branding", image: "/work-branding.png", span: "md:col-span-7" },
  { title: "Capa de Album - Difty", category: "Capas", image: "/work-illustration.png", span: "md:col-span-5" },
  { title: "Antes que o corpo vire prova - FAZ Teatro", category: "Cartazes", image: "/work-poster.png", span: "md:col-span-5" },
  { title: "YCSV - Yacht Club", category: "Redes Sociais", image: "/work-social.png", span: "md:col-span-7" },
  { title: "Design - Subsolo013", category: "Editorial", image: "/work-editorial.png", span: "md:col-span-6" },
  { title: "Lov3&e", category: "Illustrator", image: "/work-motion.png", span: "md:col-span-6" },
]

const categories = ["Todos", "Branding", "Ilustração", "Cartazes", "Redes Sociais"]

export function Portfolio() {
  const [filter, setFilter] = useState("Todos")
  const visible = filter === "Todos" ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="work" className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-5xl leading-none tracking-tight text-foreground sm:text-7xl md:text-8xl"
          >
TRABALHOS <span className="text-primary">SELECIONADOS</span>
          </motion.h2>

          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ${
                  filter === c
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-12">
          {visible.map((p) => (
            <motion.a
              key={p.title}
              href="#contact"
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className={`group relative block overflow-hidden rounded-2xl border border-border ${p.span}`}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={p.image || "/placeholder.svg"}
                  alt={`${p.title} — projeto de ${p.category}`}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent opacity-80" />
              </div>

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                <div className="translate-y-2 transition-transform duration-500 group-hover:translate-y-0">
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">{p.category}</p>
                  <h3 className="mt-1 font-display text-2xl tracking-tight text-foreground md:text-3xl">{p.title}</h3>
                </div>
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground opacity-0 transition-all duration-500 group-hover:opacity-100">
                  <ArrowUpRight className="size-5" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
