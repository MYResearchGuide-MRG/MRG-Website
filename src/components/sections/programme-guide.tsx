import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import { projectboardRouteHash, projectsRouteHash } from "@/lib/results"
import { contactMailto, siteConfig } from "@/lib/site"
import action from "@/components/ui/action-motion.module.css"
import { ResearchHelix } from "./backdrops/research-helix"

const guides = {
  students: {
    title: "For students & teachers",
    intro:
      "Spend 10 weeks working with a researcher on a STEM question. Your team will write a paper and present its findings on Demo Day.",
    action: "Get application updates",
    url: siteConfig.mailingListUrl,
    sections: [
      {
        title: "For students",
        body: "Start with a question you’d like to answer. Read the project brief and check what you’ll need to know, how much time to set aside and whether you’ll need to visit a lab.",
        links: [
          { label: "Browse 2026 projects", href: projectsRouteHash },
          { label: "2026 application guide", href: "#eligibility" },
        ],
      },
      {
        title: "For teachers",
        body: "Pick a paper from the archive to read with your class. Ask students what they’d try next, then help them find a project that fits their interests and school schedule.",
        links: [
          { label: "Read student papers", href: projectboardRouteHash },
          { label: "Contact MYSSP", href: contactMailto },
        ],
      },
    ],
  },
  mentors: {
    title: "For mentors",
    intro:
      "Propose a STEM research question and guide a small team of students in Malaysia through their first research project.",
    action: "Apply as a mentor",
    url: siteConfig.mentorApplicationUrl,
    sections: [
      {
        title: "Who can mentor?",
        body: "MYSSP welcomes PhD holders, postdoctoral researchers, academics and established researchers. Tell us about your field, your research experience and when you can meet with students.",
        links: [{ label: "Contact MYSSP", href: contactMailto }],
      },
      {
        title: "What makes a good project?",
        body: "Choose a question students can investigate with the time and tools available to them. Describe how they’ll get started, what support you’ll provide and what they could present on Demo Day.",
        links: [{ label: "See past projects", href: projectboardRouteHash }],
      },
    ],
  },
}

export function ProgrammeGuide({
  audience,
}: {
  audience: keyof typeof guides
}) {
  const guide = guides[audience]
  return (
    <section
      className="content-container pt-28 pb-20 sm:pt-36"
      aria-labelledby="guide-title"
    >
      <Reveal className="relative isolate grid items-center overflow-hidden rounded-xl border border-border bg-card lg:grid-cols-2">
        <div className="px-6 pt-8 sm:px-12 sm:pt-12 lg:py-16 lg:pr-4">
          <h1
            id="guide-title"
            className="text-[clamp(30px,3.5vw,48px)] leading-tight tracking-[-0.035em] text-balance"
          >
            {guide.title}
          </h1>
          <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">
            {guide.intro}
          </p>
          <a
            href={guide.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn-light mt-7 ${action.light}`}
          >
            {guide.action}
            <ArrowUpRight size={16} aria-hidden />
          </a>
        </div>
        <div
          aria-hidden
          className="pointer-events-none relative h-40 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_18%,black_85%,transparent)] sm:h-52 lg:h-72"
        >
          <div className="absolute inset-0">
            <ResearchHelix />
          </div>
        </div>
      </Reveal>
      <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-16">
        {guide.sections.map(({ title, body, links }) => (
          <Reveal
            key={title}
            as="section"
            className="flex flex-col items-start"
            delay={0.1}
          >
            <h2 className="text-2xl tracking-tight sm:text-[28px]">{title}</h2>
            <p className="mt-3 mb-5 max-w-[56ch] text-[15px] leading-7 text-muted-foreground">
              {body}
            </p>
            <div className="mt-auto flex flex-wrap gap-x-6">
              {links.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  className="group inline-flex min-h-11 items-center gap-2 text-sm"
                >
                  <span className="link-wipe group-hover:bg-size-[100%_1px] group-focus-visible:bg-size-[100%_1px]">
                    {label}
                  </span>
                  <ArrowUpRight size={15} aria-hidden />
                </a>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
