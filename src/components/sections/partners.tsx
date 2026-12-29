import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal"
import { partners } from "@/data/competition-data"
import { siteConfig } from "@/lib/site"

export function Partners() {
  return (
    <section id="partners" aria-label="Programme partners" className="section-y">
      <Reveal className="content-container mb-6 text-center sm:mb-8">
        <p className="text-sm font-normal text-balance text-muted-foreground sm:text-base">
          A{" "}
          <a
            href={siteConfig.mainSiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-wipe text-foreground"
          >
            MYResearchGuide
          </a>{" "}
          flagship programme, backed with
        </p>
      </Reveal>
      <RevealGroup className="content-container flex items-center justify-around gap-5 sm:gap-10">
        {partners.map((partner) => (
          <RevealItem key={partner.name} className="min-w-0" style={{ width: partner.width }}>
            <a
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              title={partner.description}
              className="flex h-12 items-center opacity-90 transition-opacity hover:opacity-100 focus-visible:opacity-100"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                loading="lazy"
                className="w-full invert dark:invert-0"
              />
            </a>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  )
}
