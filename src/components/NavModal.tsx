import type { RefObject } from 'react'
import type { NavItem } from '../data/navigation'

interface NavModalProps {
  open: boolean
  items: NavItem[]
  activePage: string
  onSelect: (id: string) => void
  onClose: () => void
  panelRef: RefObject<HTMLDivElement | null>
  overlayRef: RefObject<HTMLDivElement | null>
}

function NavModal({
  open,
  items,
  activePage,
  onSelect,
  onClose,
  panelRef,
  overlayRef,
}: NavModalProps) {
  return (
    <>
      <div
        ref={overlayRef}
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 z-[60] hidden bg-midnight/55 opacity-0 backdrop-blur-sm"
      />

      <div
        ref={panelRef}
        id="site-navigation"
        role="dialog"
        aria-modal="true"
        aria-label="Portfolio navigation"
        aria-hidden={!open}
        inert={!open}
        className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] left-1/2 z-[61] hidden w-[min(320px,calc(100vw-2rem))] -translate-x-1/2 overflow-y-auto overflow-x-hidden overscroll-contain rounded-[20px] border border-line/90 bg-surface/95 p-3 text-ink opacity-0 shadow-[0_40px_120px_rgba(0,0,0,0.7),0_0_50px_rgba(181,106,245,0.08)] backdrop-blur-2xl [scrollbar-width:none] sm:bottom-[calc(5.25rem+env(safe-area-inset-bottom))] [&::-webkit-scrollbar]:hidden"
        style={{ maxHeight: 'calc(100svh - 9rem)' }}
      >
        <div
          data-nav-chrome
          className="flex items-center justify-between gap-5 px-2 pb-2.5 pt-1 font-mono text-[9px] uppercase tracking-label text-subtle"
        >
          <span>Navigation</span>
          <span>{String(items.length).padStart(2, '0')} sections</span>
        </div>

        <nav aria-label="Portfolio sections">
          <ul className="m-0 list-none p-0">
            {items.map((item, index) => {
              const isActive = activePage === item.id

              return (
                <li key={item.id}>
                  <a
                    data-nav-link
                    href={`#${item.id}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(event) => {
                      event.preventDefault()
                      onSelect(item.id)
                    }}
                    className={`group grid grid-cols-[1.5rem_1fr_auto] items-center gap-3 border-b border-line/60 py-3.5 pl-2 font-display text-[17px] leading-none tracking-[-0.03em] transition-colors duration-200 last:border-b-0 hover:text-lavender focus-visible:text-lavender ${
                      isActive ? 'text-fuchsia' : 'text-ink'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`font-mono text-[10px] tracking-label transition-colors ${
                        isActive ? 'text-fuchsia/80' : 'text-subtle'
                      }`}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`font-mono text-[11px] transition-all duration-200 ${
                        isActive
                          ? 'text-fuchsia opacity-100'
                          : '-translate-x-1 text-subtle opacity-0 group-hover:translate-x-0 group-hover:text-lavender group-hover:opacity-100'
                      }`}
                    >
                      {isActive ? '●' : '↗'}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </>
  )
}

export default NavModal
