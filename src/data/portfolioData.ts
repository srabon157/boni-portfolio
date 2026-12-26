export interface NavItem {
  label: string;
  path: string;
  index: string;
  subtitle: string;
}

export interface EducationEntry {
  id: string;
  level: string;
  title: string;
  institution: string;
  period: string;
  location: string;
  focus: string[];
  summary: string;
  highlights: string[];
}

export type HeritageSceneMode =
  | "excavation"
  | "architecture"
  | "heritage"
  | "conservation"
  | "maritime";

export interface ResearchProject {
  id: string;
  mode: HeritageSceneMode;
  code: string;
  pillar: string;
  title: string;
  methodology: string;
  scope: string;
  summary: string;
  deliverables: string[];
}

export interface LeadershipEntry {
  id: string;
  role: string;
  scope: string;
  period: string;
  summary: string;
  initiatives: string[];
}

export interface OrganisationProfile {
  id: string;
  name: string;
  shortCode: string;
  domain: string;
  standing: string;
  description: string;
  focusAreas: string[];
}

export interface AchievementEntry {
  id: string;
  category: string;
  year: string;
  title: string;
  context: string;
  description: string;
}

export interface CreativeWork {
  id: string;
  title: string;
  category:
    | "Architectural Studies"
    | "Heritage Illustrations"
    | "Conservation Concepts"
    | "Maritime Forms";
  src: string;
  width: number;
  height: number;
  medium: string;
  year: string;
  description: string;
  studyNote: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", path: "/", index: "01", subtitle: "Editorial Introduction" },
  { label: "About", path: "/about", index: "02", subtitle: "Biography & Vision" },
  { label: "Education", path: "/education", index: "03", subtitle: "Academic Background" },
  { label: "Research", path: "/research", index: "04", subtitle: "Fieldwork & Surveys" },
  { label: "Leadership", path: "/leadership", index: "05", subtitle: "Theatre & Initiatives" },
  { label: "Achievements", path: "/achievements", index: "06", subtitle: "Awards & Recognition" },
  { label: "Creative", path: "/creative", index: "07", subtitle: "Arts & Visual Studies" },
  { label: "Contact", path: "/contact", index: "08", subtitle: "Correspondence" },
];

