import { CalendarDays, ChartNoAxesColumn, UsersRound } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import { projectsRouteHash } from "@/lib/results"
import { ScholarBadge } from "./scholar-badge"

const facts = [
  {
    icon: CalendarDays,
    title: "10 weeks",
    body: "Write a research paper and present your findings on Demo Day.",
  },
  {
    icon: UsersRound,
    title: "Teams of up to 3 students",
    body: "Meet your mentor every two weeks to test ideas and discuss your results.",
  },
  {
    icon: ChartNoAxesColumn,
    title: "No research experience needed",
    body: (
      <>
        Browse the{" "}
        <a href={projectsRouteHash} className="link-dim text-foreground">
          2026 project library
        </a>{" "}
        to see which skills you’ll need.
      </>
    ),
  },
]

export function About() {
  return (
    <section
      id="about"
      className="section-y scroll-mt-24 overflow-x-clip"
      aria-labelledby="about-title"
    >
      <div className="content-container grid items-center gap-y-6 md:grid-cols-[2fr_3fr] md:gap-x-[7%] md:gap-y-9">
        <Reveal className="md:col-start-2 md:self-end">
          <h2 className="display-lg" id="about-title">
            What is the Malaysia Science Scholar’s Programme (MYSSP)?
          </h2>
          <p className="mt-4 leading-relaxed text-pretty text-muted-foreground">
            MYSSP pairs students in Malaysia with researchers from universities
            around the world to work on a STEM project. Most teams work online.
            Some projects include campus or lab visits.
          </p>
        </Reveal>
        <div className="min-w-0 md:col-start-1 md:row-span-2 md:row-start-1">
          <ScholarBadge />
        </div>
        <Reveal className="md:col-start-2 md:self-start">
          <ul className="grid gap-7">
            {facts.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex gap-4 sm:gap-5">
                <Icon
                  size={23}
                  strokeWidth={1.5}
                  className="mt-0.5 shrink-0"
                  aria-hidden
                />
                <div>
                  <h3 className="text-lg leading-snug tracking-tight sm:text-xl">
                    {title}
                  </h3>
                  <p className="mt-1 leading-relaxed text-pretty text-muted-foreground">
                    {body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <a className="link-dim mt-6 inline-flex items-center gap-2" href="#eligibility">
            Check your eligibility <span aria-hidden>↓</span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
