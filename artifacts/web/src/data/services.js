// Service catalog. Headless-ready: maps to a future "Services" CPT / API.
// Each service drives both the /services index and /services/[slug] route.

export const services = [
  {
    slug: "it-support",
    title: "IT Support",
    icon: "support",
    excerpt:
      "IT support services act as your knight in shining armor against the digital dragons of the modern world. Whether you are a small business or a growing enterprise, our specialists keep your systems running.",
    overview:
      "Our IT Support teams keep your technology running smoothly so your business never skips a beat. From help-desk and troubleshooting to infrastructure monitoring, HLX provides reliable, around-the-clock technical expertise that scales with you.",
    highlights: [
      "Tier 1–3 help desk and end-user support",
      "Network, server, and infrastructure monitoring",
      "Software installation, updates, and patch management",
      "Proactive issue resolution with zero downtime focus",
    ],
  },
  {
    slug: "call-center-solutions",
    title: "Call Centre Solutions",
    icon: "headset",
    excerpt:
      "In the business realm, successful communication serves as the foundation for satisfied customers and a strong brand reputation. Our call centre teams deliver exactly that.",
    overview:
      "Deliver exceptional customer experiences with HLX call centre professionals. Our trained agents handle inbound and outbound communication with empathy and efficiency, protecting your brand reputation around the clock.",
    highlights: [
      "Inbound and outbound voice support",
      "Multichannel chat and email handling",
      "Lead qualification and appointment setting",
      "Multilingual coverage across time zones",
    ],
  },
  {
    slug: "schedulers",
    title: "Schedulers",
    icon: "calendar",
    excerpt:
      "In the dynamic landscape of modern business, both effective and efficient scheduling plays a pivotal role in maintaining smooth operations and satisfied clients.",
    overview:
      "HLX Schedulers keep your calendar, appointments, and resources perfectly coordinated. We reduce no-shows, optimize utilization, and ensure your teams and clients are always aligned.",
    highlights: [
      "Appointment and resource scheduling",
      "Calendar management and conflict resolution",
      "Automated reminders to reduce no-shows",
      "Real-time coordination across departments",
    ],
  },
  {
    slug: "virtual-medical-assistants",
    title: "Virtual Medical Assistants",
    icon: "medical",
    excerpt:
      "Administrative efficiency is crucial in healthcare. We are proud to offer top-quality Virtual Medical Assistants who streamline your practice operations.",
    overview:
      "Our HIPAA-aware Virtual Medical Assistants take administrative weight off your clinical staff — handling documentation, patient coordination, and front-office tasks so providers can focus on care.",
    highlights: [
      "Patient scheduling and follow-up coordination",
      "Electronic health record (EHR) documentation",
      "Insurance verification and prior authorizations",
      "HIPAA-compliant administrative workflows",
    ],
  },
  {
    slug: "clinical-informatics-support-staff",
    title: "Clinical Informatics Support Staff",
    icon: "data",
    excerpt:
      "Adequate management of technological systems is essential in providing high-quality treatment. Our clinical informatics specialists bridge healthcare and technology.",
    overview:
      "HLX Clinical Informatics Support Staff manage the systems that power modern healthcare. We optimize EHR platforms, safeguard data integrity, and support clinicians in delivering technology-enabled care.",
    highlights: [
      "EHR/EMR configuration and optimization",
      "Clinical data integrity and reporting",
      "System training and end-user enablement",
      "Workflow and interoperability support",
    ],
  },
  {
    slug: "onboarding-and-training-specialists",
    title: "Onboarding and Training Specialists",
    icon: "training",
    excerpt:
      "Successfully integrating new hires into your organization is of the utmost importance in the competitive market. Our specialists make onboarding seamless.",
    overview:
      "Turn new hires into productive team members faster. HLX Onboarding and Training Specialists design tailored programs that accelerate ramp-up, boost retention, and standardize excellence across your teams.",
    highlights: [
      "Custom onboarding program design",
      "Training material and documentation creation",
      "Live and asynchronous training delivery",
      "Performance tracking and continuous improvement",
    ],
  },
  {
    slug: "virtual-assistant-services",
    title: "Virtual Assistant Services",
    icon: "assistant",
    excerpt:
      "We offer top-tier Virtual Assistant Services to clients worldwide. Our highly educated virtual assistants are capable of handling a broad range of tasks.",
    overview:
      "Reclaim your time with HLX Virtual Assistants. Our highly educated professionals manage administrative, operational, and research tasks with precision — so you can focus on growth.",
    highlights: [
      "Inbox, calendar, and travel management",
      "Data entry, research, and reporting",
      "Document preparation and CRM upkeep",
      "Project and task coordination",
    ],
  },
  {
    slug: "virtual-executive-assistants",
    title: "Virtual Executive Assistants",
    icon: "executive",
    excerpt:
      "Free up your time, unlock your potential. HLX Virtual Executive Assistants empower executives to operate at their highest level.",
    overview:
      "HLX Virtual Executive Assistants are trusted right hands for busy leaders. They manage complex calendars, communications, and priorities with discretion, giving executives back their most valuable asset — time.",
    highlights: [
      "Complex calendar and priority management",
      "Confidential communications handling",
      "Meeting preparation and follow-up",
      "Stakeholder and vendor coordination",
    ],
  },
  {
    slug: "healthcare-data-entry-operator",
    title: "Healthcare Data Entry Operator",
    icon: "data",
    excerpt:
      "One of our premier services offered to clients worldwide is our expert team of Healthcare Data Entry Operators, ensuring accurate and secure records.",
    overview:
      "Accurate records are the backbone of quality care. HLX Healthcare Data Entry Operators handle high-volume medical data with speed, precision, and strict confidentiality.",
    highlights: [
      "Patient and claims data entry",
      "Medical records digitization",
      "Quality checks and error reduction",
      "Secure, HIPAA-aware data handling",
    ],
  },
  {
    slug: "credentialing-specialists",
    title: "Credentialing Specialists",
    icon: "shield",
    excerpt:
      "Experience the HLX Staffing difference — your singular source for specialized staffing solutions. Our credentialing specialists keep your providers compliant.",
    overview:
      "Keep your providers compliant and revenue flowing. HLX Credentialing Specialists manage the end-to-end credentialing and re-credentialing process with payers and institutions accurately and on time.",
    highlights: [
      "Provider enrollment and re-credentialing",
      "Payer application management",
      "License and certification tracking",
      "Compliance and expiration monitoring",
    ],
  },
  {
    slug: "accounting-and-bookkeeping",
    title: "Accounting and Bookkeeping",
    icon: "accounting",
    excerpt:
      "At HLX Staffing, we specialize in providing comprehensive worldwide staffing solutions, including expert accounting and bookkeeping professionals.",
    overview:
      "Keep your finances accurate and audit-ready. HLX Accounting and Bookkeeping professionals manage your day-to-day records, reconciliations, and reporting so you always know where your business stands.",
    highlights: [
      "Accounts payable and receivable",
      "Bank and account reconciliations",
      "Financial reporting and bookkeeping",
      "Payroll support and month-end close",
    ],
  },
];

export const getServiceBySlug = (slug) =>
  services.find((service) => service.slug === slug);