export const PROFILE = {
  name: "Biva Akhter Boni",
  monogram: "B.A.B",
  role: "University Student · Emerging Researcher · Youth Leader · Social Entrepreneur",
  tagline:
    "Combining knowledge, creativity, leadership, and practical experience to contribute meaningfully to society.",
  heroSummary:
    "Undergraduate student in the Department of Archaeology (55th Batch) at Jahangirnagar University, pursuing an interdisciplinary path connecting archaeology, cultural heritage, law, environmental research, and creative arts.",
  homePhoto: "/images/biva-home.jpg",
  homePhotoAlt: "Studio portrait of Biva Akhter Boni in a black blazer",
  aboutPhoto: "/images/biva-about.jpg",
  aboutPhotoAlt:
    "Biva Akhter Boni sitting by the water in a red sari reading a book",
  location: "Shaheed Felani Khatun Hall, Jahangirnagar University, Bangladesh",
  email: "poddobibabyboni@gmail.com",
  whatsapp: "+880 1748-003806",
  whatsappUrl: "https://wa.me/8801748003806",
  facebookUrl: "https://www.facebook.com/profile.php?id=61586922833971",
  instagramUrl: "https://www.instagram.com/the_dramatic_boni/",
  aboutHeading: "Between Archaeology, Law, Creativity & Living Heritage",
  aboutLead:
    "A person's identity should not be limited to a single academic discipline or professional title.",
  aboutParagraphs: [
    "Biva Akhter Boni is a Bangladeshi university student, emerging researcher, youth leader, social entrepreneur, and multidisciplinary creative enthusiast. She is currently pursuing her undergraduate studies in the Department of Archaeology at Jahangirnagar University, belonging to the 55th Batch, residing at Shaheed Felani Khatun Hall.",
    "With an academic foundation in Business Studies (SSC GPA 5.00, HSC GPA 4.83) and a growing interest in humanities and social sciences, her interests span archaeology, cultural heritage, environmental research, law, gender equality, human rights, sustainable development, theatre, photography, literature, and creative arts.",
    "Her long-term vision is to establish a multidisciplinary career connecting archaeology, law, heritage conservation, and international research—while continuing her work in social development, environmental responsibility, and cultural preservation. Outside academics, she enjoys reading, writing, poetry, travelling to historical places and archaeological sites, cultural exhibitions, and heritage-inspired design."
  ],
  aboutPillars: [
    {
      code: "I",
      title: "Archaeology & Heritage",
      detail:
        "Pursuing undergraduate studies in Archaeology at Jahangirnagar University (55th Batch), exploring historical places, cultural heritage, and archaeological landscapes."
    },
    {
      code: "II",
      title: "Law & Social Responsibility",
      detail:
        "Long-term vision connecting archaeology, law, heritage conservation, gender equality, human rights, and sustainable development."
    },
    {
      code: "III",
      title: "Environmental Fieldwork",
      detail:
        "Practical exposure to industrial environmental surveys in the Buriganga & Turag river areas and the Bosila 40 Feet Khal initiative."
    },
    {
      code: "IV",
      title: "Creative & Performing Arts",
      detail:
        "Bringing together Kathak classical dance, theatre acting, filmmaking, videography, photography, and Bengali cultural expression."
    }
  ],
  aboutMilestones: [
    {
      phase: "2023 · SSC",
      title: "Mohammadpur Preparatory School and College",
      note: "Completed Secondary School Certificate (English Version, Business Studies) with GPA 5.00."
    },
    {
      phase: "2025 · HSC",
      title: "Birshreshtha Noor Mohammad Public College",
      note: "Completed Higher Secondary Certificate (English Version, Business Studies / Commerce) with GPA 4.83."
    },
    {
      phase: "Turning Point",
      title: "Admission to Jahangirnagar University",
      note: "Transitioned from Business Studies to the Department of Archaeology (55th Batch), residing at Shaheed Felani Khatun Hall—a deeply meaningful personal and academic milestone."
    },
    {
      phase: "Present",
      title: "Research, Leadership & Creative Expression",
      note: "Engaging in environmental fieldwork, theatre, Kathak classical dance, photography, filmmaking, and youth leadership toward an international career in archaeology and law."
    }
  ]
};

export const EDUCATION_ITEMS: EducationEntry[] = [
  {
    id: "edu-honours",
    level: "Undergraduate Education",
    title: "Department of Archaeology — 55th Batch",
    institution: "Jahangirnagar University",
    period: "Current · Undergraduate Student",
    location: "Shaheed Felani Khatun Hall, Bangladesh",
    focus: [
      "Archaeology",
      "Cultural Heritage",
      "Environmental Research",
      "Law & Heritage Conservation"
    ],
    summary:
      "Biva's admission to Jahangirnagar University's Department of Archaeology (55th Batch) marked a significant turning point—reflecting her transition from Business Studies to humanities, historical inquiry, and archaeological knowledge.",
    highlights: [
      "Current Status: Undergraduate Student, 55th Batch.",
      "Residential Hall: Shaheed Felani Khatun Hall, Jahangirnagar University.",
      "Long-term vision connecting archaeology, law, heritage conservation, and international research."
    ]
  },
  {
    id: "edu-hsc",
    level: "Higher Secondary Certificate (HSC)",
    title: "Business Studies (Commerce) — GPA 4.83",
    institution: "Birshreshtha Noor Mohammad Public College",
    period: "2025",
    location: "English Version, Bangladesh",
    focus: [
      "Business Studies (Commerce)",
      "English Version",
      "Analytical Foundation",
      "Interdisciplinary Transition"
    ],
    summary:
      "Completed Higher Secondary Certificate in 2025 with GPA 4.83, building an analytical foundation before choosing to pursue Archaeology at university.",
    highlights: [
      "Medium: English Version.",
      "Group: Business Studies (Commerce).",
      "Result: GPA 4.83."
    ]
  },
  {
    id: "edu-ssc",
    level: "Secondary School Certificate (SSC)",
    title: "Business Studies — GPA 5.00",
    institution: "Mohammadpur Preparatory School and College",
    period: "2023",
    location: "English Version, Bangladesh",
    focus: [
      "Business Studies",
      "English Version",
      "Academic Excellence",
      "Extracurricular Engagement"
    ],
    summary:
      "Achieved GPA 5.00 in the Secondary School Certificate examination in 2023 under the English Version Business Studies group.",
    highlights: [
      "Medium: English Version.",
      "Group: Business Studies.",
      "Result: GPA 5.00."
    ]
  }
];

