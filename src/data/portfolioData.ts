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
  { label: "About", path: "/about", index: "02", subtitle: "Biography & Approach" },
  { label: "Education", path: "/education", index: "03", subtitle: "Academic Foundation" },
  { label: "Research", path: "/research", index: "04", subtitle: "Heritage Inquiry" },
  { label: "Leadership", path: "/leadership", index: "05", subtitle: "Organisations & Service" },
  { label: "Achievements", path: "/achievements", index: "06", subtitle: "Distinctions & Honors" },
  { label: "Creative", path: "/creative", index: "07", subtitle: "Visual Studies" },
  { label: "Contact", path: "/contact", index: "08", subtitle: "Academic Correspondence" },
];

export const PROFILE = {
  name: "Biva Akhter Boni",
  monogram: "B.A.B",
  role: "Archaeology & Cultural Heritage Scholar",
  tagline:
    "Reading material memory through landscape, historical architecture, ecological conservation, and riverine-maritime heritage.",
  heroSummary:
    "An academic and creative portfolio dedicated to the study, documentation, and thoughtful preservation of cultural landscapes, built monuments, and human-environment histories.",
  homePhoto: "/images/biva-home.jpg",
  homePhotoAlt: "Studio portrait of Biva Akhter Boni in a black blazer",
  aboutPhoto: "/images/biva-about.jpg",
  aboutPhotoAlt:
    "Biva Akhter Boni standing on a green field with architectural heritage landmarks in the background",
  location: "Bangladesh",
  email: "biva.heritage@portfolio-inquiry.org",
  aboutHeading: "Between Stratigraphy, Architecture & Living Heritage",
  aboutLead:
    "Archaeology begins with careful observation—listening to the quiet dialogue between soil, stone, water, and the communities who carry memory across generations.",
  aboutParagraphs: [
    "Biva Akhter Boni approaches Archaeology and Cultural Heritage as an interdisciplinary craft where empirical field methodology meets architectural sensitivity and environmental ethics. Rather than treating monuments and artifacts as isolated relics, her perspective traces how settlement patterns, sacred structures, waterways, and ecological cycles continually shape cultural identity.",
    "Across academic coursework, collaborative conservation dialogues, and visual documentation studies, she examines both tangible heritage—from terracotta craftsmanship and masonry forms to riverine cultural corridors—and the intangible stewardship that keeps historic landscapes resilient against climatic and urban pressures.",
    "Through editorial writing, structured heritage curation, and visual spatial studies, this portfolio brings together scholarly rigor with calm, contemporary visual storytelling."
  ],
  aboutPillars: [
    {
      code: "I",
      title: "Stratigraphic Precision",
      detail:
        "Documenting spatial context, landscape evolution, and material typologies with disciplined archival clarity."
    },
    {
      code: "II",
      title: "Architectural Continuity",
      detail:
        "Studying structural proportions, masonry craft, and adaptive conservation for historic monuments."
    },
    {
      code: "III",
      title: "Ecological Stewardship",
      detail:
        "Bridging environmental conservation with heritage protection in deltaic and vulnerable landscapes."
    },
    {
      code: "IV",
      title: "Maritime & Riverine Memory",
      detail:
        "Investigating coastal routes, navigable rivers, and water-linked cultural exchange networks."
    }
  ],
  aboutMilestones: [
    {
      phase: "Foundation",
      title: "Academic Commitment to Heritage",
      note: "Focused humanities and historical inquiry into regional architecture, material craft, and South Asian cultural landscapes."
    },
    {
      phase: "Field & Theory",
      title: "Archaeological Methodology & Documentation",
      note: "Training in survey interpretation, typological analysis, artifact care ethics, and spatial conservation recording."
    },
    {
      phase: "Interdisciplinary",
      title: "Environment, Architecture & Maritime Scope",
      note: "Integrating environmental conservation awareness and riverine-maritime archaeology perspectives into heritage stewardship."
    },
    {
      phase: "Present",
      title: "Research Curation & Community Leadership",
      note: "Advancing student leadership, public heritage literacy, and editorial visual documentation."
    }
  ]
};

