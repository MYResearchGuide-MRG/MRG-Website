import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowUpRight, LayoutDashboard, Menu, X } from "lucide-react"

import { homeRouteHash, useRoute, type Route } from "@/lib/results"
import { useDemoDayYear } from "@/lib/demo-day"
import { MysspLogo } from "@/components/layout/myssp-logo"
import { NavDropdown } from "@/components/layout/nav-dropdown"
import { ProfileMenu } from "@/components/layout/profile-menu"
import { audienceLinks, demoDayItems, projectItems, resourcesLink } from "@/lib/site"
import { cn } from "@/lib/utils"
import action from "@/components/ui/nav-action.module.css"
import styles from "./site-header.module.css"

function NavigationLinks({
  route,
  mobile = false,
  onNavigate,
}: {
  route: Route
  mobile?: boolean
  onNavigate: () => void
}) {
  const [openGroup, setOpenGroup] = React.useState<string | null>(null)
  const year = useDemoDayYear()
  const items = [
    ...audienceLinks,
    { label: "Projects", links: projectItems },
    {
      label: "Demo Day",
      links: demoDayItems.map((item) => ({
        ...item,
        href: `${item.href}/${year}`,
      })),
    },
    resourcesLink,
  ]
  return items.map((item) =>
    "links" in item ? (
      <NavDropdown
        key={item.label}
        label={item.label}
        items={item.links}
        mobile={mobile}
        route={route}
        open={openGroup === item.label}
        setOpenGroup={setOpenGroup}
        onNavigate={onNavigate}
      />
    ) : (
      <a
        key={item.href}
        href={item.href}
        onClick={onNavigate}
        aria-current={item.href === `#/${route}` ? "page" : undefined}
        className={
          mobile
            ? styles.panelLink
            : "text-sm font-normal whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground"
        }
      >
        {item.label}
      </a>
    )
  )
}

