export interface NavLink {
  id: string;
  label: string;
}

export interface SkillGroup {
  title: string;
  icon: string;
  subtitle: string;
  items: { name: string; note?: string }[];
}

export interface AppHighlight {
  name: string;
  platform: string;
  testCases: string;
  defects: string;
  scope: string;
}

export interface ExperienceItem {
  period: string;
  status: string;
  role: string;
  company: string;
  location: string;
  highlights: string[];
  apps: AppHighlight[];
  technologies: string[];
}

export interface AcademicProject {
  id: string;
  title: string;
  category: string;
  purpose: string;
  whatITested: string;
  techStack: string[];
  link?: string;
}

export interface ApproachStep {
  step: number;
  title: string;
  description: string;
  artifacts: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  kind: 'Certification' | 'Activity';
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  score: string;
}

export interface QaTestCategory {
  id: string;
  title: string;
  specFile: string;
  description: string;
  assertions: string[];
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Esakkiraj S",
    role: "QA Engineer | Manual, Automation & API Testing",
    shortRole: "QA Engineer",
    tagline: "Break It Before Users Do.",
    valueLine:
      "Entry-level QA Engineer experienced in testing production Android, iOS, and web apps with manual rigor, Playwright + TypeScript, Appium + Java, and Postman API validation.",
    aboutParagraphs: [
      "I am an entry-level QA Engineer based in Chennai, Tamil Nadu, who completed a Quality Assurance internship at Vibexio Private Limited (Aug 2026 – Nov 2026).",
      "During the internship, I designed 10,000+ test cases with AI-assisted test design and reported 400+ defects across Android, iOS, and web applications, including Alan on the App Store and Google Play and the live Alan Bills billing app.",
      "Alongside manual testing, I automated web test flows using Playwright with TypeScript, executed Appium + Java scripts for mobile flows on real devices, and validated REST APIs in Postman with SQL data checks.",
      "I focus on writing reproducible defect reports, collaborating with developers to investigate failures, and running thorough retesting and regression cycles."
    ],
    email: "esakkirajraj2005@gmail.com",
    phone: "+91 82206 93770",
    phoneHref: "tel:+918220693770",
    linkedin: "https://www.linkedin.com/in/esakkiraj05",
    github: "https://github.com/Esakkiraj-05",
    qaLabGithubUrl: "https://github.com/Esakkiraj-05",
    portfolioUrl: "https://esakkiraj-portfolio.vercel.app",
    resumePath: "/esakkiraj_QA_resume.pdf",
    resumeFileName: "esakkiraj_QA_resume.pdf",
    location: "Chennai, Tamil Nadu",
    status: "Open to Work",
    availability: "Available for Entry-Level QA & Test Engineer Roles",
    heroChips: [
      "10,000+ test cases",
      "400+ defects",
      "2 production apps",
      "Android · iOS · Web",
    ],
    aboutHighlights: [
      { label: "Test Cases Designed", value: "10,000+", detail: "With AI-assisted test design" },
      { label: "Defects Reported", value: "400+", detail: "Across Android, iOS & Web" },
      { label: "Production Apps", value: "2 Apps", detail: "Alan & Alan Bills" },
      { label: "B.E. CSE CGPA", value: "7.9 / 10", detail: "TJ Institute of Technology" },
    ],
  },

  navLinks: [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "qa-lab", label: "QA Lab" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "approach", label: "QA Approach" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ] as NavLink[],

  themes: [
    { id: "midnight-orange", name: "Midnight Orange", color: "#F97316", bg: "#090D16" },
    { id: "ocean-blue", name: "Ocean Blue", color: "#38BDF8", bg: "#060E1A" },
    { id: "emerald", name: "Emerald QA", color: "#10B981", bg: "#04120F" },
    { id: "violet", name: "Cyber Violet", color: "#A855F7", bg: "#0B0717" },
    { id: "rose", name: "Neon Rose", color: "#F43F5E", bg: "#13070F" },
    { id: "light-mode", name: "Clean Light", color: "#0284C7", bg: "#F8FAFC" },
  ],

  skillGroups: [
    {
      title: "Manual Testing",
      icon: "ShieldCheck",
      subtitle: "Test design, coverage & defect lifecycle",
      items: [
        { name: "Test Strategy & Test Planning" },
        { name: "Test Scenarios & Test Case Design" },
        { name: "Boundary Value Analysis (BVA)" },
        { name: "Equivalence Partitioning" },
        { name: "Requirement Traceability Matrix (RTM)" },
        { name: "Defect Life Cycle & Retesting" },
        { name: "Functional, Smoke & Sanity Testing" },
        { name: "Regression, Integration & System Testing" },
        { name: "End-to-End, UI & Usability Testing" },
        { name: "Exploratory & Ad-hoc Testing" },
      ],
    },
    {
      title: "Test Automation",
      icon: "Terminal",
      subtitle: "Web E2E architecture & cross-browser runs",
      items: [
        { name: "Playwright" },
        { name: "TypeScript & JavaScript" },
        { name: "Page Object Model (POM)" },
        { name: "Fixtures, Locators & Assertions" },
        { name: "Playwright Test Runner & HTML Reports" },
        { name: "Chromium, Firefox & WebKit" },
        { name: "TestNG", note: "Learned (not used in internship)" },
      ],
    },
    {
      title: "API Testing",
      icon: "Network",
      subtitle: "REST validation & database checks",
      items: [
        { name: "Postman" },
        { name: "REST API Testing" },
        { name: "Collections & Environments" },
        { name: "Collection Runner" },
        { name: "Status Code & JSON Body Validation" },
        { name: "Positive & Negative API Cases" },
        { name: "SQL Data Verification" },
      ],
    },
    {
      title: "Mobile Testing",
      icon: "Smartphone",
      subtitle: "Real device Android & iOS verification",
      items: [
        { name: "Mobile Application Testing" },
        { name: "Appium (Java)" },
        { name: "Real Android & iOS Devices" },
        { name: "Mobile Locators & Assertions" },
        { name: "Taps & Text Input Automation" },
        { name: "Scroll & Swipe Gestures" },
      ],
    },
    {
      title: "Tools & Methodologies",
      icon: "Wrench",
      subtitle: "Defect tracking, VCS & AI-assisted workflows",
      items: [
        { name: "Jira" },
        { name: "Taiga" },
        { name: "Microsoft Planner" },
        { name: "Git & GitHub" },
        { name: "Agile, Scrum & Kanban" },
        { name: "SDLC & STLC" },
        { name: "Claude & GitHub Copilot" },
      ],
    },
  ] as SkillGroup[],

  qaLabCategories: [
    {
      id: "smoke",
      title: "Homepage Smoke",
      specFile: "tests/specs/smoke.spec.ts",
      description: "Verifies core hero identity, value line, highlight chips, main landmarks, and zero console/page errors.",
      assertions: ["Hero name, role & 4 verified chips visible", "Zero uncaught console or page errors", "Title & canonical SEO metadata present"],
    },
    {
      id: "navigation",
      title: "Navigation & Anchor Links",
      specFile: "tests/specs/navigation.spec.ts",
      description: "Verifies navbar links and hero CTA buttons scroll smoothly to matching section landmarks.",
      assertions: ["Navbar section anchors resolve to visible targets", "'View QA Lab' button scrolls to #qa-lab", "Mobile menu opens and navigates cleanly"],
    },
    {
      id: "external-links",
      title: "External Links Integrity",
      specFile: "tests/specs/links.spec.ts",
      description: "Checks LinkedIn, GitHub, email, and phone links for valid href attributes, target, and rel security.",
      assertions: ["LinkedIn & GitHub hrefs match verified URLs", "External links include rel='noopener noreferrer'", "mailto: and tel: contact links are properly formatted"],
    },
    {
      id: "resume",
      title: "Resume Download (No 404)",
      specFile: "tests/specs/resume.spec.ts",
      description: "Confirms every resume link points to esakkiraj_QA_resume.pdf and returns HTTP 200 with PDF content-type.",
      assertions: ["All resume download links target /esakkiraj_QA_resume.pdf", "HTTP GET returns 200 OK (no 404)", "Response payload is valid application/pdf"],
    },
    {
      id: "contact",
      title: "Contact Form Validation",
      specFile: "tests/specs/contact.spec.ts",
      description: "Tests positive submission, negative validation errors (empty/invalid email/short message), and honeypot behavior.",
      assertions: ["Negative: blocks empty submit & invalid email format", "Negative: rejects short message (< 10 chars)", "Positive: submits valid form & handles honeypot field"],
    },
    {
      id: "responsive",
      title: "Responsive Layout (Mobile & Desktop)",
      specFile: "tests/specs/responsive.spec.ts",
      description: "Asserts zero horizontal overflow across 320px, 375px mobile, and 1280px desktop viewports.",
      assertions: ["320px mobile width: no horizontal overflow", "375px mobile & 1280px desktop layout integrity", "Critical CTAs remain visible and clickable"],
    },
    {
      id: "accessibility",
      title: "Basic Accessibility",
      specFile: "tests/specs/accessibility.spec.ts",
      description: "Validates skip-to-content link, single H1 heading hierarchy, form labels, and image alt attributes.",
      assertions: ["Skip-to-content link targets #main-content", "Single <h1> and semantic landmarks present", "Inputs have accessible labels & images have alt text"],
    },
  ] as QaTestCategory[],

  experience: [
    {
      period: "Aug 2026 – Nov 2026",
      status: "Completed",
      role: "QA Intern",
      company: "Vibexio Private Limited",
      location: "Chennai, Tamil Nadu",
      highlights: [
        "Designed 10,000+ test cases (with AI-assisted test design) and reported 400+ defects across Android, iOS, and web applications.",
        "Automated web test flows with Playwright + TypeScript using the Page Object Model, fixtures, locators, assertions, Playwright Test runner, and HTML reports across Chromium, Firefox, and WebKit.",
        "Implemented and executed Appium + Java scripts for the Alan mobile app on real Android and iOS devices covering locators, taps, text input, scroll/swipe gestures, and assertions.",
        "Performed REST API testing in Postman using collections, environments, and the Collection Runner to validate status codes and JSON response bodies for positive and negative cases; verified data with SQL.",
        "Reported defects with full reproduction steps, investigated failures with developers, and performed retesting and regression testing in Jira, Taiga, and Microsoft Planner; used Claude and GitHub Copilot to speed up scripting.",
      ],
      apps: [
        {
          name: "Alan – Vehicle Marketplace App",
          platform: "App Store & Google Play",
          testCases: "7,000+ test cases",
          defects: "250+ defects",
          scope: "Tested OTP login and signup, buy/sell enquiries, and payment flows across mobile and web.",
        },
        {
          name: "Alan Bills – Billing Application",
          platform: "Live Production App",
          testCases: "3,000+ test cases",
          defects: "150+ defects",
          scope: "Tested invoice creation, tax and discount calculations, product and customer management, reports, and payment tracking.",
        },
      ],
      technologies: [
        "Playwright",
        "TypeScript",
        "Appium",
        "Java",
        "Postman",
        "REST API",
        "SQL",
        "Jira",
        "Taiga",
        "Microsoft Planner",
        "Claude",
        "GitHub Copilot",
      ],
    },
  ] as ExperienceItem[],

  academicProjects: [
    {
      id: "PROJ-01",
      title: "Real-Time Group Travel Tracking App",
      category: "Academic Project",
      purpose:
        "Web application enabling travel groups to share live locations, trigger SOS alerts, and coordinate safely during trips.",
      whatITested:
        "Performed functional and UI testing across live GPS tracking updates, SOS alert triggers, and Firebase Authentication flows.",
      techStack: ["React.js", "JavaScript", "Firebase", "HTML", "CSS"],
    },
    {
      id: "PROJ-02",
      title: "Uzhavar Sandhai – Smart Agriculture Marketplace",
      category: "Academic Project",
      purpose:
        "Farmer-to-consumer marketplace connecting local farmers directly with buyers using cloud-backed listings and user accounts.",
      whatITested:
        "Executed functional testing covering user authentication flows and cloud database read/write integration.",
      techStack: ["React.js", "JavaScript", "Firebase", "HTML", "CSS"],
    },
  ] as AcademicProject[],

  approachSteps: [
    {
      step: 1,
      title: "Understand requirements",
      description:
        "Analyze user stories, acceptance criteria, and business rules to clarify expected behavior and map coverage requirements.",
      artifacts: ["Requirement Traceability Matrix (RTM)", "Clarification Notes", "Scope Checklist"],
    },
    {
      step: 2,
      title: "Plan",
      description:
        "Define test strategy, prioritize critical user journeys and risk areas, and prepare test environments and test data.",
      artifacts: ["Test Strategy & Plan", "Positive / Negative Coverage Matrix", "Test Data Prep"],
    },
    {
      step: 3,
      title: "Design test cases",
      description:
        "Write clear, repeatable test scenarios and test cases applying boundary value analysis and equivalence partitioning.",
      artifacts: ["Structured Test Cases", "BVA & Equivalence Cases", "Regression Suite"],
    },
    {
      step: 4,
      title: "Execute & automate",
      description:
        "Run manual functional, UI, and exploratory tests across web and real mobile devices; automate web flows in Playwright, mobile flows in Appium, and APIs in Postman + SQL.",
      artifacts: ["Playwright POM Scripts", "Appium Java Scripts", "Postman Collections & SQL Checks"],
    },
    {
      step: 5,
      title: "Report & retest",
      description:
        "Log defects with complete reproduction steps in Jira, Taiga, or Microsoft Planner, investigate failures with developers, and perform retesting and regression verification.",
      artifacts: ["Reproducible Defect Tickets", "Retest Verification", "Regression Sign-off"],
    },
  ] as ApproachStep[],

  certifications: [
    {
      title: "Software Testing Course",
      issuer: "QSpiders Academy",
      kind: "Certification",
    },
    {
      title: "Introduction to Natural Language Processing",
      issuer: "GUVI",
      kind: "Certification",
    },
    {
      title: "AI Native Meetup",
      issuer: "Microsoft",
      kind: "Activity",
    },
    {
      title: "Volunteer, DevFest",
      issuer: "Google Developer Groups",
      kind: "Activity",
    },
  ] as CertificationItem[],

  education: [
    {
      period: "2022 – 2026",
      degree: "B.E. Computer Science and Engineering",
      institution: "TJ Institute of Technology, Chennai",
      score: "CGPA: 7.9 / 10",
    },
    {
      period: "2020 – 2022",
      degree: "Higher Secondary Certificate (HSC)",
      institution: "KSC Government Higher Secondary School, Tiruppur",
      score: "69%",
    },
    {
      period: "2019 – 2020",
      degree: "Secondary School Leaving Certificate (SSLC)",
      institution: "Government High School, S. Periyapalayam, Tiruppur",
      score: "82.2%",
    },
  ] as EducationItem[],
};