export const HERITAGE_3D_THEMES: {
  mode: HeritageSceneMode;
  label: string;
  subtitle: string;
  caption: string;
}[] = [
  {
    mode: "excavation",
    label: "Archaeological Excavation",
    subtitle: "Stratigraphic Horizon Study",
    caption:
      "Abstract stepped planes representing temporal depositional layers and survey datum geometry."
  },
  {
    mode: "architecture",
    label: "Historical Architecture",
    subtitle: "Vault, Column & Proportion",
    caption:
      "Minimal sculptural arch and fluted column silhouettes inspired by classical masonry geometry."
  },
  {
    mode: "heritage",
    label: "Cultural Heritage",
    subtitle: "Material Continuity",
    caption:
      "Lathe-turned ceramic silhouette and concentric rings symbolizing craft lineage and memory."
  },
  {
    mode: "conservation",
    label: "Environmental Conservation",
    subtitle: "Waterbody & Field Ecology",
    caption:
      "Organic contoured terraces expressing environmental fieldwork, restoration, and ecological awareness."
  },
  {
    mode: "maritime",
    label: "Riverine Fieldwork",
    subtitle: "Buriganga & Turag Surveys",
    caption:
      "Harmonic wave planes symbolizing industrial environmental surveys along the Buriganga and Turag river areas."
  }
];

export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    id: "res-buriganga-turag",
    mode: "maritime",
    code: "RES-01",
    pillar: "Environmental Research & Survey",
    title: "Industrial Environmental Survey — Buriganga & Turag River Areas",
    methodology: "Primary Data Collection & Field Coordination",
    scope: "Industrial Water & Pollution Assessment",
    summary:
      "Participated in industrial environmental survey activities concerning industrial water consumption, wastewater management, liquid waste, and pollution in the Buriganga and Turag river areas, including team leadership responsibilities during field-based activities.",
    deliverables: [
      "Water consumption surveys & industrial data collection",
      "Industrial wastewater documentation & liquid waste assessments",
      "Field coordination, team management & reporting"
    ]
  },
  {
    id: "res-bosila",
    mode: "conservation",
    code: "RES-02",
    pillar: "Environmental Fieldwork",
    title: "Bosila 40 Feet Khal Initiative",
    methodology: "Community Engagement & Environmental Observation",
    scope: "Waterbody Cleaning & Restoration",
    summary:
      "Participated in environmental activities concerning waterbody cleaning, restoration, and environmental awareness, including the Bosila 40 Feet Khal initiative. Interested in connecting environmental fieldwork with archaeological research, material analysis, and laboratory investigation.",
    deliverables: [
      "Waterbody cleaning & restoration participation",
      "Environmental awareness & community engagement",
      "Exploring links to material analysis & lab investigation"
    ]
  },
  {
    id: "res-competencies",
    mode: "excavation",
    code: "RES-03",
    pillar: "Research & Fieldwork Competencies",
    title: "Survey Administration, Documentation & Reporting",
    methodology: "Structured Field Methodology & Communication",
    scope: "Core Fieldwork Skills",
    summary:
      "Developed practical competencies spanning primary data collection, survey administration, field coordination, research documentation, community engagement, environmental observation, team supervision, report preparation, and research communication.",
    deliverables: [
      "Primary data collection & survey administration",
      "Team supervision & communication with industrial representatives",
      "Report preparation & research communication"
    ]
  },
  {
    id: "res-heritage-visual",
    mode: "heritage",
    code: "RES-04",
    pillar: "Cultural Heritage Documentation",
    title: "Visual Documentation of Heritage & Archaeological Landscapes",
    methodology: "Documentary Photography, Filmmaking & Videography",
    scope: "Tangible Heritage & Everyday Life",
    summary:
      "Applying photography, filmmaking, and videography to document cultural heritage, historical places, archaeological landscapes, people, and everyday life—bringing together traditional art forms and contemporary visual communication.",
    deliverables: [
      "Portrait, documentary & cultural heritage photography",
      "Event photography & visual documentation",
      "Short film production & visual storytelling"
    ]
  }
];