export function SiteHeader({
  signedIn,
  isAdmin,
  isJudge,
  onSignIn,
  onSignOut,
}: {
  signedIn: boolean
  isAdmin: boolean
  isJudge: boolean
  onSignIn: () => void
  onSignOut: () => void
}) {
  const [scrolled, setScrolled] = React.useState(() => window.scrollY > 30)
  const [menuOpen, setMenuOpen] = React.useState(false)
  const reduced = useReducedMotion()
  const route = useRoute()
  const shellRef = React.useRef<HTMLDivElement>(null)
  const toggleRef = React.useRef<HTMLButtonElement>(null)
  const panelRef = React.useRef<HTMLElement>(null)
  const closeMenu = () => setMenuOpen(false)

  React.useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      // Ignore small scroll reversals while the bar is settling.
      if (y > 30) setScrolled(true)
      else if (y <= 8) setScrolled(false)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  React.useEffect(() => {
    if (!menuOpen) return

    const previousOverflow = document.body.style.overflow
    const previousGutter = document.documentElement.style.scrollbarGutter
    document.documentElement.style.scrollbarGutter = "stable"
    document.body.style.overflow = "hidden"
    panelRef.current?.querySelector("a")?.focus({ preventScroll: true })

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!shellRef.current?.contains(event.target as Node)) setMenuOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
      if (event.key !== "Tab" || !shellRef.current) return
      // Keep keyboard focus in the header while background scrolling is locked.
      const focusable = Array.from(
        shellRef.current.querySelectorAll<HTMLElement>("a[href], button")
      ).filter(
        (element) =>
          !element.closest("[inert]") && element.getClientRects().length > 0
      )
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }
    const desktop = window.matchMedia("(min-width: 1024px)")
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false)
    }
    document.addEventListener("pointerdown", closeOnOutsideClick)
    window.addEventListener("keydown", onKey)
    desktop.addEventListener("change", closeOnDesktop)
    return () => {
      document.body.style.overflow = previousOverflow
      document.documentElement.style.scrollbarGutter = previousGutter
      document.removeEventListener("pointerdown", closeOnOutsideClick)
      window.removeEventListener("keydown", onKey)
      desktop.removeEventListener("change", closeOnDesktop)
    }
  }, [menuOpen])

  const floating = scrolled || menuOpen

  return (
    <header
      className={cn(
        styles.viewport,
        "pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center px-3"
      )}
    >
      <div
        ref={shellRef}
        data-floating={floating}
        className={cn(
          styles.shell,
          "pointer-events-auto relative w-full rounded-xl border text-foreground",
          floating ? "bg-card" : "bg-background",
          floating
            ? "border-border shadow-[0_8px_26px_#0006]"
            : "border-transparent"
        )}
      >
        <div className={styles.row}>
          <a
            href={homeRouteHash}
            onClick={closeMenu}
            aria-label="MYSSP home"
            className="flex shrink-0 items-center"
          >
            <span
              className={signedIn ? "max-[420px]:hidden" : "max-[380px]:hidden"}
            >
              <MysspLogo className="h-auto w-36 sm:w-[156px]" />
            </span>
            <img
              src="/myssp-icon.png"
              alt="MYSSP"
              className={cn(
                "hidden size-9 object-contain",
                signedIn ? "max-[420px]:block" : "max-[380px]:block"
              )}
            />
          </a>

          <nav
            aria-label="Main navigation"
            className={cn(
              "hidden items-center lg:flex",
              signedIn ? "gap-3" : "gap-4 xl:gap-5"
            )}
          >
            <NavigationLinks route={route} onNavigate={closeMenu} />
            {isJudge && (
              <a
                href="#/judging"
                aria-current={route === "judging" ? "page" : undefined}
                className="text-sm font-normal whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground"
              >
                Judging
              </a>
            )}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5 justify-self-end">
            {/* Both shortcuts are also in ProfileMenu when space is tight. */}
            {signedIn && isAdmin && !isJudge && (
              <a
                href="#/admin"
                onClick={closeMenu}
                className={cn(
                  styles.adminLink,
                  "hidden min-[1120px]:inline-flex"
                )}
              >
                Admin panel
              </a>
            )}
            {signedIn && (
              <ProfileMenu isAdmin={isAdmin} onSignOut={onSignOut} />
            )}
            {signedIn ? (
              <button
                type="button"
                className={cn(
                  action.button,
                  (isAdmin || isJudge) && "lg:hidden!"
                )}
                onClick={() => {
                  closeMenu()
                  onSignOut()
                }}
                aria-haspopup="dialog"
              >
                Sign out <ArrowUpRight size={15} aria-hidden />
              </button>
            ) : (
              <button
                type="button"
                className={action.button}
                onClick={() => {
                  closeMenu()
                  onSignIn()
                }}
                aria-haspopup="dialog"
              >
                Sign in <ArrowUpRight size={15} aria-hidden />
              </button>
            )}

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="flex size-11 items-center justify-center rounded-lg hover:bg-foreground/[0.06] lg:hidden"
              aria-label={
                menuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-menu"
            >
              {menuOpen ? (
                <X className="size-[22px]" aria-hidden />
              ) : (
                <Menu className="size-[22px]" aria-hidden />
              )}
            </button>
          </div>
        </div>

        <div inert={!menuOpen}>
          <AnimatePresence>
            {menuOpen && (
              <motion.nav
                ref={panelRef}
                id="mobile-navigation-menu"
                aria-label="Mobile navigation"
                className="absolute inset-x-0 top-[calc(100%+8px)] max-h-[calc(100dvh-114px)] overflow-y-auto overscroll-contain rounded-xl border border-border bg-popover p-3 shadow-[0_16px_40px_rgb(0_0_0/0.35)] lg:hidden"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{
                  opacity: 0,
                  y: -6,
                  transition: { duration: reduced ? 0 : 0.18, ease: "easeOut" },
                }}
                transition={{
                  duration: reduced ? 0 : 0.28,
                  ease: [0.22, 0.8, 0.25, 1],
                }}
              >
                <div className="grid">
                  <NavigationLinks
                    route={route}
                    mobile
                    onNavigate={closeMenu}
                  />
                  {isJudge && (
                    <a
                      href="#/judging"
                      onClick={closeMenu}
                      aria-current={route === "judging" ? "page" : undefined}
                      className={styles.panelLink}
                    >
                      Judging
                    </a>
                  )}
                  {signedIn && isAdmin && (
                    <a
                      href="#/admin"
                      onClick={closeMenu}
                      className="mt-2 flex items-center gap-3 border-t border-border px-4 py-3.5 text-[15px] text-foreground transition-colors hover:bg-foreground/[0.06]"
                    >
                      <LayoutDashboard size={17} aria-hidden />
                      Admin panel
                      <ArrowUpRight size={15} className="ml-auto" aria-hidden />
                    </a>
                  )}
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  )
}
