import { useReducedMotion } from "motion/react"
import { ArrowUpRight, Mail } from "lucide-react"

import {
  DiscordIcon,
  InstagramIcon,
  LinkedinIcon,
  SpotifyIcon,
  TikTokIcon,
  YouTubeIcon,
} from "@/components/layout/social-icons"
import { MysspLogo } from "@/components/layout/myssp-logo"
import { homeRouteHash } from "@/lib/results"
import { audienceLinks, demoDayItems, navItems, siteConfig } from "@/lib/site"

import styles from "./site-footer.module.css"

const socialLinks = [
  {
    label: "Instagram (MRG)",
    href: "https://www.instagram.com/myresearchguide",
    title: "@myresearchguide",
    icon: InstagramIcon,
  },
  {
    label: "Instagram (MYSSP)",
    href: "https://www.instagram.com/myssp.official",
    title: "@myssp.official",
    icon: InstagramIcon,
  },
  {
    label: "Spotify",
    href: "https://open.spotify.com/show/0343tOxrMhvt2glKUdKVsT",
    icon: SpotifyIcon,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@MYResearchGuide_Official",
    icon: YouTubeIcon,
  },
  {
    label: "TikTok",
    href: "https://tiktok.com/@myresearchguide",
    icon: TikTokIcon,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/myresearchguide",
    icon: LinkedinIcon,
  },
  {
    label: "Discord",
    href: siteConfig.discordUrl,
    icon: DiscordIcon,
  },
  {
    label: "Email",
    href: `mailto:${siteConfig.contactEmail}`,
    title: siteConfig.contactEmail,
    icon: Mail,
  },
]

const linkGroups = [
  { title: "MYSSP 2026", links: [...audienceLinks, ...navItems, ...demoDayItems] },
  {
    title: "MYResearchGuide",
    links: [
      { label: "Main website", href: siteConfig.mainSiteUrl },
      { label: "About", href: `${siteConfig.mainSiteUrl}about` },
      { label: "The team", href: `${siteConfig.mainSiteUrl}team` },
      { label: "Researchers", href: `${siteConfig.mainSiteUrl}researchers` },
      { label: "Partners & Sponsors", href: `${siteConfig.mainSiteUrl}partner-sponsor` },
      { label: "Research Handbook", href: siteConfig.handbookUrl },
      { label: "Code of Conduct", href: siteConfig.codeOfConductUrl },
    ],
  },
  {
    title: "Get in touch",
    links: [
      { label: "Contact Us", href: `${siteConfig.mainSiteUrl}contact` },
      { label: "Mailing List", href: siteConfig.mailingListUrl },
      { label: "All our links", href: siteConfig.linktreeUrl },
    ],
  },
]

export function SiteFooter() {
  const reduced = useReducedMotion()
  return (
    <footer id="site-footer" className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <a
              href={homeRouteHash}
              aria-label="MYSSP home"
              className={styles.logoLink}
            >
              <MysspLogo className={styles.logo} />
            </a>
            <p className={styles.copyright}>
              © {new Date().getFullYear()} MYResearchGuide.
              <br />
              All rights reserved.
            </p>
          </div>
          {linkGroups.map(({ title, links }) => (
            <nav
              key={title}
              aria-label={`Footer ${title}`}
              className={styles.group}
            >
              <h2>{title}</h2>
              <ul>
                {links.map(({ label, href }) => {
                  const external = href.startsWith("http")
                  return (
                    <li key={label}>
                      <a
                        href={href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                      >
                        <span className="link-wipe">{label}</span>
                        {external && <ArrowUpRight size={12} aria-hidden />}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </nav>
          ))}
          <nav aria-label="Social media" className={styles.group}>
            <h2>Socials</h2>
            <ul>
              {socialLinks.map(({ label, href, title, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    title={title}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className={styles.social}
                  >
                    <Icon aria-hidden />
                    <span className="link-wipe">{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div
          className={styles.wordmark}
          aria-hidden="true"
          onPointerMove={(event) => {
            if (reduced || event.pointerType === "touch") return
            const { offsetX, offsetY } = event.nativeEvent
            event.currentTarget.style.setProperty(
              "--spot",
              `translate3d(${offsetX}px, ${offsetY}px, 0)`
            )
          }}
        >
          <span className={styles.spot} />
        </div>
      </div>
    </footer>
  )
}
