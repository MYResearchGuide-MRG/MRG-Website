import { useEffect, useId, useRef } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowUpRight, ChevronDown } from "lucide-react"
import type { Route } from "@/lib/results"
import styles from "./nav-dropdown.module.css"

export function NavDropdown({
  label,
  items,
  route,
  mobile = false,
  open,
  setOpenGroup,
  onNavigate,
}: {
  label: string
  items: readonly { label: string; href: string; route: Route }[]
  route: Route
  mobile?: boolean
  open: boolean
  setOpenGroup: (label: string | null) => void
  onNavigate: () => void
}) {
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const panelId = useId()
  const reduced = useReducedMotion()
  const active = items.some((item) => item.route === route)

  useEffect(() => {
    if (!open) return
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpenGroup(null)
    }
    const navigate = () => setOpenGroup(null)
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      event.stopPropagation()
      setOpenGroup(null)
      trigger.current?.focus()
    }
    // On mobile, keep the rows in place until the next tap completes.
    if (!mobile) document.addEventListener("pointerdown", outside)
    document.addEventListener("keydown", escape)
    const desktop = window.matchMedia("(min-width: 1024px)")
    desktop.addEventListener("change", navigate)
    window.addEventListener("hashchange", navigate)
    return () => {
      document.removeEventListener("pointerdown", outside)
      document.removeEventListener("keydown", escape)
      desktop.removeEventListener("change", navigate)
      window.removeEventListener("hashchange", navigate)
    }
  }, [open, mobile, setOpenGroup])

  const links = items.map((item) => (
    <a
      key={item.href}
      href={item.href}
      aria-current={item.route === route ? "page" : undefined}
      onClick={() => {
        setOpenGroup(null)
        onNavigate()
      }}
    >
      {item.label}
      {!mobile && <ArrowUpRight size={14} aria-hidden />}
    </a>
  ))

  return (
    <div
      ref={root}
      className={mobile ? undefined : styles.desktop}
      onBlur={(event) => {
        if (
          open &&
          !mobile &&
          !event.currentTarget.contains(event.relatedTarget)
        )
          setOpenGroup(null)
      }}
    >
      <button
        ref={trigger}
        type="button"
        className={mobile ? styles.mobileTrigger : styles.trigger}
        data-active={active || undefined}
        aria-current={mobile && active && !open ? "location" : undefined}
        aria-expanded={open}
        aria-controls={mobile || open ? panelId : undefined}
        onClick={() => setOpenGroup(open ? null : label)}
      >
        {label} <ChevronDown size={mobile ? 17 : 14} aria-hidden />
      </button>
      {mobile ? (
        <div
          id={panelId}
          inert={!open}
          data-open={open}
          className={styles.submenu}
        >
          <div className={styles.submenuLinks}>{links}</div>
        </div>
      ) : (
        <AnimatePresence>
          {open && (
            <motion.div
              id={panelId}
              className={styles.panel}
              initial={{ opacity: 0, y: reduced ? 0 : -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{
                opacity: 0,
                y: -6,
                transition: { duration: reduced ? 0 : 0.18, ease: "easeOut" },
              }}
              transition={{
                duration: reduced ? 0 : 0.26,
                ease: [0.22, 0.8, 0.25, 1],
              }}
            >
              {links}
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  )
}
