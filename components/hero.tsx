"use client"

import { motion } from "framer-motion"
import { ArrowDown } from "lucide-react"

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 pt-24 md:px-10">
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-primary/15 blur-[140px]" />

      <div className="mx-auto w-full max-w-7xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 flex items-center gap-3 text-sm font-medium uppercase tracking-[0.3em] text-primary"
        >
          <span className="h-px w-10 bg-primary" />
          Estúdio de Design &amp; Ilustração
        </motion.p>

        <div className="select-none">
          <motion.h1
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display text-[18vw] leading-[0.85] tracking-tight text-foreground md:text-[14vw]"
          >
            VISUAL
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="chaos-condense -mt-[2vw] text-[26vw] text-primary md:text-[20vw]"
            style={{ transform: "scaleY(1.35)", transformOrigin: "left center" }}
          >
            CHAOS
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-md text-pretty text-base leading-relaxed text-muted-foreground">
            Transformamos ideias cruas em identidades visuais marcantes e inesquecíveis. Branding, ilustração e cartazes
            feitos para quebrar o padrão.
          </p>

          <motion.a
            href="#work"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="group inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground"
          >
            Ver Trabalhos
            <ArrowDown className="size-5 transition-transform duration-300 group-hover:translate-y-1" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
