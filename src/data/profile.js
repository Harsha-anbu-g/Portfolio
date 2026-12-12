/* Concordia calendar pages — each course deep-links to its entry via anchor id */
const GRAD_CSSE_COURSES =
  "https://www.concordia.ca/academics/graduate/calendar/current/gina-cody-school-of-engineering-and-computer-science-courses/computer-science-and-software-engineering-master-s-and-phd-courses.html";
const GRAD_ENCS_COURSES =
  "https://www.concordia.ca/academics/graduate/calendar/current/gina-cody-school-of-engineering-and-computer-science-courses/engineering-and-computer-science-courses.html";

/* Towinly's public surfaces. Declared once so the work-history entry and the
   project entry can never drift apart. The Instagram and LinkedIn URLs match
   the links in the product's own site footer. */
const TOWINLY_SITE = "https://www.towinly.com/";
const TOWINLY_INSTAGRAM = "https://www.instagram.com/towinly.trust/";
const TOWINLY_LINKEDIN = "https://www.linkedin.com/company/towinly/";

const profile = {
  name: "Harshavardhan Anbuchezhian Gowri",
  initials: "HG",
  photo: "/harsha-photo.webp",
  /* Rendered as the hero role line. The page <title> is set separately in index.html.
     founderOf adds "· Founder of <name>" with the name linked to the site. */
  title: "Software Engineer",
  founderOf: { name: "Towinly", url: TOWINLY_SITE },
  /* Shown in the hero as a second, smaller line under the title. */
  degree: "Master's in Applied Computer Science, Canada",
  headline:
    "Software Engineer building reliable and scalable web applications.",
  subtext:
    "I work across Java, Python, and React, building production-ready applications with clean architecture, strong fundamentals, and an AI-accelerated workflow built on Claude Code.",
  about: [
    "I am a Software Engineer who designs, builds, tests, and ships software, and I use AI tools to do it faster. I build REST APIs on PostgreSQL and SQL databases, deploy them to the cloud through CI/CD pipelines, and design them to scale, stay secure, recover from failure, and respond fast.",
    "I work across Java, Python, and TypeScript, and I hold a Master's in Applied Computer Science from Concordia University in Montreal, Canada.",
    "At Vosyn, I built backend services for ads, translation, and content checks, and moved ad serving into its own service with no downtime.",
    "At Ideal Corporate Services, I built backend systems for client projects. I designed the SQL schemas, built the REST APIs, wrote the tests, and traced production outages to their cause while on call.",
    "At Ernst & Young (EY), I wrote SQL Server queries on client datasets of over 10,000 rows for audit review.",
    "My most recent project is Towinly, a platform that connects older people with younger helpers nearby. I designed, built, and deployed it myself, with 129 REST endpoints and 2,493 automated tests.",
    "I like working on a team. On my last one I reviewed about 10 pull requests a week and took 2 interns and 1 new hire through their first production features.",
    "I use Claude Code and GitHub Copilot to speed up scaffolding, testing, and code review, and I read every line they write before it merges.",
    "If your team needs an engineer who can take a feature from design to production, send me a message.",
  ],

  contact: {
    email: "agharsha.anbu@gmail.com",
    phone: "+1 438-535-5782",
    linkedin: "https://www.linkedin.com/in/harsha-anbu-gowri",
    github: "https://github.com/Harsha-anbu-g",
    instagram: "https://www.instagram.com/harsha._.ag",
  },

  /* The skills the resume summary leads with. Skills.jsx renders these as the
     odd ones out among the full list, so a recruiter scanning for a stack
     finds it without reading all ~70 tags. */
  coreSkills: ["Java", "Python", "JavaScript", "TypeScript", "React Native", "PostgreSQL", "Claude Code"],

  skills: [
    {
      category: "Backend",
      items: [
        "Spring Boot",
        "Spring MVC",
        "Spring Data JPA",
        "Hibernate",
        "RESTful APIs",
        "GraphQL",
        "Microservices",
        "WebSocket",
        "Maven",
      ],
    },
    {
      category: "Databases & Messaging",
      items: [
        "PostgreSQL",
        "MySQL",
        "SQL Server",
        "Oracle",
        "Redis",
        "Apache Kafka",
        "Flyway",
        "JDBC",
      ],
    },
    {
      category: "Frontend",
      items: ["React", "React Native", "JavaScript", "TypeScript", "HTML", "CSS"],
    },
    {
      category: "AI & Tooling",
      items: [
        "Claude Code",
        "Claude Sub-Agents",
        "Model Context Protocol (MCP)",
        "Custom MCP Servers",
        "RAG & pgvector",
        "LLM Guardrails & Evals",
        "Agent2Agent (A2A)",
        "AI Skills & Plugins",
        "GitHub Copilot",
        "Prompt Engineering",
        "AI-Accelerated Development",
      ],
    },
    {
      category: "Cloud & DevOps",
      items: [
        "AWS (EC2, S3, IAM)",
        "GCP (Cloud Run)",
        "Azure",
        "Linux",
        "Docker",
        "Kubernetes",
        "Jenkins",
        "CI/CD Pipelines",
        "GitHub Actions",
        "Git/GitHub",
      ],
    },
    {
      category: "Security",
      items: [
        "OWASP Top 10",
        "OAuth2",
        "OpenID Connect (OIDC)",
        "Spring Security",
        "JWT",
        "RBAC",
        "SonarQube",
        "Snyk",
        "Secure Coding",
      ],
    },
    {
      category: "Practices",
      items: [
        "Agile/Scrum",
        "SDLC",
        "Design Patterns",
        "OOP Design",
        "Requirements Gathering",
        "Code Review",
        "Technical Documentation",
        "Production Troubleshooting",
        "Unit Testing (JUnit)",
        "Event-Driven Architecture",
      ],
    },
    {
      category: "Tools & Analytics",
      items: ["Figma", "Power BI", "Alteryx"],
    },
    {
      category: "Languages",
      items: [
        "Java",
        "Python",
        "Go",
        "Kotlin",
        "C#",
        "JavaScript",
        "TypeScript",
        "SQL",
        "Shell Scripting",
      ],
    },
  ],

  experience: [
    {
      role: "Founder and Software Engineer",
      company: "Towinly",
      // Von Restorff: the one entry that is his own product, marked as such.
      ownVenture: true,
      website: TOWINLY_SITE,
      instagram: TOWINLY_INSTAGRAM,
      linkedin: TOWINLY_LINKEDIN,
      location: "Canada",
      period: "Mar 2026 \u2013 Present",
      bullets: [
        // Resume bullets, word for word (the domain keeps its www, as everywhere on this site).
        "Built and deployed a full stack platform solo + AI, live at www.towinly.com on its own Spring Boot server and PostgreSQL database with 129 REST endpoints; pushed 895 commits to GitHub, demonstrating ownership from design to rollout.",
        "Shipped a React Native, Expo, and TypeScript iOS app to TestFlight with 57 screens, 1,445 Jest tests, and 415 commits; submitted it to the App Store, now under Apple review, demonstrating thorough testing and attention to quality.",
        "Cut 90 vulnerable dependency paths to 0 and grew the suite to 1,048 JUnit tests with SonarQube and Snyk in GitHub Actions, demonstrating high-quality code and CI/CD practice.",
        "Designed a custom AI-accelerated workflow using Claude Code with reusable skills, sub-agents, and custom MCP servers; automated scaffolding, JPA mapping and test generation across 20 modules, demonstrating AI awareness in software development.",
        // Portfolio extras. They add to the resume and must never contradict it.
        "Kept personal details like phone numbers hidden until both people agree, measured by a 7-stage mutual-consent Trust Ladder where each stage unlocks only on confirmation from both sides, by designing the trust scoring system behind it.",
        "Closed real holes in my own authentication before launch, measured by account lockout bypasses, user enumeration leaks, and gaps between demo accounts and real users all found and fixed, by securing the API with Spring Security, JWT, Google OAuth 2.0, and role-based access control.",
        "Cleared the dependency backlog without breaking the build, measured by 90 vulnerable dependency paths cut to 0 (6 critical, 46 high), by upgrading Spring Boot, the AWS SDK, and Twilio with no breaking changes.",
        "Put one backend behind two clients, measured by a React Native and Expo iOS app shipped to TestFlight next to a React 19 and TypeScript web client on Vercel, by reusing the Spring Boot API unchanged and deploying it on Railway.",
      ],
    },
    {
      role: "Backend Developer",
      company: "Vosyn",
      location: "Canada",
      period: "Apr 2026 – Sep 2026",
      bullets: [
        // Resume bullets, word for word.
        "Owned an ad-decision microservice end to end in Java and Spring Boot on Google Cloud Run; consumed Kafka campaign-change events to refresh the cache within 60 seconds.",
        "Built 6 to 9 REST endpoints in Java returning JSON from the ML team's translation models; partnered with ML engineers across a multi-country pod on each endpoint's design.",
        "Debugged a teammate's untested Java branch for a real-time watch-party feature at three privilege levels; closed 8 defects and restored a 126/126 suite from 6 never-failing tests.",
        "Shipped 20 or more pull requests through GitHub Actions CI/CD with lint and format checks on every push; built a Docker Compose stack that 3 or more teammates ran locally.",
        "Covered a frontend developer's absence by learning the codebase from handover notes; shipped 3 frontend tickets in 2 weeks and wrote up two fix options for the lead's decision.",
        // Portfolio extras. They add to the resume and must never contradict it.
        "Designed and shipped the translation request REST API, contract first, cutting server errors from 2.4% to 0.3%.",
        "Built a Kafka consumer for content checks with retries and a dead letter topic, cutting videos never checked from 1.5% to under 0.05%.",
        "Added a Redis cache to the ad-decision service to cut ad decision latency, with invalidation so a paused campaign stops showing.",
        "Moved ad serving out of the main backend into its own service with 0 minutes of downtime, and cut rollback from 30 minutes to under 5.",
        "Added a required column to a 3 million row PostgreSQL table with no downtime, using a batched backfill.",
        "Added a rate limit on translation requests, taking queue backups from 3 incidents in one quarter to 0 in the next.",
        "Rebuilt the GitHub Actions pipeline with caching and parallel tests, cutting the build from 18 minutes to 7.",
        "Reviewed about 10 pull requests a week and took 2 interns and 1 new hire through their first production features.",
      ],
    },
    {
      role: "Data Assurance Analyst",
      company: "Ernst & Young (EY)",
      website: "https://www.ey.com/en_in",
      location: "Chennai, India",
      period: "Dec 2023 – Feb 2024",
      bullets: [
        // Resume bullets, word for word. The old single bullet said 10 million rows,
        // which contradicted the resume, so it was replaced, not kept as an extra.
        "Flagged weekend postings, round amounts and manual entries for audit review across client datasets of over 10,000 rows, by writing and optimizing SQL Server queries for banks and financial-services clients.",
        "Assisted with communicating SQL findings to audit stakeholders across 2 to 3 client companies a day, usually answering questions the same day; documented every query and workflow for reuse.",
      ],
    },
    {
      role: "Software Developer (Java)",
      company: "Ideal Corporate Services",
      location: "Chennai, India",
      period: "Jan 2021 – Aug 2023",
      bullets: [
        // Resume bullets, word for word.
        "Built REST APIs in Java and Spring Boot exchanging JSON for 5 to 10 production sites over MySQL, PostgreSQL and Oracle; documented every API contract for outside callers.",
        "Built 5+ SOAP web services in Java that outside systems called to exchange records and verify statuses for a healthcare client; documented each contract for the calling teams.",
        "Led upgrades of 5 or more J2EE client applications on WebLogic to newer Java and framework versions; built and deployed their WAR and EAR packages and configured their data sources.",
        "Built client web front ends in JavaScript, HTML, CSS, jQuery and AJAX from client-approved designs across 5 or more production sites; wired each screen to the REST APIs behind it.",
        "Containerized an application with Docker and ran Jenkins test jobs before 2 to 4 monthly releases; wrote unit and integration tests and rolled back a broken release by runbook.",
        "Closed roughly 5 to 15 bug tickets a month at 2nd and 3rd level support; reviewed teammates' pull requests and onboarded a junior developer on shared code across client sites.",
        // Portfolio extras. They add to the resume and must never contradict it.
        "Built REST APIs and SQL schemas for client projects: an online shop, a scan centre booking system, a college fee portal, and a government portal.",
        "Designed slot booking for a scan centre so two people cannot take the same slot, taking double bookings from 9 a month to 0.",
        "Traced a site outage on call to one report query that held every database connection, fixed it, and wrote the post incident note.",
        "Found the cause of a Java service that froze during garbage collection and cut the pauses to 200 ms.",
        "Closed a security hole that let one user read another user's record, then added an ownership check and a test to all 14 calls.",
        "Wrote unit and integration tests for the booking rules, which caught 11 regressions before release over two quarters.",
        "Traced and fixed a broken merge before a release in 3 working days, after the app would not start.",
        "Wrote runbooks and API docs so Support could solve more problems without an engineer.",
      ],
    },
  ],

  projects: [
    {
      title: "Towinly: Connecting Older People With Younger Helpers",
      tech: ["React 19", "React Native", "Expo", "Spring Boot", "Apache Kafka", "PostgreSQL", "pgvector", "Redis", "JWT", "WebSocket", "Docker", "Claude Code", "MCP", "OpenAI"],
      bullets: [
        "Built Towinly, a platform that connects elderly people with younger helpers nearby. Trust grows in seven stages, and each stage unlocks more contact: messages first, then phone and video calls, then meeting in person.",
      ],
      // Owner call 2026-12-12: the portfolio shows the resume's Towinly numbers.
      // They are the true counts on origin/main of both repos on 2026-10-08
      // (895 + 415 commits, 129 endpoints, 1,048 + 1,445 tests; 57 screens counts
      // every route file under app/, layouts included). Migrations and indexes
      // are not on the resume and keep their 2026-12-04 counts.
      metrics: [
        { label: "Commits (Web + iOS)", value: "1,310" },
        { label: "REST Endpoints", value: "129" },
        { label: "Automated Tests", value: "2,493" },
        { label: "iOS Screens", value: "57" },
        { label: "Flyway Migrations", value: "65" },
        { label: "Database Indexes", value: "47" },
      ],
      metricsNote: "Built end to end: 895 commits on the web platform and 415 on the iOS app, April to October 2026.",
      github: "https://github.com/Harsha-anbu-g/Towinly",
      appGithub: "https://github.com/Harsha-anbu-g/Towinly-App",
      live: TOWINLY_SITE,
      instagram: TOWINLY_INSTAGRAM,
      linkedin: TOWINLY_LINKEDIN,
      video: "https://www.linkedin.com/posts/harsha-anbu-gowri_fullstackdeveloper-springboot-java-ugcPost-7481541368083918848-WYBQ/",
      /* The whole product explained on one page, six kinds of reader (/towinly/). */
      whyTowinly: {
        href: "/towinly/",
        title: "Why Towinly",
        sub: "The story, the people, every feature and the iPhone app, explained for whoever you are",
      },
      /* The AI case study, now the AI tab of the Why Towinly page. The featured
         block renders it as a link card beside the architecture and video cards. */
      aiCaseStudy: {
        href: "/towinly/#ai",
        title: "Everything AI in Towinly",
        sub: "The full case study: Ask AI, retrieval on pgvector, a 108-tool MCP server, agents and 11 tested safety layers",
      },
      image: "/towin.webp",
    },
    {
      title: "Quiz Studio — Role-Based Quiz Platform",
      tech: ["React", "Spring Boot", "Spring Security", "JWT", "PostgreSQL", "REST APIs"],
      bullets: [
        "Built Quiz Studio — a production-ready quiz platform with role-based access for Teachers and Students, using a React + Vite frontend and Spring Boot 3 backend, deployed live on Vercel and Railway.",
        "Secured all API endpoints with Spring Security and JWT, implementing a custom JwtAuthFilter, role-based access control (RBAC), and a guest login flow that issues scoped tokens without credentials.",
        "Designed a normalized PostgreSQL schema with a Many-to-Many quiz–question relationship and REST APIs for question CRUD and quiz management; a QuestionWrapper DTO strips correct answers from responses during exams.",
        "Implemented category and difficulty filtering for quiz generation with randomized question selection from PostgreSQL via Spring Data JPA.",
        "Covered backend with JUnit 5 and Mockito tests, enforced quality with a CI/CD pipeline via GitHub Actions, and configured environment-variable-driven DB connection for seamless local and production deployments.",
      ],
      github: "https://github.com/Harsha-anbu-g/Frontend-and-Backend-Quiz-App",
      live: "https://quiz-studio.vercel.app/",
      image: "/quiz.webp",
    },
    {
      title: "Face Recognition Application",
      tech: ["Python", "OpenCV", "Deep Learning", "Flask"],
      bullets: [
        "Built FaceVault — a real-time face recognition web app with dual AI model support: a custom CNN and InsightFace (ArcFace embeddings), switchable at runtime without restarting.",
        "Delivered live MJPEG camera feed with bounding boxes, confidence scores, and multi-frame consensus to reduce false positives.",
        "Implemented in-app face enrollment; InsightFace embedding index rebuilds automatically in the background with a live training status banner.",
        "Added SQLite-backed activity logging, CSV export, blur detection, and alignment guidance for production-quality reliability.",
      ],
      github: "https://github.com/Harsha-anbu-g/Face-Recognition-Application",
      live: null,
      image: "/facevault.webp",
    },
    {
      title: "Distributed Book Review Analytics with MPI & Docker",
      tech: ["Python", "MPI", "Docker", "Pandas"],
      bullets: [
        "Built a parallel analytics system to process ~3M book reviews across up to 10 Docker containers communicating over SSH via mpi4py.",
        "Implemented master–worker architecture: master splits row ranges and merges partial results; workers each read only their assigned CSV slice and compute local aggregates.",
        "Designed four map-reduce queries — count filtering, user analytics, and top-K ranking — with near-linear speedup on row-level queries (Q4: 148s → 79s with 10 processes).",
        "Orchestrated the cluster with Docker Compose using a shared volume; identified I/O bottlenecks as the limiting factor for vectorized Pandas queries.",
      ],
      github: "https://github.com/Harsha-anbu-g/docker-mpi",
      live: null,
      image: "/docker.webp",
    },
  ],

  education: [
    {
      degree: "Master's in Applied Computer Science",
      school: "Concordia University",
      website: "https://www.concordia.ca",
      location: "Montreal, Canada",
      period: "Jan 2025 – Aug 2026",
      detail: "GPA: 3.32/4",
    },
    {
      degree: "Bachelor's in Information Technology",
      school: "Coimbatore Institute of Technology",
      website: "https://www.cit.edu.in",
      location: "India",
      detail: "First Class with Distinction · GPA: 8.51/10",
    },
    {
      degree: "Higher Secondary — Maths & Computer Science",
      school: "Maharishi International Residential School",
      website: "https://www.maharishiirschennai.com/",
      location: "Kanchipuram, India",
      detail: "CBSE · FIITJEE-integrated program",
    },
  ],

  // Hick: no "Home" entry. The logo goes home, as visitors expect.
  navLinks: [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Coursework", href: "#coursework" },
    { label: "Beyond Code", href: "#beyond-code" },
    { label: "Contact", href: "#contact" },
  ],

  /* The one menu entry that leaves the page: the private Deep Work planner.
     Kept out of navLinks because those are in-page anchors the navbar tracks
     as you scroll, and this is a separate page. */
  deepWorkLink: { label: "Deep Work", href: "/deep-work/" },

  currentStatus: "Master's in Applied Computer Science, Concordia University, Montreal — completed 2026",

  coursework: [
    {
      semester: "Winter 2025",
      courses: [
        {
          name: "Program & Problem Solving",
          code: "COMP 6481",
          link: `${GRAD_CSSE_COURSES}#18726`,
          description:
            "Overview of programming, problem solving, widely-used data structures and the design of fundamental and advanced algorithms using object oriented programming: arrays, lists and iterators; sorting and searching; software testing; complexity analysis; recursion; trees, maps and hash tables; graphs and graph-based algorithms.",
        },
        {
          name: "Advanced Programming Practices",
          code: "SOEN 6441",
          link: `${GRAD_CSSE_COURSES}#16286`,
          description:
            "Problems of writing and managing code. Managing code complexity and quality through a programming process. Self-documenting code and documentation generation. Software configuration management. Best practices for writing unit tests. Advanced practices such as multi-threading concurrency, code reuse, and fault tolerance. A project is required.",
        },
        {
          name: "Software Project Management",
          code: "SOEN 6841",
          link: `${GRAD_CSSE_COURSES}#16295`,
          description:
            "Fundamental concepts of management activities and how they support software engineering: software development processes; quality considerations; activity planning; risk management; monitoring and control; maintenance and evolution; professional ethics and legal issues. A project is required.",
        },
      ],
    },
    {
      semester: "Summer 2025",
      courses: [
        {
          name: "Algorithm Design Techniques",
          code: "COMP 6651",
          link: `${GRAD_CSSE_COURSES}#16036`,
          description:
            "Empirical and theoretical measures of algorithm efficiency; optimization and combinatorial techniques including greedy algorithms, dynamic programming, branch-and-bound and graph network algorithms; amortized complexity analysis; string matching; NP-complete problems and approximate solutions; probabilistic algorithms. A project is required.",
        },
      ],
    },
    {
      semester: "Fall 2025",
      courses: [
        {
          name: "Distributed System Design",
          code: "COMP 6231",
          link: `${GRAD_CSSE_COURSES}#16018`,
          description:
            "Principles of distributed computing: scalability, transparency, concurrency, consistency, fault tolerance. Client-server interaction technologies: sockets, RPC, remote method invocation, web services. Distributed server design: process replication, high availability through active replication, coordination and agreement, transactions and concurrency control.",
        },
        {
          name: "Computer Networks & Protocols",
          code: "COMP 6461",
          link: `${GRAD_CSSE_COURSES}#16030`,
          description:
            "Direct link networks: encoding, framing, error detection, flow control. Packet switching and forwarding: bridges, switches. Internetworking: Internet Protocol, routing, addressing, IPv6, multicasting, mobile IP. End-to-end protocols: UDP, TCP. Network security concepts. Application-level protocols.",
        },
        {
          name: "Software Comprehension & Maintenance",
          code: "SOEN 6431",
          link: `${GRAD_CSSE_COURSES}#16285`,
          description:
            "Technical and managerial views of software comprehension and maintenance: cognitive models, software visualization, CASE tools, reverse engineering, static and dynamic source code analysis, software configuration management, and current research topics in software maintenance and program comprehension. A project is required.",
        },
      ],
    },
    {
      semester: "Winter 2026",
      courses: [
        {
          name: "Immersive Technologies",
          code: "COMP 6371",
          link: `${GRAD_CSSE_COURSES}#16026`,
          description:
            "Fundamentals of immersive technologies: history, case studies of interactive experiences, and the main challenges of the current state of the art. Basic principles of 3D graphics for creating virtual assets and environments, and concepts and technologies for interaction. A project provides hands-on experience designing immersive interactive experiences.",
        },
        {
          name: "Applied Artificial Intelligence",
          code: "COMP 6721",
          link: `${GRAD_CSSE_COURSES}#16039`,
          description:
            "Heuristic and adversarial searches for concrete applications. Automated reasoning, advanced knowledge representation and dealing with uncertainty for Artificial Intelligence applications. Autoencoders, recurrent neural networks and sequence-to-sequence models. A project is required.",
        },
        {
          name: "Human Computer Interaction",
          code: "SOEN 6751",
          link: `${GRAD_CSSE_COURSES}#16293`,
          description:
            "Introduction to human computer interaction. User-centered design process. User modelling. Task analysis. User interface design knowledge (principles, guidelines and patterns). User interface prototyping. User interface evaluation. A project is required.",
        },
      ],
    },
    {
      semester: "Summer 2026",
      courses: [
        {
          name: "Comparative Study of Programming Languages",
          code: "COMP 6411",
          link: `${GRAD_CSSE_COURSES}#16028`,
          description:
            "Comparison of several high-level programming languages with respect to application areas, design, efficiency, and ease of use. Programming paradigms such as functional, logical, and scripting. Static and dynamic typing. Compilation and interpretation. Advanced implementation techniques. A project is required.",
        },
        {
          name: "Ethics & Professionalism",
          code: "ENCS 6201",
          link: `${GRAD_ENCS_COURSES}#42066`,
          description:
            "The wide spectrum of roles and responsibilities that guide the professional practice of engineers: professionalism, the engineering code and ethical practice with special reference to Quebec and Canada, plus legal aspects such as intellectual property, occupational health and safety, contracts, and liability.",
        },
      ],
    },
  ],

  beyondCode: {
    reading: {
      intro:
        "I'm deeply interested in personal growth, focus, and systems thinking.",
      books: [
        // `current` marks the one being read now; BeyondCode shows it with a chip.
        { title: "Psycho-Cybernetics", author: "Maxwell Maltz", current: true },
        { title: "Atomic Habits", author: "James Clear" },
        { title: "Deep Work", author: "Cal Newport" },
        { title: "The Psychology of Money", author: "Morgan Housel" },
        {
          title: "How to Build a Billion Dollar App",
          author: "George Berkowski",
        },
        {
          title: "Bhagavad Gita As It Is",
          author: "A.C. Bhaktivedanta Swami Prabhupada",
        },
        { title: "Siddhartha", author: "Hermann Hesse" },
        { title: "Thirukkural", author: "Thiruvalluvar" },
      ],
      note: "These books influence how I approach discipline, consistency, long-term thinking, and building scalable systems.",
    },
    travel: {
      intro: "I enjoy travelling and exploring new cultures and environments.",
      places: {
        Canada: ["Vancouver", "Ottawa", "Toronto", "Quebec", "Montreal"],
        India: [
          "Kerala",
          "Delhi",
          "Manali",
          "Andaman and Nicobar Islands",
          "Tamil Nadu",
          "Karnataka",
        ],
      },
    },
    fitness: {
      intro: "I prioritize physical and mental fitness.",
      activities: [
        "Meditation",
        "Kirtan",
        "Yoga",
        "Stretching",
        "Jogging",
        "Strength training (gym)",
      ],
      note: "I believe physical discipline directly supports mental clarity and professional performance.",
    },
    sports: {
      items: ["Badminton", "Chess"],
      chessLink: "https://www.chess.com/member/Harsha_ag",
    },
    journaling: {
      note: "I regularly journal and track habits to stay consistent and self-aware.",
      images: ["/journal-tracker.webp"],
    },
    languages: [
      { name: "English", level: "Fluent" },
      { name: "Tamil", level: "Fluent" },
      { name: "Telugu", level: "Moderate" },
      { name: "Hindi", level: "Moderate" },
      { name: "French", level: "Learning" },
    ],
    funDetail: "Black coffee. Always.",
    contentCreation:
      "I also enjoy social media content creation — sharing travel, fitness, and student life along the way.",
  },

  certifications: [
    {
      name: "AWS Certified Developer – Associate",
      status: "completed",
      badge: "/aws-developer-associate.png",
    },
    { name: "Google Project Management Professional", status: "completed" },
    { name: "Google Data Analytics", status: "completed" },
    { name: "Google Cybersecurity Professional", status: "completed" },
  ],
};

export default profile;
