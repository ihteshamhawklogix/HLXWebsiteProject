// Industry catalog. Headless-ready: maps to a future "Industries" CPT / API.

export const industries = [
  {
    slug: "information-technology",
    title: "Information Technology",
    icon: "it",
    excerpt:
      "We empower businesses with top-notch IT talent from around the world, helping you build resilient, scalable technology teams.",
    overview:
      "Welcome to the Information Technology sector of HLX Staffing, where we empower businesses with top-notch IT talent from around the world. From support to specialized engineering roles, we help you scale technology teams without borders.",
    roles: [
      "IT Support & Help Desk",
      "System & Network Administrators",
      "Software & QA Engineers",
      "Cloud & DevOps Specialists",
    ],
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    icon: "medical",
    excerpt:
      "We are revolutionizing healthcare staffing strategies with our offshore remote and virtual staff services.",
    overview:
      "Welcome to the US Healthcare sector of HLX Staffing, where we are revolutionizing healthcare staffing strategies with our offshore remote/virtual staff services. We help providers reduce administrative burden while improving the quality of care.",
    roles: [
      "Virtual Medical Assistants",
      "Clinical Informatics Support",
      "Credentialing Specialists",
      "Healthcare Data Entry Operators",
    ],
  },
  {
    slug: "finance",
    title: "Finance",
    icon: "accounting",
    excerpt:
      "Your trusted partner in providing world-class offshore remote and virtual staffing services for finance teams.",
    overview:
      "Welcome to the Finance sector of HLX Staffing, your trusted partner in providing world-class offshore remote/virtual staffing services. We connect finance teams with detail-driven professionals who keep your books accurate and compliant.",
    roles: [
      "Accounting & Bookkeeping",
      "Accounts Payable / Receivable",
      "Financial Analysts",
      "Payroll Specialists",
    ],
  },
  {
    slug: "e-commerce",
    title: "E-Commerce",
    icon: "cart",
    excerpt:
      "We connect dynamic e-commerce businesses with exceptional offshore remote and virtual staff.",
    overview:
      "Welcome to the E-Commerce sector of HLX Staffing, where we connect dynamic e-commerce businesses with exceptional offshore remote/virtual staff. From storefront operations to customer support, we keep your online business moving.",
    roles: [
      "Store & Catalog Management",
      "Order Processing & Fulfillment Support",
      "Customer Support Agents",
      "Virtual Assistants",
    ],
  },
  {
    slug: "customer-service",
    title: "Customer Service",
    icon: "headset",
    excerpt:
      "Your one-stop solution for world-class offshore remote and virtual customer service staffing.",
    overview:
      "Welcome to the Customer Services sector of HLX Staffing, your one-stop solution for world-class offshore remote/virtual staffing services. We build customer support teams that protect your brand and delight your customers.",
    roles: [
      "Inbound & Outbound Agents",
      "Live Chat & Email Support",
      "Technical Support",
      "Customer Success Coordinators",
    ],
  },
  {
    slug: "logistics",
    title: "Logistics",
    icon: "truck",
    excerpt:
      "We streamline your operations through exceptional offshore remote and virtual staffing solutions for logistics and transportation.",
    overview:
      "Welcome to the Virtual Logistics and Transportation sector of HLX Staffing, where we streamline your operations through our exceptional offshore remote/virtual staffing solutions. Keep freight, dispatch, and coordination running 24/7.",
    roles: [
      "Dispatch & Coordination",
      "Freight & Load Management",
      "Track-and-Trace Support",
      "Logistics Data Entry",
    ],
  },
];

export const getIndustryBySlug = (slug) =>
  industries.find((industry) => industry.slug === slug);
