interface TopbarProps {
  onNavigate: (id: string) => void
}

function Topbar({ onNavigate }: TopbarProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/60 bg-midnight/60 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-[min(1180px,88%)] items-center justify-between sm:h-[72px]">
        <a
          href="#home"
          aria-label="Uboho Akpanitiat, home"
          onClick={(event) => {
            event.preventDefault()
            onNavigate('home')
          }}
          data-float="true"
          className="font-display text-[26px] font-bold tracking-[-0.06em] text-fuchsia"
        >
          U<span className="text-lavender">B</span>
        </a>

        <a
          href="#contact"
          onClick={(event) => {
            event.preventDefault()
            onNavigate('contact')
          }}
          data-float="true"
          className="group flex items-center gap-2.5 font-mono text-[9px] uppercase tracking-label text-ink-muted transition-colors duration-300 hover:text-lavender sm:text-[10px]"
        >
          <span
            aria-hidden="true"
            className="inline-block size-1.5 animate-status-pulse rounded-full bg-fuchsia shadow-[0_0_8px_rgba(242,10,191,0.8)]"
          />
          Open to opportunities
        </a>
      </div>
    </header>
  )
}

export default Topbar
