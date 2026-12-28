// All the text that changes over time lives here.

export const links = {
  email: "riyajstar07@gmail.com",
  github: "https://github.com/riyajstar07",
  linkedin: "https://www.linkedin.com/in/riyajstar07",
  instagram: "https://www.instagram.com/riyajstar_7x",
  youtube: "https://www.youtube.com/@riyajstar_7x",
  photography: "https://photography-resume.vercel.app",
  resume: "/resume/Riya_Resume.pdf",
};

export const projectLinks = {
  wasteroute: { live: "https://waste-route.vercel.app", code: "https://github.com/riyajstar07/WasteRoute" },
  aura: {
    live: "https://aura-finance-ai-in.azurewebsites.net",
    demo: "https://www.youtube.com/watch?v=3q4uTliRNr8",
    code: "https://github.com/Aryanjstar/AURA---THE-FINANCE-AI",
  },
  trustlance: { live: "https://trustlance-nine.vercel.app", code: "https://github.com/riyajstar07/TrustLance" },
};

export const stops = [
  { id: "start", name: "Start" },
  { id: "projects", name: "Projects" },
  { id: "experience", name: "Experience" },
  { id: "awards", name: "Awards" },
  { id: "skills", name: "Skills" },
  { id: "resume", name: "Resume" },
  { id: "contact", name: "Contact" },
];

export const jobs = [
  {
    org: "BarterNow",
    role: "Frontend Developer Intern, remote",
    dates: "Sep 2026 – Nov 2026",
    points: [
      "Worked with the product team on the Next.js frontend of an AI-powered marketplace that matches brands with event sponsorships.",
      "Made pages responsive across mobile, tablet and desktop, and built forms with input validation and clear error messages.",
      "Connected frontend flows to the backend REST APIs, with loading and error states.",
    ],
  },
  {
    org: "TakeUForward",
    role: "Campus Ambassador, ABES Engineering College",
    dates: "Jul 2025 – Nov 2025",
    points: [
      "Led 5+ workshops on data structures, web development and competitive programming for 100+ students.",
      "Contest participation rose by 40% against the previous period on TUF's dashboard.",
    ],
  },
];

export const campus = [
  {
    org: "HackHaven 2.0",
    role: "Core organizer",
    dates: "May 2025",
    note: "Coordinated a 40+ member team for a 24-hour hackathon with 200+ participants, and built its website.",
  },
  {
    org: "GDG ABESEC",
    role: "Co-organizer",
    dates: "Sep 2025 – Aug 2026",
    note: "Planned Google Developer Group events and worked with speakers and mentors.",
  },
  {
    org: "Trishul ABES",
    role: "Social media head",
    dates: "Aug 2025 – Jul 2026",
    note: "Ran the club's content and online presence.",
  },
  {
    org: "DS/AI Club",
    role: "Treasurer",
    dates: "Oct 2025 – Jul 2026",
    note: "Managed the budget for workshops and coding sessions.",
  },
];

export const awards = [
  { result: "1st", of: "of 50+ teams", name: "Pragyaan Hackathon", note: "ABESEC CSE-DS department, in a six-member cross-year team." },
  { result: "Finalist", of: "in Bengaluru", name: "Google Cloud Agentic AI Day 2025", note: "Final round at BIEC with AURA." },
  { result: "Top 10", of: "of 200+ teams", name: "SGU Hackathon 2.0", note: "A 24-hour hackathon, where we built TrustLance." },
  { result: "38th", of: "of 2,989+ developers", name: "NamasteDev × OpenAI", note: "A four-day hackathon." },
];

export const skills = [
  { line: "Frontend", tone: "pink", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"] },
  { line: "Backend", tone: "blue", items: ["Java", "Spring Boot", "Spring Security (JWT)", "Spring Data JPA", "Node.js", "Express", "FastAPI", "MySQL", "MongoDB", "SQLite"] },
  { line: "AI", tone: "yellow", items: ["Claude API", "Azure OpenAI", "LangChain", "LangSmith", "RAG", "MCP", "Groq"] },
  { line: "Everywhere", tone: "ink", items: ["Python", "C++", "C", "SQL", "Git", "GitHub", "Docker", "Maven", "Postman", "Vercel", "Render", "Azure App Service"] },
];

export const certificates = [
  { name: "GitHub Foundations", link: "https://www.credly.com/badges/97401fe7-506a-4acf-9bad-2e622fb76230/public_url" },
  { name: "Nasscom FutureSkills Prime EDA (Gold)" },
  { name: "Introduction to Cloud Computing, ABES EC with AWS" },
];
