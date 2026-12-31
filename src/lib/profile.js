// Facts taken from the CV. Keep the two in step.
// `detail` is the short version on the home page; `points` is the full list on the resume page.
export const EXPERIENCE = [
  {
    role: "Software Engineer",
    place: "Logibells Technology Limited",
    when: "Jan 2026 to present",
    detail: "Payroll and payslip systems in C#, Blazor and n8n, self-hosted team messaging, and ERP documentation.",
    points: [
      "Completed the National Youth Service Corps (NYSC) service year at Logibells and continued in the same role afterwards.",
      "Built and deployed a Blazor-based legislative payroll system using C#, handling payroll computation, role management and report generation.",
      "Built an automated payslip generation system twice, in C# and in n8n, and compared them on scalability and maintainability.",
      "Configured and deployed an Ejabberd XMPP chat server, integrated with the Gajim client via the Ejabberd REST API.",
      "Set up and self-hosted a Zulip team messaging platform using Docker.",
      "Authored technical documentation for an ERP system using VitePress.",
    ],
  },
  {
    role: "AI Automation Engineer",
    place: "Independent / Freelance",
    when: "Jul 2025 to present",
    detail: "20+ end-to-end AI automation systems using n8n, Gemini 2.5 Flash, OpenAI APIs and Google Workspace.",
    points: [
      "Designed and built 20+ end-to-end AI automation systems using n8n, Gemini 2.5 Flash, OpenAI APIs and Google Workspace.",
      "Built a memory-driven AI customer agent using a Supabase vector store (RAG) for persistent customer history and personalised responses.",
      "Built a 4-stage AI hiring pipeline where Gemini scores candidates at each stage, and a multi-agent CV optimizer that produces a tailored CV, ATS score and cover letter.",
      "Built an AI medical document processing system that reads, files and routes referrals, lab results and prescriptions and flags urgent results.",
      "Built an AI contract and invoice processing system that extracts payment terms and renewal clauses and syncs alerts to Drive and Calendar.",
      "Built a lead scoring workflow (0–100, Hot/Warm/Cold) that auto-books viewings into Google Calendar and sends personalised AI follow-up emails.",
      "Built e-commerce order management with a React/Tailwind frontend connected to n8n for stock checks and Telegram alerts.",
      "Built an AI incident response agent and a two-strategy RAG system, each implemented in both Blazor and n8n.",
    ],
  },
  {
    role: "Backend AI Engineering Intern (Remote)",
    place: "FlyRank Corp. (FlyRank.ai)",
    when: "Jul to Sep 2026",
    detail: "CRUD API, database, Docker, authentication and web scraper work, with a capstone on image relevance and auto-tagging.",
    points: [
      "Completed the remote, task-based internship programme (1 July to 6 September 2026) and received a certificate of completion.",
      "Delivered a CRUD API, database connection, Docker containerisation, authentication (login and route protection) and a web scraper.",
      "Capstone project: Image Relevance & Auto-Tagging, approved by the programme mentor.",
    ],
  },
  {
    role: "IT Support & Systems Administration Intern",
    place: "Securities and Exchange Commission",
    when: "Jul to Sep 2023, Apr to Sep 2024",
    detail: "Software and network administration, Oracle account support, and Odoo ERP setup with Docker for training and testing.",
    points: [
      "Supported software applications and network administration across the organisation; handled Oracle account creation, login resets and access troubleshooting.",
      "Installed and configured Odoo ERP using Docker containers (training and test environment); set up developer environments using VS Code.",
      "Entered legal case data in Google Sheets and synced employee data to the SEC server; provided user support (printers, Zoom, MS Office).",
    ],
  },
  {
    role: "Hardware Maintenance & Troubleshooting Intern",
    place: "Allied Computer Ltd",
    when: "Aug to Nov 2022",
    detail: "Technical support for company software and hardware systems.",
    points: ["Provided technical support for company software and hardware systems; resolved end-user issues efficiently."],
  },
];

export const EDUCATION = [
  "B.Eng. Computer Engineering, Veritas University, Abuja (Oct 2020 to Jul 2025). GPA 4.20 / 5.00, Second Class Honours (Upper Division).",
  "Thesis: Design and Construction of a Smart HVAC System for Adaptive Temperature Control in a Classroom.",
  "Relevant coursework: Embedded Systems, Computer Architecture, Digital Electronics, Control Systems, IoT, AI & Machine Learning, Data Communication & Networks, C/C++, Power Electronics, Software Engineering.",
  "Cisco CyberOps Certificate, Cisco Networking Academy (Mar to Jun 2024).",
  "West African Senior School Certificate (WASSCE), St. Aloysius Secondary School, Abuja (2020). Eight subjects passed, including Mathematics (B2), English (B3) and Physics (B3).",
];

export const SKILLS = [
  ["Languages", "C#, C/C++, JavaScript, HTML, CSS, SQL"],
  ["AI and automation", "n8n, Gemini API, OpenAI API, Anthropic/Claude API, LLM integration, RAG, AI agents, prompt engineering"],
  ["Frameworks and tools", "Blazor, React, Tailwind CSS, REST APIs, VitePress, Figma, Lovable"],
  ["Databases", "PostgreSQL, MongoDB, Supabase, Google Sheets"],
  ["Infrastructure", "Docker, Ejabberd (XMPP), Zulip, VS Code, Git, GitHub"],
  ["Platforms and APIs", "Google Workspace (Gmail, Calendar, Drive, Sheets, Forms), Telegram API"],
  ["Embedded", "Arduino Nano, ESP32, ESP32-CAM, Proteus"],
];
