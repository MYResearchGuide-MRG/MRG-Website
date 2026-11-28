type WinningTeam = {
  code: string
  projectId: string
  project: string
  members: string[]
}

export type ProjectAward = {
  title: string
  team: WinningTeam
  citation: string
  prizes: string[]
}

export type PartnerAward = ProjectAward & {
  partner: string
  logo: string
}

export type EditionAwards = {
  date: string
  summary: string
  champion: ProjectAward
  main: ProjectAward[]
  special: PartnerAward[]
}

// Ceremony titles and name spellings follow the 2026 Demo Day awards slides.
const microalgae: WinningTeam = {
  code: "C-1",
  projectId: "microalgae-harvesting",
  project: "Harvesting of Microalgae via Flocculation and Sedimentation Method",
  members: ["Harshyetha Varsha Murali", "Stephanie Teh En Yue"],
}

export const awards2026: EditionAwards = {
  date: "28 November 2026",
  summary: "Thirteen student teams presented their research at MYSSP 2026 Demo Day, with 10 minutes to present and 10 minutes for Q&A. Judges assessed their research quality, presentation and teamwork.",
  champion: {
    title: "Grand Champion",
    team: microalgae,
    citation: "For the strongest overall performance in research, presentation and team coordination.",
    prizes: ["RM240 cash prize", "Official digital certificate"],
  },
  main: [
    {
      title: "Best Collaboration",
      team: {
        code: "B-2",
        projectId: "tp53-sequences-transcripts",
        project: "Characterising TP53 Transcript Variants and Its Corresponding p53 Protein Isoforms",
        members: ["Ee Jing Xuan", "Xin Yuan LEOW", "Jin Yu Tong"],
      },
      citation: "For sharing responsibility, supporting one another and communicating throughout the eight-week programme.",
      prizes: ["RM120 cash prize", "Official digital certificate"],
    },
    {
      title: "Best Presentation",
      team: {
        code: "M-1",
        projectId: "space-of-trees",
        project: "The Shape of the Space of Trees",
        members: ["Rayyan Hanif bin Rizal", "Travis Sow"],
      },
      citation: "For explaining complex ideas clearly and answering the judges’ questions with confidence.",
      prizes: ["RM120 cash prize", "Official digital certificate"],
    },
  ],
  special: [
    {
      title: "MathWorks Award",
      partner: "MathWorks",
      logo: "/awards/mathworks.webp",
      team: {
        code: "I-2B",
        projectId: "active-suspension-nonlinearities-b-4e8011bb",
        project: "A Comparative Study on Systematic Approach Against Ad-Hoc Approach to PID Tuning",
        members: ["Ng Wen Jun"],
      },
      citation: "For technical depth, rigour and thoughtful use of methods in science and engineering.",
      prizes: ["MathWorks merchandise, including bags, pens, decals, sunglasses and notepads", "Official digital certificates"],
    },
    {
      title: "‘Young Talent’ Research Project Excellence",
      partner: "UTAR",
      logo: "/partners/utar-color.png",
      team: {
        code: "A-2",
        projectId: "llm-personality-emotion",
        project: "Large Language Models for Personality and Emotion Understanding",
        members: ["Chon Feng Qi", "Hong Li Thon", "Tee Chun Shan"],
      },
      citation: "For intellectual curiosity and a commitment to research excellence.",
      prizes: ["UTAR certificate signed by the president", "Complimentary access to UTAR-AAET MOOC courses", "UTAR Top Achiever Scholarship and a UTAR study tour voucher"],
    },
    {
      title: "MABECS Future Changemaker",
      partner: "MABECS",
      logo: "/mabecs-logo.png",
      team: microalgae,
      citation: "For originality, purpose and a commitment to meaningful research and innovation.",
      prizes: ["One year of BEAM (Bridge to Elite Admissions by MABECS), including a personal statement review with an Oxbridge or Imperial tutor, a mock admission test, an admission test seminar and a mock interview for Oxbridge or Imperial."],
    },
  ],
}
