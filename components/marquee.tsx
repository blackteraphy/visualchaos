"use client"

import { motion } from "framer-motion"

const items = ["BRANDING", "ILUSTRAÇÃO", "CARTAZES", "REDES SOCIAIS", "DIREÇÃO CRIATIVA", "MOTION"]

export function Marquee() {
  const row = [...items, ...items]
  return (
    <div className="border-y border-border bg-primary py-4 text-primary-foreground">
      <motion.div
        className="flex w-max gap-8 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 22, ease: "linear", repeat: Number.POSITIVE_INFINITY }}
      >
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-8 font-display text-2xl tracking-tight md:text-3xl">
            {item}
            <span className="text-xl">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}