export const EDUCATION_ITEMS: EducationEntry[] = [
  {
    id: "edu-honours",
    level: "Undergraduate Track",
    title: "Honours Studies in Archaeology & Cultural Heritage",
    institution: "Department of Archaeology — Academic Profile",
    period: "Academic Portfolio Track",
    location: "Bangladesh",
    focus: [
      "Field Survey & Stratigraphy",
      "Historical Architecture",
      "Museum & Conservation Studies",
      "Maritime & Riverine Archaeology"
    ],
    summary:
      "Core scholarly preparation combining archaeological method and theory, South Asian architectural traditions, material culture analysis, and sustainable heritage management.",
    highlights: [
      "Comparative study of brick, terracotta, and stone architectural traditions across deltaic settlements.",
      "Methodological grounding in non-invasive surface survey, typological classification, and site conservation ethics.",
      "Research writing integrating historical topography with contemporary environmental risk assessment."
    ]
  },
  {
    id: "edu-field-methods",
    level: "Specialized Training",
    title: "Heritage Documentation & Conservation Practicum",
    institution: "Curatorial & Field Methodology Seminars",
    period: "Practicum Focus",
    location: "Field & Studio Modules",
    focus: [
      "Architectural Elevation Reading",
      "Condition Mapping",
      "Archival Photography Ethics",
      "Community Heritage Dialogue"
    ],
    summary:
      "Structured seminar and workshop engagement centered on accurate visual recording, preventive conservation principles, and ethical stewardship of cultural landscapes.",
    highlights: [
      "Measured sketch literacy and proportional analysis of arches, domes, and terraced masonry.",
      "Environmental monitoring concepts for moisture-sensitive alluvial heritage structures.",
      "Digital archiving standards ensuring faithful, non-distorted documentation."
    ]
  },
  {
    id: "edu-hsc",
    level: "Higher Secondary",
    title: "Higher Secondary Academic Qualification (Humanities)",
    institution: "Academic Archive — Humanities Stream",
    period: "Pre-University Foundation",
    location: "Bangladesh",
    focus: [
      "World & Regional History",
      "Cultural Geography",
      "Civic & Social Thought",
      "Editorial Composition"
    ],
    summary:
      "Formative interdisciplinary study establishing strong historical literacy, analytical writing, and spatial-geographic awareness prior to university specialization.",
    highlights: [
      "Developed primary-source reading habits and comparative historical essay writing.",
      "Participated in cultural heritage awareness and literary presentation initiatives."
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
    subtitle: "Alluvial Ecology & Site Care",
    caption:
      "Organic contoured terraces expressing soil stabilization and ecological balance around monuments."
  },
  {
    mode: "maritime",
    label: "Maritime Archaeology",
    subtitle: "Submerged & Riverine Memory",
    caption:
      "Harmonic bathymetric wave planes honoring coastal exchange routes and underwater heritage."
  }
];

export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    id: "res-excavation",
    mode: "excavation",
    code: "RES-01",
    pillar: "Archaeological Excavation",
    title: "Alluvial Stratigraphy & Settlement Continuity Mapping",
    methodology: "Surface Transect & Topographic Synthesis",
    scope: "Landscape Archaeology",
    summary:
      "Investigating how shifting river channels and seasonal floodplains shape depositional preservation, surface artifact dispersal, and long-term habitation footprints.",
    deliverables: [
      "Stratigraphic horizon framework",
      "Non-invasive survey documentation template",
      "Landscape sensitivity notes"
    ]
  },
  {
    id: "res-architecture",
    mode: "architecture",
    code: "RES-02",
    pillar: "Historical Architecture",
    title: "Terracotta Ornamentation & Structural Masonry Resilience",
    methodology: "Architectural Typology & Condition Survey",
    scope: "Built Heritage",
    summary:
      "Examining load distribution, lime-surkhi mortar craft, and surface weathering across historic brick monuments in humid monsoon climates.",
    deliverables: [
      "Proportional arch & facade taxonomy",
      "Deterioration factor matrix",
      "Minimal-intervention preservation brief"
    ]
  },
  {
    id: "res-heritage",
    mode: "heritage",
    code: "RES-03",
    pillar: "Cultural Heritage",
    title: "Living Craft Traditions & Community Heritage Custody",
    methodology: "Ethnoarchaeological Observation & Archival Curation",
    scope: "Tangible & Intangible Heritage",
    summary:
      "Bridging museum classification with living artisan knowledge to document ceramic forms, regional motifs, and community stewardship practices.",
    deliverables: [
      "Ceramic form & motif lexicon",
      "Community engagement rubric",
      "Public exhibition narrative outline"
    ]
  },
  {
    id: "res-conservation",
    mode: "conservation",
    code: "RES-04",
    pillar: "Environmental Conservation",
    title: "Climate-Adaptive Conservation for Heritage Micro-Landscapes",
    methodology: "Ecological Risk & Buffer-Zone Assessment",
    scope: "Environmental Conservation",
    summary:
      "Evaluating vegetation balance, drainage buffers, and soil salinity around heritage precincts to support non-destructive environmental protection.",
    deliverables: [
      "Botanical-structural buffer guidelines",
      "Monsoon drainage risk checklist",
      "Sustainable visitor pathway plan"
    ]
  },
  {
    id: "res-maritime",
    mode: "maritime",
    code: "RES-05",
    pillar: "Maritime Archaeology",
    title: "Estuarine Corridors, Port Memory & Maritime Heritage",
    methodology: "Hydrographic Historical Mapping & Trade Synthesis",
    scope: "Maritime & Riverine Archaeology",
    summary:
      "Tracing historical connections between inland river networks, coastal anchorages, boat-building traditions, and inter-regional cultural exchange.",
    deliverables: [
      "Riverine-coastal corridor study",
      "Submerged heritage awareness notes",
      "Maritime archival bibliography"
    ]
  }
];

