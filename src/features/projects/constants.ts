import { Project } from "./types";

export const PROJECTS: Project[] = [
  /* ================================================================
   * PROJECT 1: MTTQ WEBPORTAL
   * ================================================================ */
  {
    slug: "mttq-webportal",

    title: "MTTQ HCM Webportal",
    type: "Government Digital Communication Platform",
    domain: "Public Sector / E-Government / Citizen Engagement",
    duration: "2025",
    teamSize: 8,

    shortDescription:
      "Building a centralized web portal for the Vietnam Fatherland Front Committee of Ho Chi Minh City (MTTQ HCM) to serve public communication, document management, and citizen engagement following the transition to a 2-tier local governance model.",

    longDescription:
      "Following Ho Chi Minh City's implementation of the 2-tier local governance model, the organizational structure of MTTQ HCM underwent a fundamental restructuring — streamlining from 3 administrative levels down to 2. This project focused on building a unified digital ecosystem comprising a public-facing Webportal and an internal Admin Portal. It standardizes workflows for content creation, multi-level approval, document management, and citizen grievance/feedback handling. The platform aims to increase information transparency and enhance digital governance capabilities across the entire MTTQ system.",

    heroImage: "/images/mttq/mttq-webportal.png",

    tags: [
      "Business Analysis",
      "Use Case Modeling",
      "BPMN 2.0",
      "E-Government",
      "CMS Workflow",
      "RBAC",
      "SRS",
      "UX/UI Design",
    ],

    tools: ["Figma", "Draw.io", "Microsoft Word", "Notion", "Jira"],

    metrics: {
      screens: 16,
      actors: 6,
      usecases: 24,
      features: 38,
    },

    context: {
      client: "Vietnam Fatherland Front Committee of Ho Chi Minh City (MTTQ HCM)",

      background:
        "Following HCMC's transition to a 2-tier governance model, the MTTQ organizational structure was restructured from 3 levels down to 2 levels (City and Ward/Commune/Special Zone). This shift created an urgent need for a unified digital platform to connect and operate the entire system of communication, content administration, and citizen interaction.",

      problem: [
        "Organizational restructuring under the 2-tier governance model rendered legacy internal workflows obsolete.",
        "Operational data and information were scattered across multiple disjointed communication channels and systems.",
        "Content drafting, review, and publishing processes were manual, lacking standardization and transparency.",
        "Citizens lacked a centralized portal to look up official information and submit feedback or grievances.",
        "Management of regulatory guidelines and official documents was decentralized, making retrieval difficult.",
        "Lack of a role-based access control system tailored to specific functions and departments/units.",
      ],

      objectives: [
        "Build a centralized web portal to serve public communication and official announcements.",
        "Standardize the multi-level content approval workflow based on Role-Based Access Control (RBAC).",
        "Digitize the regulatory guidelines management system and document archives.",
        "Establish an official channel to receive and process citizen feedback and petitions.",
        "Improve monitoring and reporting efficiency through an internal dashboard.",
        "Integrate seamlessly with the Digital Social Welfare App and the Paperless Meeting System.",
      ],
    },

    role: {
      responsibilities: [
        "Conducted business analysis and requirements elicitation from 5+ stakeholder groups at MTTQ HCM.",
        "Analyzed AS-IS processes and designed TO-BE workflows for core operational streams.",
        "Modeled business processes using BPMN 2.0 (including content publishing, multi-level approval, document management, and grievance handling).",
        "Developed Use Case Diagrams and detailed specifications for 6 distinct actor groups.",
        "Designed UI/UX wireframes and interactive prototypes on Figma (45+ screens).",
        "Authored the Software Requirement Specification (SRS) document, Business Rules, and role-mapping matrices.",
        "Collaborated closely with development and QA/QC teams during implementation and User Acceptance Testing (UAT).",
        "Constructed a detailed feature list (38 features, categorized by technical complexity).",
      ],

      stakeholders: [
        "MTTQ HCMC Leadership",
        "Heads of Specialized Departments",
        "Content Editors / Content Creators",
        "Ward/Commune/Special Zone Operations Officers",
        "System Administrators",
        "Citizens / Public Users",
        "Software Development Team (SPT)",
        "QA/QC Team",
      ],
    },

    process: {
      steps: [
        {
          name: "Survey & Elicitation",
          description:
            "Conducted interviews and organized workshops with various MTTQ departments to capture digital transformation requirements post-restructuring.",
          output: [
            "Stakeholder Matrix",
            "Functional & Non-functional Requirements List",
            "Pain Points Report",
          ],
        },
        {
          name: "Business Process Analysis",
          description:
            "Mapped AS-IS flows, analyzed bottlenecks, and designed TO-BE workflows for content publishing, approval, document management, citizen feedback, and working schedules.",
          output: [
            "AS-IS BPMN Diagrams",
            "TO-BE BPMN Diagrams",
            "Workflow Governance Models",
          ],
          artifacts: ["bpmn"],
        },
        {
          name: "Use Case Modeling",
          description:
            "Identified 6 actor groups, defined role hierarchies across administrative units, and modeled all actor-system interactions.",
          output: [
            "Use Case Diagrams",
            "Actor Interaction Mapping",
            "Permission Matrix (RBAC)",
          ],
          artifacts: ["usecases"],
        },
        {
          name: "UX/UI Design",
          description:
            "Designed interfaces for both the public Webportal and the internal Admin Portal, ensuring a seamless user experience for both citizens and government officers.",
          output: [
            "Interactive Figma Prototypes",
            "Responsive UI Screens (45+)",
            "Admin Dashboard Mockups",
          ],
          artifacts: ["ui"],
        },
        {
          name: "Documentation & Sign-off",
          description:
            "Finalized the SRS, Business Rules, and user manuals; supported UAT and provided system training for operations officers.",
          output: [
            "Software Requirement Specification (SRS)",
            "Detailed Feature List Matrix",
            "User Acceptance Testing (UAT) Documents",
          ],
          artifacts: ["documents"],
        },
      ],
    },

    artifacts: {
      bpmn: {
        title: "Business Process Modeling (BPMN 2.0)",
        images: ["/images/mttq/bpmn-1.png", "/images/mttq/bpmn-2.png"],
        description:
          "Standardized business processes for the MTTQ Webportal using BPMN 2.0: content publishing, multi-stage approval, document management, and citizen feedback processing.",
      },
      usecases: {
        title: "System Use Case Modeling",
        images: [
          "/images/mttq/usecaseCitizen.png",
          "/images/mttq/usecaseManagerOfSocialDepartment.png",
        ],
        description:
          "Modeled system interactions for 6 actor groups (Citizen, Content Editor, Leader, Ward Officer, Admin, MTTQ Manager) with granular permissions mapped by unit and function.",
      },
      ui: {
        title: "UX/UI Mockups – Webportal & Admin Portal",
        externalLink:
          "https://www.figma.com/proto/KRVoIxo458442ipBinVc9E?node-id=0-1&fuid=1231235712909224524&prev-plan-id=1304626075028268898&prev-plan-type=team&prev-selected-view=recentsAndSharing&prev-tab=recently-viewed",
        images: ["/images/mttq/ui-1.png", "/images/mttq/ui-2.png"],
        description:
          "Designed responsive user interfaces for both the public Webportal (Home, News, Documents, Feedback, Work Calendar) and the internal Admin Portal (Content Management, RBAC Management, KPI Reports).",
      },
      documents: {
        title: "SRS & Feature List Matrix",
        files: ["/docs/mttq-srs.pdf", "/docs/mttq-feature-list.pdf"],
        description:
          "Software Requirement Specification (SRS) document, list of 38 features classified by complexity (Low / Medium / High), Business Rules, and operations user manuals for civil servants.",
      },
    },

    outcome: {
      impact: [
        "Standardized multi-level content drafting and approval workflows across the entire MTTQ HCMC system.",
        "Digitized the entire regulatory document management workflow, completely replacing manual paper-based filing.",
        "Provided citizens with a unified, trusted channel to access official information and submit direct feedback digitally.",
        "Integrated the working calendar with the Paperless Meeting System, minimizing redundant manual data entry.",
        "Implemented an RBAC system that ensures data security and content control across different administrative levels.",
      ],
      businessValue: [
        "Delivered a digital platform that fulfills HCMC's digital transformation directives under the new 2-tier governance model.",
        "Enhanced information transparency and accountability in internal public administration.",
        "Designed an open architecture capable of scaling and integrating with other E-Government systems.",
        "Elevated digital competencies for MTTQ officials at both municipal and grassroots levels.",
      ],
      highlights: [
        { label: "Features Implemented", value: 38 },
        { label: "Use Cases Modeled", value: 24 },
        { label: "Design Screens", value: 45 },
        { label: "System Actors", value: 6 },
      ],
    },
  },

  /* ================================================================
   * PROJECT 2: AN SINH XÃ HỘI APP
   * ================================================================ */
  {
    slug: "digital-transformation-public",

    title: "MTTQ HCM Social Welfare App",
    type: "Public Sector Mobile & Web Application",
    domain: "Public Services / Social Welfare / Civic Tech",
    duration: "2025",
    teamSize: 8,

    shortDescription:
      "Developing a Digital Social Welfare platform for MTTQ HCMC — transparently connecting the fundraising, distribution, and support tracking pipeline to foster a 'Civilized – Modern – Sentimental' City.",

    longDescription:
      "Through social welfare programs, the city aims to provide timely essential support, healthcare, improved living conditions, and a comprehensive safety net for citizens. The Digital Social Welfare platform transparently tracks the donation-to-distribution lifecycle while creating an ecosystem for individuals and organizations to contribute to community causes. The project includes a mobile application for citizens and an internal Web Admin Portal, fully integrated into the broader digital ecosystem of MTTQ HCMC.",

    heroImage: "/images/digital/asxh.png",

    tags: [
      "SRS",
      "BPMN 2.0",
      "Use Case Modeling",
      "UX/UI Design",
      "Mobile App",
      "Social Welfare",
      "Civic Tech",
    ],

    tools: ["Figma", "Draw.io", "Microsoft Word", "Notion"],

    metrics: {
      screens: 45,
      actors: 6,
      usecases: 18,
      modules: 11,
    },

    context: {
      client: "Vietnam Fatherland Front Committee of Ho Chi Minh City (MTTQ HCM)",

      background:
        "MTTQ HCMC's social welfare activities previously relied heavily on manual, paper-based processes spread across fragmented channels. This created challenges in auditing, transparency, and matching donors with beneficiaries. The City targeted a civic tech solution to streamline the entire welfare lifecycle — from fundraising and allocation tracking to impact reporting.",

      problem: [
        "The fundraising, receipt, and distribution pipeline was entirely manual, lacking an automated audit trail.",
        "Citizens had no online channel to apply for welfare or relief aid, requiring physical visits to government offices.",
        "Lack of real-time transparency in reporting donation statistics and actual aid distribution to the public.",
        "No centralized platform to directly connect philanthropic donors with specific funds or relief campaigns.",
        "Civil servants processed support applications manually, resulting in delays and data entry errors.",
        "Lack of internal statistical and reporting tools to support strategic resource allocation.",
      ],

      objectives: [
        "Build a Mobile App for citizens to support funds, register for relief aid, and track application status.",
        "Develop a Web Admin Portal for activity management, application review, account management, and analytics.",
        "Digitize the end-to-end welfare application workflow from submission through multi-level approval to handover.",
        "Ensure full transparency of donation data and allocations via a public-facing statistical dashboard.",
        "Establish a multi-directional bridge between donors, MTTQ coordinators, and beneficiaries.",
        "Integrate national digital identity authentication via the VNeID system.",
      ],
    },

    role: {
      responsibilities: [
        "Analyzed business processes and gathered requirements from the Social Affairs Department and technical teams.",
        "Modeled BPMN 2.0 workflows for core streams: fund donations, aid applications, and multi-stage approvals.",
        "Developed Use Case Diagrams and structured granular functional specifications for 6 actor groups.",
        "Designed UI/UX for the Android Mobile App and Web Admin Portal (totaling 45+ screens).",
        "Authored the SRS and detailed User Manuals (Mobile App v1.3 and Web Admin v1.1).",
        "Facilitated UAT, organized system training sessions for government operators, and assisted in system handover.",
      ],

      stakeholders: [
        "Social Affairs Department – MTTQ HCMC",
        "Internal Operations Officers (Admins)",
        "HCMC Citizens / General Public",
        "Donors (Organizations & Individuals)",
        "Ward/Commune Units (Application Handlers)",
        "Software Development Team (SPT)",
      ],
    },

    process: {
      steps: [
        {
          name: "Survey & Elicitation",
          description:
            "Conducted workshops with the Social Affairs Department and operators to understand current welfare operations and identify core workflows for digitization.",
          output: [
            "Functional Requirement List",
            "User Journey Maps",
            "Stakeholder Matrix",
          ],
        },
        {
          name: "Business Process Analysis",
          description:
            "Analyzed AS-IS processes for donations, aid requests, and approvals; designed TO-BE flows to digitize the entire social welfare lifecycle.",
          output: [
            "AS-IS & TO-BE BPMN Diagrams",
            "Aid Application Flow (5 Lifecycle States)",
            "Donation Workflow (Cash / In-kind)",
          ],
          artifacts: ["bpmn"],
        },
        {
          name: "Functional Modeling",
          description:
            "Constructed Use Case Diagrams for 6 core actors: Citizen, Donor, Admin, Ward Officer, VNeID Authentication System, and Guest.",
          output: [
            "Use Case Diagrams",
            "Actor Role Matrix",
            "Feature Specifications",
          ],
          artifacts: ["usecases"],
        },
        {
          name: "UX/UI Design",
          description:
            "Designed an intuitive Android Mobile App optimized for diverse demographics alongside a comprehensive Web Admin Portal for data management.",
          output: [
            "Mobile App Mockups (Figma)",
            "Web Admin Portal Mockups",
            "Responsive UI Component Library",
          ],
          artifacts: ["ui"],
        },
        {
          name: "Documentation & Handover",
          description:
            "Drafted end-user guides (v1.3) and admin operations manuals (v1.1); orchestrated UAT testing cycles and real-world deployment training.",
          output: [
            "Social Welfare App User Manual v1.3",
            "Web Admin Portal Operations Guide v1.1",
            "SRS & System Business Rules",
          ],
          artifacts: ["documents"],
        },
      ],
    },

    artifacts: {
      bpmn: {
        title: "Business Process Modeling (BPMN 2.0)",
        images: [
          "/images/digital/bpmn-1.png",
          "/images/digital/bpmn-2.png",
        ],
        description:
          "Modeled donation lifecycles (Cash/In-kind), welfare application pipelines (5 states: Requested → Received → Forwarded → Processing → Completed), and comment moderation workflows.",
      },
      usecases: {
        title: "System Use Case Modeling",
        images: [
          "/images/digital/usecase-1.png",
          "/images/digital/usecase-2.png",
        ],
        description:
          "Modeled actor-system interactions across 6 distinct profiles: Citizen (donate, apply for aid, track files), Admin (manage campaigns, review requests, view reports), Ward Officer (local processing), and Guest (view public logs).",
      },
      ui: {
        title: "UX/UI Mockups – Mobile App & Web Admin",
        externalLink:
          "https://www.figma.com/proto/xBiRG5k0MRMofGhmGxY0Hb?node-id=0-1&fuid=1231235712909224524&prev-plan-id=1304626075028268898&prev-plan-type=team&prev-selected-view=recentsAndSharing&prev-tab=recently-viewed",
        description:
          "Android Mobile App: Home, Fund Donation, Welfare Application, Application Tracker, News/Events, Real-time Donation Analytics. Web Admin: KPI Dashboards, Content/Campaign/Account/Donation/Application Management Modules.",
      },
      documents: {
        title: "User Manuals & SRS Documentation",
        files: [
          "/docs/HDSD_ASXH_Ver1_3.pdf",
          "/docs/HDSD_WebASXH_Ver1_1.pdf",
        ],
        description:
          "Comprehensive user guides for citizens (35 pages, 11 modules) and administrative operators (24 pages, 11 management modules), including production system screenshots.",
      },
    },

    outcome: {
      impact: [
        "Ensured full auditable transparency across the welfare lifecycle: from campaign launch to allocation tracking and public reporting.",
        "Enabled citizens to file aid applications online and seamlessly track their application status in real-time.",
        "Centralized public support for 4 core municipal funds (Fund for the Poor, Fund for Homeland Seas and Islands, HCMC Social Welfare Fund, and Relief Fund).",
        "Implemented real-time donation tracking, reflecting total funds raised instantly on the public dashboard.",
        "Digitized administrative handling of aid applications, reducing processing turn-around time and minimizing compliance risks.",
      ],
      businessValue: [
        "Successfully delivered a civic tech infrastructure that accelerates HCMC's social welfare digital transformation agenda.",
        "Built an extensible core framework capable of rapidly onboarding new social security and crisis relief programs.",
        "Leveraged VNeID integration to provide safe, secure, and authenticated identity verification for aid recipients.",
      ],
      highlights: [
        { label: "System Modules", value: 11 },
        { label: "Design Screens", value: 45 },
        { label: "System Actors", value: 6 },
        { label: "Core Use Cases", value: 18 },
      ],
    },
  },

  /* ================================================================
   * PROJECT 3: SMART MEETING ASSISTANT
   * ================================================================ */
  {
    slug: "smart-meeting-assistant",

    title: "Smart Meeting Assistant",
    type: "AI-Powered Web Application",
    domain: "AI / NLP / Collaborative Productivity",
    duration: "2024",
    teamSize: 5,

    shortDescription:
      "An AI-powered web platform for automated meeting analysis — generating Meeting Outcome Memorandums (MOM), sentiment analytics, participant tracking, and post-meeting interaction via an AI Chatbot.",

    longDescription:
      "Smart Meeting Assistant is a Capstone project at RMIT University (collaborated with TMA Innovation), building a web platform designed to tackle inefficiencies in modern organizational meetings. Users upload meeting video/audio recordings, and the system automatically generates text transcripts (Speech-to-Text), runs sentiment analysis, tracks speaker participation, extracts action items, and summarizes the session into a structured MOM. An integrated LLM Chatbot allows users to converse with their meeting data post-session. Tech Stack: React (Frontend), NodeJS (Backend), Python/PyTorch (AI Engine), AWS (Cloud Infrastructure).",

    heroImage: "/images/smart-meeting/hero.webp",

    tags: [
      "AI / NLP",
      "LLM",
      "Speech-to-Text",
      "Sentiment Analysis",
      "React",
      "NodeJS",
      "Python",
      "AWS",
      "Capstone Project",
      "RMIT",
    ],

    tools: [
      "Figma",
      "React",
      "NodeJS",
      "Python",
      "PyTorch",
      "Hugging Face",
      "AWS (Lambda, RDS, S3)",
      "GitHub",
      "Jira",
      "Google Drive",
    ],

    metrics: {
      screens: 8,
      modules: 4,
      features: 7,
      actors: 1,
    },

    context: {
      client: "RMIT University × TMA Innovation (Capstone Project)",

      background:
        "In modern workplace environments, meetings are frequently inefficient due to the lack of dedicated analytical and documentation tools. While enterprise platforms like Microsoft Teams or Zoom offer baseline transcription, they incur heavy subscription fees and often lack targeted optimization for bilingual localized contexts (English & Vietnamese). This project delivers an automated, scalable solution tailored to address these efficiency gaps.",

      problem: [
        "Meetings frequently lack official documentation, leading to forgotten or untracked action items.",
        "Professionals waste significant time manually compiling Meeting Minutes after every session.",
        "Absence of sentiment indicators to track team alignment, engagement levels, or discussion friction.",
        "Difficult to map speaker contributions or objectively measure individual engagement within a meeting.",
        "Post-meeting, participants have no intuitive way to quickly query or cross-reference discussed topics.",
        "Existing commercial tools (e.g., Fireflies.ai, Avoma) lack robust Vietnamese localization and carry prohibitive costs.",
      ],

      objectives: [
        "Develop a responsive web application supporting media upload and automated MOM generation.",
        "Integrate a robust Speech-to-Text pipeline (via Hugging Face) optimizing for English and Vietnamese audio.",
        "Build a custom Sentiment Analysis engine tailored for corporate meeting contexts.",
        "Automate the extraction of critical decisions, action items, and assignment owners.",
        "Engineer an LLM-powered conversational Chatbot leveraging meeting transcripts as context.",
        "Deploy on AWS leveraging serverless components to ensure scalability and cost efficiency.",
      ],
    },

    role: {
      responsibilities: [
        "Served as Team Leader — managing a 5-member team using Agile/Scrum methodologies with 2-week sprint cycles.",
        "Acted as AI Developer — researching and configuring the Hugging Face Speech2Text pipeline for high-accuracy transcription.",
        "Worked as Frontend Developer — building the interface using React, Redux Toolkit, Material UI (MUI), and React Router.",
        "Acted as UX/UI Designer — designing all wireframes, typography, and interactive click-through prototypes on Figma.",
        "Served as Business Analyst — detailing system functional scopes, drafting progress technical reports, and delivering demos.",
        "Coordinated with Industry Supervisors from TMA Innovation for technical reviews and bi-weekly sprint demos.",
      ],

      stakeholders: [
        "Academic Supervisor: Dr. Sam Goundar (RMIT University)",
        "Industry Supervisors: Mr. Nghia Nguyen & Mr. Nguyen Tran (TMA Innovation)",
        "End Users: Professionals & Enterprise Teams seeking optimized meeting workflows",
        "Development Team: Code Crusaders (5 members)",
      ],
    },

    process: {
      steps: [
        {
          name: "Research & Proposal",
          description:
            "Analyzed market trends against products like Fireflies.ai, Avoma, and Otter; identified feature gaps and differentiation opportunities via localized bilingual LLM chatting.",
          output: [
            "Market Research Report",
            "Competitor Analysis Matrix",
            "Project Proposal Blueprint",
            "Validated Product Feature List",
          ],
        },
        {
          name: "System Design & Architecture",
          description:
            "Designed a 4-tier infrastructure stack (Frontend/Backend/AI Engine/Cloud), user authentication mechanisms, and the multimedia processing pipeline.",
          output: [
            "System Architecture Diagram",
            "User Authentication & OAuth Flow",
            "Core Media Processing Pipeline Flow",
            "Technology Stack Validation Document",
          ],
          artifacts: ["flow"],
        },
        {
          name: "UX/UI Prototyping",
          description:
            "Designed 8 core screens on Figma centered around a deep purple gradient aesthetic to provide a modern, premium workspace feel.",
          output: [
            "Figma Wireframes (8 High-Fidelity Screens)",
            "Click-through Interactive Prototype",
            "Unified Component Design System",
          ],
          artifacts: ["ui"],
        },
        {
          name: "AI Model Development",
          description:
            "Integrated the transcription pipeline, developed custom NLP layers for sentiment evaluation, and built a RAG-based LLM chatbot using transcript context.",
          output: [
            "Speech-to-Text Pipeline",
            "Custom Meeting Sentiment Classifier",
            "Context-Aware AI Chatbot Module",
            "Model Accuracy Validation Reports",
          ],
        },
        {
          name: "Full-stack Development & Deployment",
          description:
            "Executed full-stack engineering across 6 Agile sprints, integrated AI pipelines via secure endpoints, and deployed infrastructure using AWS Serverless architectures.",
          output: [
            "Production-Ready Web Application",
            "Comprehensive API Documentation",
            "AWS Cloud Infrastructure Deployment",
            "UAT Test Logs & Bug-Fix Manifests",
          ],
          artifacts: ["documents"],
        },
      ],
    },

    artifacts: {
      flow: {
        title: "System Architecture & Flow Diagrams",
        images: [
          "/images/smart-meeting/auth-flow.png",
          "/images/smart-meeting/system-flow.png",
          "/images/smart-meeting/stt-flow.png",
        ],
        description:
          "User Authentication Flow (Registration/Login/Google OAuth), System Overview Flow (Upload → Process → MOM Generation → AI Chat), and Speech-to-Text Pipeline (Audio Capture → Pre-processing → Feature Extraction → Recognition Model → NLP Post-processing).",
      },
      ui: {
        title: "UX/UI Mockups (Figma)",
        images: [
          "/images/smart-meeting/ui-landing.png",
          "/images/smart-meeting/ui-dashboard.png",
          "/images/smart-meeting/ui-upload.png",
          "/images/smart-meeting/ui-conversation.png",
        ],
        description:
          "8-screen high-fidelity Figma workspace using a modern deep purple scheme: Landing Page (with testimonials), Sign In/Register, Project Grid Home, Feature Analytics Dashboard, Video Uploading State, AI Chat Conversation Interface, and Historical MOM Data Tables.",
      },
      documents: {
        title: "Capstone Comprehensive Progress Report",
        files: ["/docs/Capstone_Project_Progress_Report_Smart_Meeting_Assistant.pdf"],
        description:
          "36-page academic-grade project report consisting of: Problem Formulation, Literature Review & Market Analysis, Full Architectural Mapping, Sprint Timelines, and Team Engineering Reflections (RMIT University).",
      },
    },

    outcome: {
      impact: [
        "Fully automated the meeting documentation cycle, reducing time spent writing post-meeting logs by an average of 30-60 minutes per meeting.",
        "Delivered an interactive AI Chatbot that served as a defining differentiator against international market competitors.",
        "Provided seamless English-Vietnamese bilingual processing, opening market capabilities within local corporate ecosystems.",
        "Leveraged a robust AWS Serverless setup ensuring optimal scaling elasticities and keeping operational costs low.",
        "Successfully navigated enterprise-grade engineering sprints mentored directly by Industry Leads from TMA Innovation.",
      ],
      businessValue: [
        "Addressed real-world productivity bottlenecks faced by Vietnamese teams, which are currently neglected by global solutions.",
        "Created an adaptable SaaS architecture supporting flexible tier models (Free/Premium Subscriptions) for commercial monetization.",
        "Engineered an open codebase capable of onboarding live audio stream capturing and API hooks for Zoom or Teams.",
        "Awarded top marks and outstanding project recognition at RMIT University with excellent acclaim from industry examiners.",
      ],
      highlights: [
        { label: "AI Core Features", value: 7 },
        { label: "Designed Interfaces", value: 8 },
        { label: "Agile Sprint Cycles", value: 6 },
        { label: "Architecture Layers", value: 4 },
      ],
    },
  },
];