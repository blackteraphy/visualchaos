export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-border px-6 pb-10 pt-16 md:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="chaos-condense select-none text-center font-display text-[19vw] leading-none tracking-tight text-primary/90">
          VISUAL CHAOS
        </p>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} Visual Chaos Studio. Todos os direitos reservados.</p>
          <p>Design &amp; Ilustração — feito com volume no máximo.</p>
        </div>
      </div>
    </footer>
  )
}
