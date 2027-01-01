export const siteConfig = {
  mainSiteUrl: "https://www.myresearchguide.org/",
  mailingListUrl: "https://forms.gle/Sk9JS3kcKe8qw1cU6",
  discordUrl: "https://discord.gg/V5mRRsa2QS",
  linktreeUrl: "https://linktr.ee/myresearchguide",
  handbookUrl:
    "https://myresearchguide.notion.site/MYResearchGuide-2ef8941036278000abe7de2f682a4414",
  applicationFormUrl: "https://forms.gle/fkaLs78uJuGnu7Kw7",
  mentorApplicationUrl: "https://forms.gle/P4fewDUJhznD5bq2A",
  contactEmail: "myresearchguide.org@gmail.com",
  darkLogoUrl: "/mrg-wordmark.png",
  lightLogoUrl: "/mrg-logo-inverted.png",
  organiserLogoUrl: "/mrg-wordmark.png",
  // Full MYSSP logo: white for dark mode, black for light mode.
  mysspLogoUrl: "/myssp-full.png",
  mysspLogoLightUrl: "/myssp-full-black.png",
  infopackUrl:
    "https://docs.google.com/document/d/1C1uiwF5dlF23-1afMXPaueQCmacDuIg-aePrMAQUzMY/edit?usp=sharing",
  codeOfConductUrl:
    "https://docs.google.com/document/d/1gKMMqH_pu_H3xZAAuOzVJ-VIZde9qhlnc1OBasOP1ho/edit?usp=sharing",
} as const

/**
 * Registrations close at midnight at the end of 10 September 2026 (MYT, UTC+8),
 * i.e. 2026-09-11T00:00:00+08:00. Kept as an explicit offset so the cutoff is
 * stable regardless of the visitor's timezone.
 */
export const registrationCutoff = "2026-09-11T00:00:00+08:00"

export function isRegistrationOpen(now = new Date()): boolean {
  return now.getTime() < new Date(registrationCutoff).getTime()
}

export const contactMailto = `mailto:${siteConfig.contactEmail}?subject=MYSSP%20Question`

export const audienceLinks = [
  { label: "For Students & Teachers", href: "#/students" },
  { label: "For Mentors", href: "#/mentors" },
] as const

export const projectItems = [
  { label: "Project Library", href: "#/projects/2026", route: "projects" },
  { label: "Project Archive", href: "#/project-archive", route: "projectboard" },
] as const

export const resourcesLink = { label: "Resources", href: "#/resources" } as const

export const navItems = [
  { label: "Projects", href: projectItems[0].href },
  projectItems[1],
  resourcesLink,
] as const

export const demoDayItems = [
  { label: "Judges", href: "#/judges", route: "judges" },
  { label: "Awards", href: "#/awards", route: "awards" },
] as const
