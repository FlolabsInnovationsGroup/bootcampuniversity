// Project data for the homepage carousel, filter chips, counts and ecosystem list.
// Ported from the v16 static build (tools/projects.json), the single source of truth for the 17 projects.

export const projectCategories = [
  { key: "ai", label: "AI & Software" },
  { key: "robotics", label: "Robotics" },
  { key: "space", label: "Space" },
  { key: "research", label: "Research & Institutes" },
  { key: "design", label: "Design & Creative" },
  { key: "hubs", label: "Group & Global Hubs" },
] as const;

export type ProjectCategoryKey = (typeof projectCategories)[number]["key"];

export type Project = {
  slug: string;
  name: string;
  category: ProjectCategoryKey;
  /** Small uppercase line above the card title. */
  kicker: string;
  desc: string;
  /** Longer description used in the ecosystem list, when it differs from the card. */
  ecoDesc?: string;
  tags: readonly string[];
  href: string;
  host: string;
  video: string;
  poster: string;
  /** Card variant classes (mcard--photo, mcard--inset, mcard--product). */
  variant: string;
  /** CSS custom properties for framing, colour and per-card scrim. */
  vars: Readonly<Record<`--${string}`, string>>;
  artAlt: string;
};

export const projects: readonly Project[] = [
  {
    slug: "moodchanger",
    name: "MoodChanger",
    category: "ai",
    kicker: "AI Wellbeing Platform",
    desc: "AI platform for emotional well-being that analyzes user input and provides personalized advice to improve mood and reduce stress.",
    tags: ["MoodChanger", "Design", "Internet of Things", "Neuroscience"],
    href: "https://www.moodchanger.ai/",
    host: "moodchanger.ai",
    video: "/media/case-studies/moodchanger.mp4",
    poster: "/media/case-studies/posters/moodchanger.webp",
    variant: "mcard--photo mcard--inset",
    vars: {"--c": "#F5C518", "--img": "var(--img-cs_moodchanger)", "--media-position-x": "50%", "--media-position-y": "0%", "--media-position-x-m": "45%", "--media-position-y-m": "0%", "--inset": "22%", "--fade": "8%", "--scrim-tm": ".474"},
    artAlt: "A woman wearing a black MoodChanger EEG headband, smiling and looking down at a device in her hands"
  },
  {
    slug: "caipo",
    name: "CAIPO",
    category: "ai",
    kicker: "Wearable AI",
    desc: "Wearable AI assistant that records and analyzes audio and video to generate summaries, insights, and boost productivity.",
    tags: ["Front-end", "Back-end", "Design", "Internet of Things", "Multi-modal perception"],
    href: "https://www.caipo.ai/",
    host: "caipo.ai",
    video: "/media/case-studies/caipo.mp4",
    poster: "/media/case-studies/posters/caipo.webp",
    variant: "mcard--photo",
    vars: {"--c": "#8B5CF6", "--img": "var(--img-cs_caipo)", "--media-position-x": "45%", "--media-position-y": "50%", "--media-position-x-m": "45%", "--media-position-y-m": "50%"},
    artAlt: "A black capsule-shaped CAIPO pendant on a chain, worn on a black t-shirt; a hand lifts it"
  },
  {
    slug: "flostudios",
    name: "FloStudios",
    category: "design",
    kicker: "Creative Hub",
    desc: "Creative agency focused on UX/UI, multimedia, and AI-driven projects, including films and experimental digital productions.",
    tags: ["Design", "Podcast Production"],
    href: "https://www.flostudios.ai/",
    host: "flostudios.ai",
    video: "/media/flostudios.mp4",
    poster: "/media/img/fs_card.webp",
    variant: "mcard--photo",
    vars: {"--c": "#D6246E", "--img": "var(--img-fs_card)", "--media-filter": "brightness(1.3) contrast(1.06) saturate(1.05)", "--scrim-b": ".86"},
    artAlt: "A space station drifting past a black hole accretion disc, from the FloStudios website"
  },
  {
    slug: "humanoid-robots",
    name: "Humanoid Robots",
    category: "robotics",
    kicker: "Robotics Initiative",
    desc: "Initiative to develop and distribute customizable robots through a marketplace connecting manufacturers and users.",
    tags: ["Robotics"],
    href: "https://www.robocollective.ai/",
    host: "robocollective.ai",
    video: "/media/case-studies/humanoid-robots.mp4",
    poster: "/media/case-studies/posters/humanoid-robots.webp",
    variant: "mcard--photo",
    vars: {"--c": "#17C6E0", "--img": "var(--img-cs_humanoid-robots)", "--media-position-x": "50%", "--media-position-y": "0%", "--media-position-x-m": "50%", "--media-position-y-m": "0%"},
    artAlt: "A silver and black humanoid robot with a glowing blue visor, standing and shifting its weight against a dark background"
  },
  {
    slug: "hephaestus-international",
    name: "Hephaestus International",
    category: "research",
    kicker: "Experiential Institute",
    desc: "Experiential learning institute focused on innovation, education, and advanced technology development.",
    tags: ["Research & Institutes"],
    href: "https://hephaestus.international/",
    host: "hephaestus.international",
    video: "/media/case-studies/hephaestus-international.mp4",
    poster: "/media/case-studies/posters/hephaestus-international.webp",
    variant: "mcard--photo",
    vars: {"--c": "#2F6FD8", "--img": "var(--img-cs_hephaestus-international)", "--media-position-x": "30%", "--media-position-y": "100%", "--media-position-x-m": "8%", "--media-position-y-m": "100%", "--scrim-b": ".85"},
    artAlt: "A classical stone colonnade with a flame growing in a brazier"
  },
  {
    slug: "tarrl",
    name: "TARRL",
    category: "robotics",
    kicker: "Robotics Research Lab",
    desc: "Research lab portal dedicated to advanced robotics development and experimentation.",
    tags: ["Front-end", "Design"],
    href: "https://www.tarrl.org/",
    host: "tarrl.org",
    video: "/media/case-studies/tarrl.mp4",
    poster: "/media/case-studies/posters/tarrl.webp",
    variant: "mcard--photo mcard--inset",
    vars: {"--c": "#D12B3A", "--img": "var(--img-cs_tarrl)", "--media-position-x": "50%", "--media-position-y": "0%", "--media-position-x-m": "50%", "--media-position-y-m": "0%", "--inset": "27%"},
    artAlt: "Two humanoid robots, one in black and one in white, moving side by side against a dark background"
  },
  {
    slug: "flolabs-innovations-group",
    name: "FloLabs Innovations Group",
    category: "hubs",
    kicker: "Corporate Platform",
    desc: "Platform showcasing AI projects, partnerships, and innovation initiatives across the organization.",
    tags: ["Group & Global Hubs"],
    href: "https://www.flolabsinnovations.com/",
    host: "flolabsinnovations.com",
    video: "/media/case-studies/flolabs-innovations-group.mp4",
    poster: "/media/case-studies/posters/flolabs-innovations-group.webp",
    variant: "mcard--photo",
    vars: {"--c": "#8FA3B5", "--img": "var(--img-cs_flolabs-innovations-group)", "--media-position-x": "40%", "--media-position-y": "0%", "--media-position-x-m": "15%", "--media-position-y-m": "0%", "--scrim-t1": ".62", "--scrim-tm": ".34", "--scrim-b": ".88"},
    artAlt: "Profile of an AI robot head in blue and orange data light coming into focus"
  },
  {
    slug: "flolabs-international",
    name: "FloLabs International",
    category: "hubs",
    kicker: "Global Hub",
    desc: "Global hub highlighting FloLabs' mission, projects, and collaboration opportunities.",
    tags: ["Design"],
    href: "https://www.flolabs.international/",
    host: "flolabs.international",
    video: "/media/case-studies/flolabs-international.mp4",
    poster: "/media/case-studies/posters/flolabs-international.webp",
    variant: "mcard--photo",
    vars: {"--c": "#3B6FE0", "--img": "var(--img-cs_flolabs-international)", "--media-position-x": "55%", "--media-position-y": "0%", "--media-position-x-m": "62%", "--media-position-y-m": "0%", "--scrim-t1": ".66", "--scrim-b": ".94"},
    artAlt: "A white humanoid service robot looking at the camera and turning its head"
  },
  {
    slug: "moodchanger-for-pets",
    name: "MoodChanger for Pets",
    category: "ai",
    kicker: "Pet Wellness Platform",
    desc: "Extension of MoodChanger using AI and wearable data to monitor and improve pets' health and behavior.",
    tags: ["MoodChanger", "Pet Science"],
    href: "https://www.moodchanger.ai/pets",
    host: "moodchanger.ai/pets",
    video: "/media/case-studies/moodchanger-for-pets.mp4",
    poster: "/media/case-studies/posters/moodchanger-for-pets.webp",
    variant: "mcard--product",
    vars: {"--c": "#B8742A", "--img": "var(--img-cs_moodchanger-for-pets)", "--cbg": "#dfdbd6", "--media-position-x": "50%", "--media-position-y": "40%", "--media-position-x-m": "50%", "--media-position-y-m": "55%"},
    artAlt: "A dog and a cat resting together, then sitting up and looking aside"
  },
  {
    slug: "flobrain",
    name: "FloBrain",
    category: "ai",
    kicker: "AI Initiative",
    desc: "AI-native initiative focused on knowledge workflows, intelligent assistants, and practical team productivity systems.",
    tags: ["Multi-modal perception", "Front-end", "Back-end", "Design", "Internet of Things"],
    href: "https://www.flobrain.ai/",
    host: "flobrain.ai",
    video: "/media/case-studies/flobrain.mp4",
    poster: "/media/case-studies/posters/flobrain.webp",
    variant: "mcard--photo",
    vars: {"--c": "#8F7CF5", "--img": "var(--img-cs_flobrain)", "--media-position-x": "50%", "--media-position-y": "0%", "--media-position-x-m": "50%", "--media-position-y-m": "0%"},
    artAlt: "A glowing purple brain with orbiting light trails, the FloBrain emblem"
  },
  {
    slug: "connecting-the-dots",
    name: "Connecting The Dots",
    category: "design",
    kicker: "Cross-Disciplinary Initiative",
    desc: "Cross-disciplinary initiative connecting ideas, teams, and execution into clearer and more actionable outcomes.",
    tags: ["Podcast Production"],
    href: "https://www.youtube.com/@flolabsinnovation",
    host: "youtube.com/@flolabsinnovation",
    video: "/media/case-studies/connecting-the-dots.mp4",
    poster: "/media/case-studies/posters/connecting-the-dots.webp",
    variant: "mcard--photo",
    vars: {"--c": "#F26A1B", "--img": "var(--img-cs_connecting-the-dots)", "--media-position-x": "50%", "--media-position-y": "0%", "--media-position-x-m": "50%", "--media-position-y-m": "0%"},
    artAlt: "An orange hand-shaped network of connected dots pulsing with light, the Connecting The Dots emblem"
  },
  {
    slug: "flotravel",
    name: "FloTravel",
    category: "ai",
    kicker: "AI Travel Platform",
    desc: "AI-powered travel planning platform that organizes trips, including flights, hotels, and activities in one place.",
    tags: ["AI & Software"],
    href: "https://www.flomadtravel.com/",
    host: "flomadtravel.com",
    video: "/media/case-studies/flotravel.mp4",
    poster: "/media/case-studies/posters/flotravel.webp",
    variant: "mcard--photo",
    vars: {"--c": "#17A673", "--img": "var(--img-cs_flotravel)", "--media-position-x": "50%", "--media-position-y": "0%", "--media-position-x-m": "50%", "--media-position-y-m": "0%"},
    artAlt: "An airliner flying along a glowing route over a map of the United States covered in colourful pins"
  },
  {
    slug: "legal-and-ethics-ventures-institute",
    name: "Legal & Ethics Ventures Institute",
    category: "research",
    kicker: "Legal & Ethics Institute",
    desc: "Remote-first, hands-on institute for legal, ethics, and AI venture projects.",
    ecoDesc: "A remote-first, hands-on institute for legal, ethics, and AI venture projects with real-world execution.",
    tags: ["Research & Institutes"],
    href: "https://www.legalethicsventuresinstitute.com/",
    host: "legalethicsventuresinstitute.com",
    video: "/media/case-studies/legal-ethics-ventures-institute.mp4",
    poster: "/media/case-studies/posters/legal-ethics-ventures-institute.webp",
    variant: "mcard--photo",
    vars: {"--c": "#E5322D", "--img": "var(--img-cs_legal-ethics-ventures-institute)", "--media-position-x": "40%", "--media-position-y": "0%", "--media-position-x-m": "40%", "--media-position-y-m": "0%"},
    artAlt: "A statue of Lady Justice holding a sword and scales on a building facade"
  },
  {
    slug: "space-ventures-institute",
    name: "Space Ventures Institute",
    category: "research",
    kicker: "Venture Institute",
    desc: "Remote-first experiential venture institute that connects talent to space economy projects.",
    ecoDesc: "A remote-first experiential venture institute connecting talent to real space economy projects.",
    tags: ["Research & Institutes"],
    href: "https://www.spaceventuresinstitute.com/",
    host: "spaceventuresinstitute.com",
    video: "/media/case-studies/space-ventures-institute.mp4",
    poster: "/media/case-studies/posters/space-ventures-institute.webp",
    variant: "mcard--photo",
    vars: {"--c": "#2F6BFF", "--img": "var(--img-cs_space-ventures-institute)", "--media-position-x": "50%", "--media-position-y": "50%", "--media-position-x-m": "50%", "--media-position-y-m": "50%", "--scrim-t1": ".58", "--scrim-tm": ".494"},
    artAlt: "A spacecraft with solar panels orbiting Earth above the clouds at sunrise"
  },
  {
    slug: "cosmos-intelligence",
    name: "Cosmos Intelligence",
    category: "space",
    kicker: "Research Initiative",
    desc: "Open research and product initiative using AI to study cosmic-scale structure and signals in public space data.",
    tags: ["Space"],
    href: "https://www.cosmosintelligence.org/",
    host: "cosmosintelligence.org",
    video: "/media/cosmos.mp4",
    poster: "/media/img/cosmos.webp",
    variant: "mcard--photo",
    vars: {"--c": "#3FB6D9", "--img": "var(--img-cosmos)", "--media-position-y": "52%", "--media-filter": "brightness(1.12)"},
    artAlt: "The Milky Way across a night sky, from the CosmosIntelligence website"
  },
  {
    slug: "space-buddy",
    name: "Space Buddy",
    category: "space",
    kicker: "AI Universe Explorer",
    desc: "An AI-powered interactive universe explorer, currently in development.",
    tags: ["Space"],
    href: "https://www.cosmosintelligence.org/product/space-buddy/",
    host: "cosmosintelligence.org",
    video: "/media/case-studies/space-buddy.mp4",
    poster: "/media/case-studies/posters/space-buddy.webp",
    variant: "mcard--photo",
    vars: {"--c": "#3FB6D9", "--img": "var(--img-cs_space-buddy)", "--media-position-x": "50%", "--media-position-y": "50%", "--media-position-x-m": "50%", "--media-position-y-m": "50%", "--scrim-t1": ".54", "--scrim-b": ".88"},
    artAlt: "An astronaut on a spacewalk above Earth, shown close up and then from a distance"
  },
  {
    slug: "athletic-performance-intelligence",
    name: "Athletic Performance Intelligence",
    category: "ai",
    kicker: "Sports Performance",
    desc: "Hardware-agnostic system that integrates multi-source athlete data into actionable insights, powered by FloBrain.",
    tags: ["AI & Software"],
    href: "https://www.athleticperformanceintelligence.com/",
    host: "athleticperformanceintelligence.com",
    video: "/media/case-studies/athletic-performance-intelligence.mp4",
    poster: "/media/case-studies/posters/athletic-performance-intelligence.webp",
    variant: "mcard--photo",
    vars: {"--c": "#2F8BE6", "--img": "var(--img-cs_athletic-performance-intelligence)", "--media-position-x": "50%", "--media-position-y": "50%", "--media-position-x-m": "50%", "--media-position-y-m": "50%", "--scrim-t1": ".56", "--scrim-tm": ".494"},
    artAlt: "A swimmer in a butterfly stroke in a pool, changing to a footballer’s boot on a ball"
  },
];
