// Copy for the homepage sections that are data-shaped (career tabs and FAQ), ported verbatim from the v16 build.

export type CareerGroup = {
  title: string;
  intro: string;
  roles: readonly string[];
};

export const careerGroups: readonly CareerGroup[] = [
  {
    title: "Technology & AI (Build the Future)",
    intro: "Work on cutting-edge systems shaping tomorrow:",
    roles: [
      "AI/AGI Intern",
      "Machine Learning Engineering Intern",
      "Computer Vision Engineering Intern",
      "Prompt Engineer Intern",
      "Software Development Intern",
      "Front-end Developer Intern"
    ]
  },
  {
    title: "Robotics & Engineering (Hands-On Innovation)",
    intro: "Design, build, and integrate real-world systems:",
    roles: [
      "Robotics Engineering Intern",
      "Mechatronics Engineering Intern",
      "Embedded Systems Intern",
      "Sensor Integration Intern",
      "Control Systems Engineering Intern",
      "Human-Robot Interaction Intern"
    ]
  },
  {
    title: "Science, Research & Advanced Fields",
    intro: "Explore deep tech and scientific innovation:",
    roles: [
      "Biomedical Engineering Intern",
      "Neuroscience Intern",
      "Quantum Engineer Intern",
      "Space Science Intern",
      "Research Associate Intern (Open-Source Projects)",
      "Animal Science and Veterinary Research Intern"
    ]
  },
  {
    title: "Business, Marketing & Growth",
    intro: "Work directly on company growth and strategy:",
    roles: [
      "Business Development and Sales Intern (AI and Robotics)",
      "Marketing Intern",
      "Digital Marketing Intern",
      "SEO Specialist Intern",
      "Social Media Intern",
      "GTM Engineer Intern",
      "GTM Influencer Intern"
    ]
  },
  {
    title: "Operations, Product & Management",
    intro: "Help build and run real companies:",
    roles: [
      "Operations Intern",
      "Project Management Intern",
      "Product Development Intern (AI & Robotics)",
      "Quality Assurance Intern",
      "Finance Intern"
    ]
  },
  {
    title: "Creative, Media & Communication",
    intro: "Create content that reaches the world:",
    roles: [
      "Content Marketing Intern",
      "Journalism & PR Intern",
      "Podcast Production Intern",
      "Technical Writing Intern",
      "UI/UX Design Intern"
    ]
  },
  {
    title: "Emerging & Interdisciplinary Fields",
    intro: "Where tech meets new industries:",
    roles: [
      "EdTech and Innovation Intern",
      "Ethical and Legal Research Intern",
      "Hospitality and Tourism Intern",
      "Sport Science Intern"
    ]
  }
];

export type FaqItem = {
  question: string;
  /** Answer paragraphs, in order. */
  paragraphs: readonly string[];
  /** Optional bullet list shown after the paragraphs. */
  list?: readonly string[];
};

export const faqItems: readonly FaqItem[] = [
  {
    question: "What makes Innovation Bootcamp University different?",
    paragraphs: [
      "We replace traditional classes with internship-based execution. You join a professional environment and start contributing to real internal projects from day one, rather than just studying theory."
    ]
  },
  {
    question: "Do I need prior experience or coding skills?",
    paragraphs: [
      "No prior experience is required. We look for ambition and a \"learn by doing\" mindset. We offer pathways in engineering, design, marketing, business, and more, where coding is only required if it's essential to the role."
    ]
  },
  {
    question: "How does progression through the tiers work?",
    paragraphs: [
      "Advancement is based on milestones and performance, and it is not automatic. Once you log the 500 hours of Tier 1 (450 project hours plus 50 masterclass hours) and your project output passes review against our quality benchmarks, you become eligible for Tier 2, the paid contributor tier, where qualified contributors can receive a stipend."
    ]
  },
  {
    question: "How long are the programs?",
    paragraphs: ["The duration depends on your pace:"],
    list: [
      "Tier 1: 500 hours in total, made up of 450 project hours and 50 masterclass hours.",
      "Tier 2: typically 3\u20134 months. Tier 3: typically 4\u20136 months. Both are estimates, not guarantees, and are subject to change based on project needs."
    ]
  },
  {
    question: "What does Tier 1 cost?",
    paragraphs: [
      "Tier 1 is $500 up front plus $50 per month, as listed on BCU's How It Works page. That page lists no fee for Tiers 2 and 3. Scholarship and payment plan options are still being confirmed."
    ]
  },
  {
    question: "What kind of support will I receive?",
    paragraphs: [
      "You work in a collaborative environment with continuous feedback. You'll have access to seasoned professionals for technical reviews and peer team leads who support you through daily project challenges."
    ]
  },
  {
    question: "Is the program fully remote?",
    paragraphs: [
      "Yes. We are a remote-first community. You can collaborate with our global teams from anywhere in the world as long as you have a stable internet connection. We also have on-site locations in Austin/Texas and Lemnos/Greece."
    ]
  },
  {
    question: "How are the earnings/stipends calculated?",
    paragraphs: [
      "Stipends in Tiers 2 and 3 are performance-based and follow a region-adjusted model, so they are not guaranteed and the amounts are not published. Where a stipend applies, it is set according to the local economy of your country. The Community Playbook explains how your country of residence affects it and what documentation is needed to set up payments."
    ]
  },
  {
    question: "What happens after I complete Tier 3?",
    paragraphs: [
      "You leave with a verified record of your hours and contributions, a portfolio of live project work and access to the alumni network. From there you can continue within the network, freelance, or apply for roles elsewhere. BCU does not guarantee employment or a particular outcome."
    ]
  },
  {
    question: "Is financial support available?",
    paragraphs: [
      "Scholarship and payment plan options are still being confirmed. We are currently clarifying them, and none is promised until they are published."
    ]
  },
  {
    question: "What does the application process look like?",
    paragraphs: ["The process is simple and focused on fit:"],
    list: ["Online application", "Short interview to understand your goals", "Technical assessment (for advanced tracks)"]
  }
];

/** Plain-text answer for the FAQPage structured data. */
export function faqAnswerText(item: FaqItem): string {
  return [...item.paragraphs, ...(item.list ?? [])].join(" ");
}