export const LEADERSHIP_ROLES: LeadershipEntry[] = [
  {
    id: "lead-heritage-forum",
    role: "Cultural Heritage & Field Study Coordinator",
    scope: "Academic Peer Collective",
    period: "Leadership Tenure",
    summary:
      "Coordinating interdisciplinary study circles, heritage site reading groups, and collaborative presentation workshops for fellow students of history and archaeology.",
    initiatives: [
      "Organized seminar discussions connecting architectural preservation with ecological conservation.",
      "Facilitated peer archival-reading sessions on field ethics and museum curation.",
      "Mentored junior participants in structured academic presentation and visual documentation."
    ]
  },
  {
    id: "lead-conservation-drive",
    role: "Environmental & Heritage Awareness Lead",
    scope: "Community Outreach Initiative",
    period: "Ongoing Stewardship",
    summary:
      "Leading awareness campaigns that connect local environmental stewardship—tree planting, plastic-free monument zones, and water-body care—with cultural heritage pride.",
    initiatives: [
      "Designed student-friendly field briefs on low-impact heritage site visits.",
      "Coordinated cross-campus dialogues linking biodiversity conservation and historic precincts.",
      "Produced bilingual visual educational notes for public heritage literacy."
    ]
  },
  {
    id: "lead-editorial",
    role: "Editorial & Visual Documentation Curator",
    scope: "Publication & Exhibition Desk",
    period: "Editorial Service",
    summary:
      "Shaping clean visual narratives, exhibition captions, and scholarly layout standards for departmental displays and student research showcases.",
    initiatives: [
      "Curated thematic visual boards balancing authentic photography and architectural diagrams.",
      "Reviewed clarity and factual precision across collaborative heritage dossiers."
    ]
  }
];

export const ORGANISATION_PROFILES: OrganisationProfile[] = [
  {
    id: "org-arch-society",
    name: "Archaeology & Heritage Study Circle",
    shortCode: "AHSC",
    domain: "Scholarly Dialogue & Field Literacy",
    standing: "Active Member & Coordinator",
    description:
      "A student-led academic platform fostering critical readings in archaeological theory, South Asian architectural history, and ethical preservation practice.",
    focusAreas: ["Stratigraphy Seminars", "Monument Walks", "Peer Research Reviews"]
  },
  {
    id: "org-eco-heritage",
    name: "Green Heritage & Conservation Collective",
    shortCode: "GHCC",
    domain: "Environmental & Cultural Stewardship",
    standing: "Conservation Outreach Lead",
    description:
      "An initiative bridging environmental conservation with monument care—advocating climate-resilient buffers around historic green spaces and waterways.",
    focusAreas: ["Alluvial Ecology", "Heritage Precinct Care", "Youth Advocacy"]
  },
  {
    id: "org-maritime-desk",
    name: "Riverine & Maritime Heritage Forum",
    shortCode: "RMHF",
    domain: "Coastal & Riverine Studies",
    standing: "Research Contributor",
    description:
      "A collaborative reading and documentation group dedicated to Bangladesh's riverine trade history, traditional watercraft, and maritime cultural heritage.",
    focusAreas: ["Coastal Networks", "Waterway History", "Archival Cartography"]
  }
];

export const ACHIEVEMENTS_ITEMS: AchievementEntry[] = [
  {
    id: "ach-1",
    category: "Academic Distinction",
    year: "Scholarly Record",
    title: "Commendation in Heritage & Archaeological Research Writing",
    context: "Departmental Seminar & Methodology Review",
    description:
      "Recognized for clear methodological synthesis linking landscape context, historical architecture documentation, and non-invasive preservation ethics."
  },
  {
    id: "ach-2",
    category: "Symposium & Presentation",
    year: "Academic Forum",
    title: "Featured Presenter on Sustainable Monument Conservation",
    context: "Interdisciplinary Heritage Colloquium",
    description:
      "Presented an analytical visual framework addressing monsoon moisture, ecological buffering, and community-guided stewardship of historic structures."
  },
  {
    id: "ach-3",
    category: "Leadership & Service",
    year: "Community Impact",
    title: "Recognition for Student Heritage Outreach & Curation",
    context: "Campus Cultural & Conservation Drives",
    description:
      "Honored for organizing collaborative heritage awareness exhibitions, guided architectural reading sessions, and eco-heritage volunteer coordination."
  },
  {
    id: "ach-4",
    category: "Creative & Visual",
    year: "Editorial Portfolio",
    title: "Selected Visual Studies in Architectural & Ceramic Form",
    context: "Curatorial Visual Showcase",
    description:
      "Selected for minimalist editorial visual plates illustrating structural proportion, stratigraphic depth, and maritime contour aesthetics."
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
    studyNote: "Conceptual visual essay inspired by stratigraphic survey grids — not field excavation data."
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