export const LEADERSHIP_ROLES: LeadershipEntry[] = [
  {
    id: "lead-field-survey",
    role: "Field Coordinator & Team Lead",
    scope: "Buriganga & Turag River Environmental Surveys",
    period: "Field-Based Leadership",
    summary:
      "Undertook team leadership and field coordination responsibilities during industrial environmental surveys covering water consumption, wastewater management, liquid waste, and pollution.",
    initiatives: [
      "Coordinated field activities and supervised team members on site.",
      "Communicated directly with industrial representatives during data collection.",
      "Supported research documentation, observation, and report preparation."
    ]
  },
  {
    id: "lead-theatre",
    role: "Theatre Actor & Performing Arts Practitioner",
    scope: "Stage Performance & Dramatic Storytelling",
    period: "Cultural Engagement",
    summary:
      "Active in theatre acting, stage performance, dramatic storytelling, and character development through prominent cultural and university theatre platforms.",
    initiatives: [
      "Engaged with Bangladesh Shilpakala Academy.",
      "Active with Jahangirnagar University Theatre.",
      "Performed and participated with Palakar Theatre."
    ]
  },
  {
    id: "lead-social-env",
    role: "Youth Leader & Social Entrepreneur",
    scope: "Environmental & Social Initiatives",
    period: "Ongoing Commitment",
    summary:
      "Passionate about social development, gender equality, human rights, sustainable development, and environmental responsibility—combining initiative with practical community engagement.",
    initiatives: [
      "Participated in the Bosila 40 Feet Khal waterbody cleaning and restoration initiative.",
      "Promotes environmental awareness and cultural heritage preservation.",
      "Dedicated to creating meaningful opportunities and positive social change."
    ]
  }
];

export const ORGANISATION_PROFILES: OrganisationProfile[] = [
  {
    id: "org-shilpakala",
    name: "Bangladesh Shilpakala Academy",
    shortCode: "BSA",
    domain: "Theatre & Performing Arts",
    standing: "Theatre & Cultural Engagement",
    description:
      "Engagement with theatre and performing arts, stage performance, dramatic storytelling, and cultural activities.",
    focusAreas: ["Theatre Acting", "Stage Performance", "Cultural Expression"]
  },
  {
    id: "org-ju-theatre",
    name: "Jahangirnagar University Theatre",
    shortCode: "JUT",
    domain: "University Theatre",
    standing: "Theatre & Performing Arts",
    description:
      "Participation in university theatre, character development, dramatic storytelling, and creative campus productions.",
    focusAreas: ["Dramatic Storytelling", "Character Development", "Stage Presentation"]
  },
  {
    id: "org-palakar",
    name: "Palakar Theatre",
    shortCode: "PT",
    domain: "Theatre & Creative Arts",
    standing: "Theatre & Performing Arts",
    description:
      "Engagement with theatre and performing arts, bringing together traditional Bengali cultural elements and contemporary expression.",
    focusAreas: ["Acting", "Performing Arts", "Creative Collaboration"]
  }
];

