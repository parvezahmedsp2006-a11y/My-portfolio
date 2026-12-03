/**
 * Academic & Personal Portfolio Data
 * Centralized, verifiable data source designed for clear, authentic presentation.
 * Reflects verified details from Parvez Ahmed's undergraduate studies
 * in Geology & Mining at the University of Rajshahi, personal web development
 * projects, and future learning goals.
 */

export interface ProjectCaseStudy {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  description: string;
  role: string;
  timeline: string;
  problemStatement: string;
  verifiedContributions: {
    title: string;
    description: string;
  }[];
  myContribution: string[];
  technologies: { category: string; stack: string[] }[];
  status: "MVP completed, deployment planned" | "Completed MVP" | "Ongoing Development" | "Research Prototype";
  statusNote: string;
  testSuiteEvidence: string;
  githubUrl: string;
  liveUrl?: string;
  demoUrl?: string;
  keyFeatures: { title: string; description: string }[];
  technicalDecisions: { title: string; detail: string }[];
}

export interface ResearchInterest {
  title: string;
  shortDesc: string;
  extendedDesc: string;
  focusTopics: string[];
  scientificInquiry: string;
  iconName: string;
}

export interface SelectedWorkItem {
  id: string;
  title: string;
  description: string;
  courseOrContext: string;
  year: string;
  category: "field-report" | "laboratory" | "term-paper" | "gis-map";
  categoryLabel: string;
  fileOrLink?: string;
  isPlaceholder?: boolean;
}

export interface CourseworkPhase {
  category: string;
  academicYear: string;
  status: "Completed Coursework" | "Current / Upcoming Coursework";
  topics: string[];
  description: string;
  notableProjects?: string[];
  fieldTrips?: string[];
  awards?: string[];
  cgpaOrResult?: string;
}

export interface SkillItem {
  name: string;
  level: "Currently Using" | "Learning" | "Familiar With" | "Planning to Explore";
  note: string;
}

export interface SkillCategory {
  category: string;
  items: SkillItem[];
}

export interface DocumentaryVideo {
  id: string;
  youtubeId: string;
  title: string;
  description: string;
  tags?: string[];
}

export interface PortfolioData {
  personal: {
    name: string;
    headline: string;
    subheadline: string;
    academicIntro: string;
    department: string;
    institution: string;
    program: string;
    email: string;
    cvUrl: string;
    cvAvailable: boolean;
    orcidUrl?: string;
    researchGateUrl?: string;
    githubUsername: string;
    githubUrl: string;
    linkedinUrl: string;
    location: string;
    portraitImage: string;
    portraitAlt: string;
    bioOverview: string[];
  };
  researchStatement: string;
  researchInterests: ResearchInterest[];
  selectedWork: SelectedWorkItem[];
  technicalProjects: ProjectCaseStudy[];
  featuredProject: ProjectCaseStudy;
  coursework: CourseworkPhase[];
  skills: SkillCategory[];
  futureGoals: {
    timeframe: string;
    stage: string;
    title: string;
    description: string;
    keyDeliverables: string[];
  }[];
  documentaryVideos: DocumentaryVideo[];
}

