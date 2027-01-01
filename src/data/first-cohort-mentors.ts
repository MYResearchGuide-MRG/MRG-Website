import { projects } from "./competition-data"

// Featured four first, followed by the remaining university, industry and independent mentors.
const nus = { name: "National University of Singapore", url: "https://www.nus.edu.sg/", badge: "nus" }
export const firstCohortMentors = [
  {
    id: "cosmic-ray-muon-imaging",
    institution: { name: "Shanghai Jiao Tong University", url: "https://en.sjtu.edu.cn/", badge: "sjtu" },
    linkedin: "https://www.linkedin.com/in/kim-siang-khaw/",
  },
  {
    id: "active-suspension-nonlinearities",
    institution: { name: "University of Warwick", url: "https://warwick.ac.uk/", badge: "warwick" },
    linkedin: "https://www.linkedin.com/in/mathias-foo-0644b18b/",
  },
  {
    id: "space-of-trees",
    institution: { name: "University of Cambridge", url: "https://www.cam.ac.uk/", badge: "cambridge" },
  },
  {
    id: "llm-personality-emotion",
    institution: nus,
    linkedin: "https://www.linkedin.com/in/jingjietan/",
    x: "https://x.com/jingjie00",
    scholar: "https://scholar.google.com/citations?user=BJ4i9nkAAAAJ",
  },
  {
    id: "financial-document-tampering",
    institution: nus,
    linkedin: "https://www.linkedin.com/in/jiayu-lim/",
    scholar: "https://scholar.google.com/citations?user=IdRGEucAAAAJ",
  },
  {
    id: "self-evolving-agents-physics",
    institution: { name: "HKUST (Guangzhou)", url: "https://www.hkust-gz.edu.cn/", badge: "hkust-gz" },
  },
  {
    id: "tp53-sequences-transcripts",
    institution: { name: "Universiti Malaya", url: "https://www.um.edu.my/", badge: "um" },
  },
  {
    id: "cancer-immunotherapy",
    institution: { name: "Case Western Reserve University", url: "https://case.edu/", badge: "case" },
  },
  {
    id: "microalgae-harvesting",
    name: "Dr. Toh Pey Yi",
    institution: { name: "Universiti Tunku Abdul Rahman", url: "https://www.utar.edu.my/", badge: "utar" },
    scholar: "https://scholar.google.com/citations?user=72qKp2QAAAAJ",
  },
  {
    id: "llm-inference-nondeterminism",
    institution: { name: "Wrynx", url: "https://www.wrynx.com/", badge: null },
    previous: "ex-Meta & Roblox",
  },
  { id: "object-detector-occlusion", affiliation: "A.I. System Research Co. Ltd." },
  { id: "youth-wellbeing-digital-resilience", affiliation: "Independent researcher" },
].flatMap(profile => {
  const project = projects.find(p => p.id === profile.id)
  return project ? [{ ...profile, project }] : []
})