export const ACHIEVEMENTS_ITEMS: AchievementEntry[] = [
  {
    id: "ach-taekwondo",
    category: "Taekwondo & Martial Arts",
    year: "International",
    title: "International Gold Medal in Taekwondo (at age 14)",
    context: "Blue/Green Belt · District, Upazila & National Club Tournaments",
    description:
      "Awarded an International Gold Medal in Taekwondo at the age of 14, along with Gold and Silver Medals across various district-level, upazila-level, national club, and tournament competitions."
  },
  {
    id: "ach-debate",
    category: "Debate & Public Speaking",
    year: "Multiple First Prizes",
    title: "First Prize in Multiple Debate & Public Speaking Competitions",
    context: "Academic & Extracurricular Speaking Events",
    description:
      "Earned First Prize in multiple debate and public speaking competitions, recognized for debating, communication, presentation, and oratory skills."
  },
  {
    id: "ach-photography",
    category: "Photography & Creative Competitions",
    year: "BNPMC · Multiple Prizes",
    title: "First Prize — BNPMC Photography Competition",
    context: "First, Second & Third Prizes in Multiple Competitions",
    description:
      "Won First, Second, and Third Prizes across multiple photography competitions, recognized for creative photography, visual composition, and artistic expression."
  },
  {
    id: "ach-academic",
    category: "Academic & Institutional Achievements",
    year: "2023 – Present",
    title: "SSC GPA 5.00, HSC GPA 4.83 & Jahangirnagar University Admission",
    context: "Department of Archaeology, 55th Batch",
    description:
      "Achieved GPA 5.00 in SSC (2023), GPA 4.83 in HSC (2025), and gained admission to Jahangirnagar University's Department of Archaeology (55th Batch)."
  },
  {
    id: "ach-dance-theatre",
    category: "Performing Arts",
    year: "Ongoing",
    title: "Kathak Classical Dance & Theatre Performance",
    context: "Bangladesh Shilpakala Academy · JU Theatre · Palakar Theatre",
    description:
      "Training and experience in Kathak classical dance alongside theatre acting and stage performance, reflecting deep commitment to artistic expression and cultural identity."
  }
];

export const CREATIVE_GALLERY: CreativeWork[] = [
  {
    id: "work-archway",
    title: "Corbelled Terracotta Archway Study",
    category: "Architectural Studies",
    src: "/creative/plate-archway.svg",
    width: 800,
    height: 1000,
    medium: "Digital Architectural Plate (4:5)",
    year: "Study I",
    description:
      "A vertical architectural composition examining layered recessed arches, warm terracotta tonality, and stepped plinth proportions.",
    studyNote: "Conceptual architectural illustration preserving original 4:5 vertical plate proportion."
  },
  {
    id: "work-stratigraphy",
    title: "Alluvial Stratigraphic Horizons",
    category: "Heritage Illustrations",
    src: "/creative/plate-stratigraphy.svg",
    width: 1200,
    height: 750,
    medium: "Contour & Horizon Study (16:10)",
    year: "Study II",
    description:
      "Landscape visual study translating sedimentary depth, datum gridlines, and radial survey bearings into calm editorial geometry.",
    studyNote: "Conceptual visual essay inspired by stratigraphic survey grids."
  },
  {
    id: "work-maritime",
    title: "Bathymetric Sounding & Coastal Bearing",
    category: "Maritime Forms",
    src: "/creative/plate-maritime.svg",
    width: 900,
    height: 900,
    medium: "Square Cartographic Study (1:1)",
    year: "Study III",
    description:
      "Deep maritime slate composition exploring acoustic survey rings, compass bearings, and rhythmic riverine wave lines.",
    studyNote: "Conceptual maritime geometry study preserving exact 1:1 square format."
  },
  {
    id: "work-ceramic",
    title: "Fluted Ceramic Profile Monograph",
    category: "Heritage Illustrations",
    src: "/creative/plate-ceramic.svg",
    width: 800,
    height: 1060,
    medium: "Vessel Silhouette Plate (3:4)",
    year: "Study IV",
    description:
      "Minimalist typological study of a wheel-thrown ceramic silhouette with incised shoulder bands and museum plinth balance.",
    studyNote: "Conceptual form study honoring traditional pottery craftsmanship."
  },
  {
    id: "work-conservation",
    title: "Ecological Monument Preservation",
    category: "Conservation Concepts",
    src: "/creative/plate-conservation.svg",
    width: 1080,
    height: 810,
    medium: "Architectural & Botanical Plate (4:3)",
    year: "Study V",
    description:
      "Harmonious dialogue between fluted historical colonnades and living botanical growth in conserved heritage spaces.",
    studyNote: "Conceptual conservation illustration maintaining 4:3 horizontal elevation ratio."
  },
  {
    id: "work-geometry",
    title: "Axial Heritage Geometry",
    category: "Architectural Studies",
    src: "/creative/plate-geometry.svg",
    width: 800,
    height: 960,
    medium: "Obsidian & Bronze Plate (5:6)",
    year: "Study VI",
    description:
      "Meditative dark-ground study examining cardinal axes, concentric plan circles, and sacred geometric balance.",
    studyNote: "Conceptual geometric drawing preserving 5:6 museum monograph proportions."
  }
];