export const PORTFOLIO_DATA: PortfolioData = {
  personal: {
    name: "Parvez Ahmed",
    headline: "2nd-Year Geology & Mining Student · Web Developer",
    subheadline:
      "2nd-year Geology & Mining student building practical educational web tools.",
    academicIntro:
      "2nd-year Geology & Mining student at the University of Rajshahi, building practical educational web tools.",
    department: "Department of Geology and Mining",
    institution: "University of Rajshahi",
    program: "B.Sc. (Hons.) in Geology and Mining",
    // Configurable email — defaults to personal email, can be overridden with university email
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "parvezahmed.sp2006@gmail.com",
    // Academic CV download path — defaults to /cv.pdf
    // TODO: Place your verified academic CV file at /public/cv.pdf and set cvAvailable: true
    cvUrl: "/cv.pdf",
    cvAvailable: false,
    // Optional academic research profile links — hidden when empty
    // TODO: Add your ORCID identifier URL (e.g. https://orcid.org/0000-0000-0000-0000)
    orcidUrl: process.env.NEXT_PUBLIC_ORCID_URL || "",
    // TODO: Add your ResearchGate profile URL if established
    researchGateUrl: process.env.NEXT_PUBLIC_RESEARCHGATE_URL || "",
    githubUsername: "parvezahmedsp2006-a11y",
    githubUrl: "https://github.com/parvezahmedsp2006-a11y",
    linkedinUrl: "https://www.linkedin.com/in/parvez-ahmed-5b66a3355/",
    location: "Rajshahi, Bangladesh",
    portraitImage: "/images/portrait/hero-portrait.png",
    portraitAlt:
      "Portrait illustration of Parvez Ahmed against a warm sunset aesthetic",
    bioOverview: [
      "I am a 2nd-year Geology and Mining student at the University of Rajshahi, exploring Earth's physical processes, rock formations, and natural resources.",
      "Alongside earth science, I build practical student web tools—most notably the GeoMine Resource Hub for organizing departmental study materials.",
      "My focus is connecting geological study with modern web technologies to create clear, accessible educational applications.",
    ],
  },

  // Research Statement Block
  researchStatement:
    "Exploring how sediment layering shapes regional aquifers and groundwater sustainability, combining field observations with digital spatial tools.",

  // 4 Academic Interests grounded in undergraduate studies
  researchInterests: [
    {
      title: "Hydrogeology",
      shortDesc:
        "Aquifer behavior, groundwater recharge, and regional water sustainability.",
      extendedDesc:
        "Studying aquifer dynamics and recharge mechanisms in alluvial plains.",
      focusTopics: [
        "Sedimentary Aquifers",
        "Groundwater Recharge",
        "Hydrogeochemistry",
        "Alluvial Water Balance",
      ],
      scientificInquiry:
        "How do recharge variations and sediment layering shape groundwater availability?",
      iconName: "Droplets",
    },
    {
      title: "Mineral Resources",
      shortDesc:
        "Economic deposits, ore formation, and responsible exploration.",
      extendedDesc:
        "Examining geological processes behind metallic and industrial mineral deposits.",
      focusTopics: [
        "Economic Mineralogy",
        "Placer Deposits",
        "Ore Petrology",
        "Sustainable Exploration",
      ],
      scientificInquiry:
        "What hydrodynamic processes concentrate heavy minerals in river systems?",
      iconName: "Pickaxe",
    },
    {
      title: "Petroleum Geology",
      shortDesc:
        "Sedimentary basins, reservoir porosity, and trapping systems.",
      extendedDesc:
        "Studying basin evolution, source rocks, and reservoir permeability.",
      focusTopics: [
        "Basin Evolution",
        "Reservoir Porosity",
        "Stratigraphic Traps",
        "Well-Log Basics",
      ],
      scientificInquiry:
        "How do compaction and cementation affect fluid flow in sandstone reservoirs?",
      iconName: "Flame",
    },
    {
      title: "GIS & Remote Sensing",
      shortDesc:
        "Satellite imagery, elevation models, and spatial geological mapping.",
      extendedDesc:
        "Using satellite imagery and DEM data to map landforms and structures.",
      focusTopics: [
        "Satellite Imagery",
        "DEM Terrain Analysis",
        "Surface Mapping",
        "Spatial Hydrology",
      ],
      scientificInquiry:
        "How effectively can DEM and satellite data map structures across flat plains?",
      iconName: "Compass",
    },
  ],

  // Selected Academic Work: Field Reports, Laboratory Practicals, Term Papers & Spatial Maps
  // TODO: Add genuine field trip reports, mineralogy lab observations, seminar papers, and GIS maps when completed.
  selectedWork: [
    {
      id: "work-field-report",
      title: "Geological Field Reconnaissance & Mapping Report",
      description: "Lithological mapping, strike and dip measurements, and structural analysis of rock outcrops during academic fieldwork.",
      courseOrContext: "Field Geology Coursework",
      year: "2024",
      category: "field-report",
      categoryLabel: "Field Report",
      fileOrLink: undefined, // TODO: Link to real report PDF when completed
      isPlaceholder: true, // Marked as placeholder: not rendered as completed work until verified
    },
    {
      id: "work-petrology-lab",
      title: "Optical Mineralogy & Petrological Laboratory Analysis",
      description: "Petrographic microscope examination of mineral interference figures, pleochroism, and extinction angles in rock thin sections.",
      courseOrContext: "Mineralogy & Optical Petrology Lab",
      year: "2024",
      category: "laboratory",
      categoryLabel: "Laboratory Work",
      fileOrLink: undefined, // TODO: Link to lab notebook or documentation
      isPlaceholder: true,
    },
    {
      id: "work-term-paper",
      title: "Sedimentary Basin & Groundwater Systems Seminar",
      description: "Academic literature review and seminar presentation on sedimentary depositional environments and aquifer vulnerability.",
      courseOrContext: "Academic Seminar Presentation",
      year: "2024",
      category: "term-paper",
      categoryLabel: "Term Paper / Seminar",
      fileOrLink: undefined, // TODO: Link to presentation slides or paper PDF
      isPlaceholder: true,
    },
    {
      id: "work-gis-dem",
      title: "Digital Elevation Model (DEM) & Spatial Mapping",
      description: "Spatial terrain analysis and stream order delineation using digital elevation models (DEM) and GIS tools.",
      courseOrContext: "Spatial Earth Observation",
      year: "2024",
      category: "gis-map",
      categoryLabel: "GIS / DEM Map",
      fileOrLink: undefined, // TODO: Link to map image or GIS project
      isPlaceholder: true,
    },
  ],

  technicalProjects: [
    {
      id: "geomine",
      title: "GeoMine Resource Hub",
      category: "Full-Stack Web Application · Educational Platform",
      subtitle: "Departmental Study Portal for Geology Students",
      description:
        "Centralized portal helping departmental students browse lecture slides, coursework notes, and syllabi by semester.",
      role: "Creator & Developer",
      timeline: "Educational Platform",
      problemStatement:
        "Replaces scattered chat-group files with a structured, syllabus-aligned digital catalog.",
      verifiedContributions: [
        {
          title: "Full-Stack Architecture",
          description:
            "Built with Next.js 16 App Router, React 19, TypeScript, and Prisma ORM.",
        },
        {
          title: "8-Semester Navigation",
          description:
            "Structured Year → Semester → Course hierarchy matching the B.Sc. (Hons.) syllabus.",
        },
        {
          title: "In-Browser PDF Viewer",
          description:
            "Instant document preview with zoom, page controls, and direct download.",
        },
        {
          title: "Role-Based Upload Pipeline",
          description:
            "Course Representatives submit materials for admin review and publishing.",
        },
        {
          title: "Automated Testing Suite",
          description:
            "20 Vitest suites (153 tests) covering schemas, auth, and API routes.",
        },
      ],
      myContribution: [
        "Built the full-stack Next.js 16 + TypeScript application.",
        "Modeled Prisma schemas for SQLite (local) and PostgreSQL (production).",
        "Designed the 8-semester curriculum catalog and in-browser PDF viewer.",
        "Implemented Course Rep upload workflows and 153 Vitest tests.",
      ],
      technologies: [
        {
          category: "Frontend & UI",
          stack: ["Next.js 16", "React 19", "Tailwind CSS v4", "Lucide React"],
        },
        {
          category: "Backend & Data",
          stack: ["TypeScript", "Prisma ORM", "SQLite", "PostgreSQL"],
        },
        {
          category: "Security & Testing",
          stack: ["JWT Auth", "Bcrypt.js", "Vitest (153 Tests)"],
        },
      ],
      status: "Completed MVP",
      statusNote:
        "Verified locally with 153 Vitest tests; full source maintained on GitHub.",
      testSuiteEvidence: "Unit & integration tests covering schemas, auth, and API security",
      githubUrl: "https://github.com/parvezahmedsp2006-a11y/geo-mine-resource-hub",
      demoUrl: process.env.NEXT_PUBLIC_GEOMINE_DEMO_URL || undefined,
      keyFeatures: [
        {
          title: "8-Semester Hierarchy",
          description:
            "Organized by year, semester, and official course codes.",
        },
        {
          title: "In-Browser PDF Viewer",
          description:
            "Preview documents with zoom, pagination, and download controls.",
        },
        {
          title: "Course Rep Uploads",
          description:
            "Moderated submission flow for slides and lecture notes.",
        },
        {
          title: "Structured Search",
          description:
            "Filter by course code, resource type, and format.",
        },
      ],
      technicalDecisions: [
        {
          title: "Dual Database Strategy",
          detail:
            "SQLite for fast local development with reproducible PostgreSQL production schemas.",
        },
        {
          title: "Role-Scoped Access Control",
          detail:
            "Server-side checks restrict Course Rep uploads to assigned semesters.",
        },
        {
          title: "Clean Editorial UI",
          detail:
            "High-contrast layout with clear typography and keyboard accessibility.",
        },
      ],
    },
  ],

  get featuredProject() {
    return this.technicalProjects[0];
  },

  coursework: [
    {
      category: "Fundamental Earth Sciences",
      academicYear: "1st Year Undergraduate",
      status: "Completed Coursework",
      description:
        "Core physical earth processes, surface landforms, and mineral crystallography.",
      topics: [
        "Physical & General Geology",
        "Mineralogy & Crystallography",
        "Geomorphology & Surface Dynamics",
        "Optical Mineralogy Labs",
      ],
      notableProjects: [],
      fieldTrips: [],
      awards: [],
      cgpaOrResult: undefined,
    },
    {
      category: "Core Geological Disciplines",
      academicYear: "2nd Year Undergraduate",
      status: "Current / Upcoming Coursework",
      description:
        "Rock formations, structural deformation, stratigraphy, and fossil records.",
      topics: [
        "Sedimentary & Metamorphic Petrology",
        "Structural Geology & Tectonics",
        "Stratigraphy & Historical Geology",
        "Invertebrate Paleontology",
      ],
      notableProjects: [],
      fieldTrips: [],
      awards: [],
      cgpaOrResult: undefined,
    },
    {
      category: "Applied & Practical Geosciences",
      academicYear: "3rd & 4th Year Undergraduate",
      status: "Current / Upcoming Coursework",
      description:
        "Groundwater systems, mineral economics, energy basins, and GIS mapping.",
      topics: [
        "Hydrogeology & Water Resources",
        "Mining Geology & Economics",
        "Petroleum & Basin Evaluation",
        "Geophysics & Remote Sensing / GIS",
      ],
      notableProjects: [],
      fieldTrips: [],
      awards: [],
      cgpaOrResult: undefined,
    },
  ],

  skills: [
    {
      category: "Web Development",
      items: [
        {
          name: "Next.js 16 & React 19",
          level: "Currently Using",
          note: "Full-stack apps with App Router and server components.",
        },
        {
          name: "TypeScript & JavaScript",
          level: "Currently Using",
          note: "Type-safe interfaces, APIs, and async workflows.",
        },
        {
          name: "Tailwind CSS",
          level: "Currently Using",
          note: "Responsive, accessible UI systems.",
        },
        {
          name: "Prisma ORM & SQL",
          level: "Currently Using",
          note: "Relational schemas and migrations (SQLite & PostgreSQL).",
        },
        {
          name: "Git & GitHub",
          level: "Currently Using",
          note: "Version control, clean commits, and open-source repos.",
        },
        {
          name: "Python",
          level: "Learning",
          note: "Scientific data analysis (NumPy, Pandas) for geoscience.",
        },
      ],
    },
    {
      category: "Geology & Fieldwork",
      items: [
        {
          name: "Physical Geology & Geomorphology",
          level: "Familiar With",
          note: "Surface processes, weathering, and landform evolution.",
        },
        {
          name: "Mineralogy & Optical Petrology",
          level: "Familiar With",
          note: "Hand-specimen identification and thin-section microscopy.",
        },
        {
          name: "Structural Geology & Stratigraphy",
          level: "Familiar With",
          note: "Folds, faults, deformation, and sedimentary sequences.",
        },
        {
          name: "Hydrogeology & Water Resources",
          level: "Learning",
          note: "Aquifer dynamics, groundwater flow, and sustainability.",
        },
        {
          name: "Field Measurement",
          level: "Familiar With",
          note: "Compass navigation, strike/dip, and outcrop logging.",
        },
        {
          name: "GIS & Remote Sensing",
          level: "Learning",
          note: "DEM terrain modeling and spatial geological mapping.",
        },
      ],
    },
    {
      category: "Tools & Practices",
      items: [
        {
          name: "VS Code & Dev Tooling",
          level: "Currently Using",
          note: "Primary editor for TypeScript and Next.js builds.",
        },
        {
          name: "Automated Testing (Vitest)",
          level: "Currently Using",
          note: "Unit and integration suites for APIs and schemas.",
        },
        {
          name: "Technical Documentation",
          level: "Currently Using",
          note: "Architecture notes, READMEs, and setup guides.",
        },
        {
          name: "Curriculum Structuring",
          level: "Currently Using",
          note: "Organizing academic resources in GeoMine Hub.",
        },
      ],
    },
  ],

  futureGoals: [
    {
      timeframe: "Near-Term",
      stage: "2nd-Year Studies & Web Foundations",
      title: "Undergraduate Studies & Core Web Stack",
      description:
        "Completing B.Sc. coursework while building practical Next.js and TypeScript projects.",
      keyDeliverables: [
        "Complete core coursework in structural geology, hydrogeology, and mineralogy.",
        "Expand GeoMine Resource Hub with tested features and documentation.",
        "Strengthen backend API design and database architecture skills.",
      ],
    },
    {
      timeframe: "Medium-Term",
      stage: "Full-Stack Engineering",
      title: "Production Full-Stack Products",
      description:
        "Shipping reliable web apps with solid authentication, deployments, and performance.",
      keyDeliverables: [
        "Master serverless APIs, auth flows, and caching patterns.",
        "Deploy practical tools solving everyday problems for students.",
        "Adopt CI workflows and cloud production monitoring.",
      ],
    },
    {
      timeframe: "Long-Term",
      stage: "Geoscience & Software",
      title: "Digital Earth Science Tools",
      description:
        "Combining geological training and software skills to build open geoscience tools.",
      keyDeliverables: [
        "Create open-source resources for earth science education.",
        "Integrate geospatial datasets with clean web interfaces.",
        "Pursue graduate research and interdisciplinary collaborations.",
      ],
    },
  ],
  documentaryVideos: [
    {
      id: "video-001",
      youtubeId: "cykH_Rz42QI",
      title: "আপনার পায়ের নিচের মাটি একসময় অ্যান্টার্কটিকার বরফে ঢাকা ছিল!",
      description:
        "শুনতে সায়েন্স ফিকশন মনে হলেও এটা সত্যি। বাংলাদেশের মাটির নিচে তুষারযুগের হিমবাহের ছাপ লুকিয়ে আছে। ভিডিওতে দেখুন: বড়পুকুরিয়ার কয়লা, গ্লসপটেরিস ফসিল ও টিলাইটের প্রমাণ।",
      tags: ["Glacial Geology", "Gondwana", "Bangladesh", "Coal", "Fossil"],
    },
  ],
};
