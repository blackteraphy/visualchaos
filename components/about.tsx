"use client"

import { motion } from "framer-motion"

const stats = [
  { value: "56+", label: "Projetos entregues" },
  { value: "5 anos", label: "De trabalho" },
  { value: "32", label: "Clientes felizes" },
]

export function About() {
  return (
    <section id="about" className="relative px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="md:col-span-4"
        >
          <p className="flex items-center gap-3 text-sm font-medium uppercase tracking-[0.3em] text-primary">
            <span className="h-px w-10 bg-primary" />
            Sobre
          </p>
        </motion.div>

        <div className="md:col-span-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="font-display text-4xl leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl"
          >
            Sou um designer que acredita que as melhores ideias vivem na beira do{" "}
            <span className="text-primary">caos controlado</span>.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-8 grid gap-6 text-pretty text-lg leading-relaxed text-muted-foreground md:grid-cols-2"
          >
            <p>
              Por quase uma década, ajudei marcas a encontrarem sua voz por meio de tipografia ousada, ilustração
              expressiva e layouts que se recusam a jogar pelo seguro. Cada projeto começa como uma bagunça de
              referências e é então lapidado em uma identidade única e destemida.
            </p>
            <p>
              Trabalho com branding, editorial, cartazes e redes sociais. Minha obsessão é o contraste — suave e
              marcante, limpo e selvagem — a tensão que faz as pessoas pararem de rolar a tela e realmente sentirem algo.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-14 grid grid-cols-3 gap-6 border-t border-border pt-10"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl tracking-tight text-primary sm:text-5xl">{s.value}</p>
                <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
