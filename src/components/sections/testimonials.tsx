import { TestimonialsSection } from "@/components/ui/testimonials-3"

// Keep the public thumbnails separate from the JS bundle so browsers can cache them.
const portraits = import.meta.glob<string>("../../assets/testimonials/*.webp", {
  eager: true, query: "?url&no-inline", import: "default",
})

// Selected 2026 Cohort 01 feedback, lightly edited for length and clarity.
// Response numbers below refer to the original form. Keep the private export
// and all contact details out of Git.
const testimonials = [
  // Response 12, final comment.
  {
    name: "Junyi Chai",
    portrait: "junyi",
    initials: "JC",
    team: "P-1",
    quote: (
      <>Before MYSSP, I never thought I could complete a full research project at my age, especially within eight weeks. This experience gave me <strong>the confidence to explore my own research ideas</strong>.</>
    ),
  },
  // Response 5, most meaningful aspect.
  {
    name: "Abby Tan",
    portrait: "abby",
    initials: "AT",
    team: "A-4",
    quote: (
      <>MYSSP gave me <strong>a clearer sense of direction</strong> in my fields of interest. I picked up skills in experimental workflows, literature reviews, teamwork and LaTeX that I'll definitely carry forward.</>
    ),
  },
  // Response 10, most meaningful aspect.
  {
    name: "Stephanie Teh En Yue",
    portrait: "stephanie",
    initials: "ST",
    team: "C-1",
    quote: (
      <>Our mentor, Dr. Toh, guided us step by step through our research. We truly could not have achieved what we did without <strong>her patience and guidance</strong>.</>
    ),
  },
  // Response 11, most meaningful aspect.
  {
    name: "Hong Li Thon",
    portrait: "li-thon",
    initials: "HL",
    team: "A-2",
    quote: (
      <>I was surprised by how much we achieved in just eight weeks. I started with little knowledge of state-of-the-art LLMs, but by the end I had <strong>written a scientific paper on my findings</strong> and presented it.</>
    ),
  },
  // Response 4, most meaningful aspect.
  {
    name: "Rayyan Hanif bin Rizal",
    portrait: "rayyan",
    initials: "RH",
    team: "M-1",
    quote: (
      <>My mentor was very helpful and proactive. We managed to <strong>go beyond the expected outcome</strong>, which was a very satisfying experience. Getting to know other people's expertise and experiences was humbling.</>
    ),
  },
  // Response 21, most meaningful aspect and final comment.
  {
    name: "Muhammad Nazhan bin Zailani",
    portrait: "nazhan",
    initials: "MN",
    team: "A-4",
    quote: (
      <>Working with <strong>a supportive mentor and teammates</strong> made it much easier to learn something unfamiliar. I came in unsure about my project and left glad that I joined.</>
    ),
  },
  // Response 7, organisation comment and most meaningful aspect.
  {
    name: "You Suyi",
    portrait: "suyi",
    initials: "YS",
    team: "I-1",
    quote: (
      <>MYSSP helped kickstart my research journey, which feels much less intimidating and more enjoyable now. Our team discussions were thought-provoking and gave me <strong>more freedom to approach the research</strong>.</>
    ),
  },
  // Response 19, final comment, unchanged excerpt.
  {
    name: "Hasif Hammani bin Mohd Alizam",
    portrait: "hasif",
    initials: "HH",
    team: "A-5",
    quote: (
      <>MYSSP gave me a chance to <strong>do real research before university</strong>, and I am grateful for it.</>
    ),
  },
  // Response 23, final comment.
  {
    name: "Zahra Adam",
    portrait: "zahra",
    initials: "ZA",
    team: "I-2A",
    quote: (
      <>Everything was so well organised, and the committee was always ready to help. They provided the right resources and <strong>made the process truly beginner-friendly</strong>. I would recommend joining to everyone!</>
    ),
  },
].map(({ portrait, ...testimonial }) => ({
  ...testimonial,
  company: "MYSSP Cohort 01",
  image: portraits[`../../assets/testimonials/${portrait}.webp`],
}))

export function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="section-y scroll-mt-28"
    >
      <div className="content-container">
        <h2 id="testimonials-heading" className="display-lg">Hear from our scholars</h2>
        <p className="mt-3 text-pretty leading-[1.65] text-muted-foreground">
          What our scholars took away from MYSSP.
        </p>
        <TestimonialsSection testimonials={testimonials} />
      </div>
    </section>
  )
}
