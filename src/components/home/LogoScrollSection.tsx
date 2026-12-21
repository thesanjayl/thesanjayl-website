
import TechLogoScroll from "@/components/ui/TextLogoScroll";

const TECHNOLOGY_LOGOS = [
  { name: "React", src: "https://cdn.simpleicons.org/react" },
  { name: "Next.js", src: "https://cdn.simpleicons.org/nextdotjs" },
  { name: "TypeScript", src: "https://cdn.simpleicons.org/typescript" },
  { name: "JavaScript", src: "https://cdn.simpleicons.org/javascript" },
  { name: "Tailwind CSS", src: "https://cdn.simpleicons.org/tailwindcss" },
  { name: "Node.js", src: "https://cdn.simpleicons.org/nodedotjs" },
  { name: "Express", src: "https://cdn.simpleicons.org/express" },
  { name: "Python", src: "https://cdn.simpleicons.org/python" },
  { name: "Git", src: "https://cdn.simpleicons.org/git" },
  { name: "GitHub", src: "https://cdn.simpleicons.org/github" },
  { name: "Figma", src: "https://cdn.simpleicons.org/figma" },
  { name: "WordPress", src: "https://cdn.simpleicons.org/wordpress" },
  { name: "PostgreSQL", src: "https://cdn.simpleicons.org/postgresql" },
  { name: "MongoDB", src: "https://cdn.simpleicons.org/mongodb" },
  { name: "Docker", src: "https://cdn.simpleicons.org/docker" },
];

const MARKETING_LOGOS = [
  { name: "Google Ads", src: "https://cdn.simpleicons.org/googleads" },
  { name: "Google Analytics", src: "https://cdn.simpleicons.org/googleanalytics" },
  { name: "Google Search Console", src: "https://cdn.simpleicons.org/googlesearchconsole" },
  { name: "Meta", src: "https://cdn.simpleicons.org/meta" },
  { name: "Instagram", src: "https://cdn.simpleicons.org/instagram" },
  { name: "LinkedIn", src: "https://cdn.simpleicons.org/linkedin" },
  { name: "WordPress", src: "https://cdn.simpleicons.org/wordpress" },
  { name: "Canva", src: "https://cdn.simpleicons.org/canva" },
  { name: "Mailchimp", src: "https://cdn.simpleicons.org/mailchimp" },
  { name: "Semrush", src: "https://cdn.simpleicons.org/semrush" },
];

const TECHNOLOGY_SKILLS = [
  {
    category: "Frontend Development",
    skills: ["React", "Next.js", "JavaScript", "TypeScript", "HTML", "CSS"],
  },
  {
    category: "Backend & Database",
    skills: ["Node.js", "Express", "Python", "MongoDB", "PostgreSQL"],
  },
  {
    category: "Design & Development Tools",
    skills: ["Tailwind CSS", "Figma", "Git", "GitHub", "WordPress", "Docker"],
  },
];

const MARKETING_SKILLS = [
  {
    category: "Search & SEO",
    skills: ["SEO", "Technical SEO", "Keyword Research", "On-Page SEO"],
  },
  {
    category: "Paid Advertising",
    skills: ["Google Ads", "Meta Ads", "Campaign Management", "Ad Optimization"],
  },
  {
    category: "Analytics & Growth",
    skills: ["Google Analytics 4", "Google Tag Manager", "Lead Generation", "CRO"],
  },
  {
    category: "Content & Social Media",
    skills: ["Content Strategy", "Social Media Marketing", "Email Marketing"],
  },
];

export default function LogoScrollSection() {
  return (
    <TechLogoScroll
      content={{
        eyebrow: "MORE THAN ONE DISCIPLINE",
        heading: "I Build. I Market. I Understand Both.",
        description:
          "Bringing technology, creativity, and marketing together to turn ideas into meaningful digital experiences and business opportunities.",
        footer: "TWO DISCIPLINES. ONE CREATIVE MINDSET.",
      }}
      panels={[
        {
          id: "technology",
          number: "01",
          title: "Technology",
          subtitle: "The Builder",
          description:
            "From designing interfaces to developing digital products, I enjoy turning ideas into functional experiences.",
          tagline: "DESIGN · DEVELOP · BUILD",
          logos: TECHNOLOGY_LOGOS,
          skillGroups: TECHNOLOGY_SKILLS,
        },
        {
          id: "marketing",
          number: "02",
          title: "Marketing",
          subtitle: "The Strategist",
          description:
            "Understanding audiences, building visibility, and creating strategies that help businesses grow.",
          tagline: "STRATEGIZE · GROW · SCALE",
          logos: MARKETING_LOGOS,
          skillGroups: MARKETING_SKILLS,
        },
      ]}
    />
  );
}
