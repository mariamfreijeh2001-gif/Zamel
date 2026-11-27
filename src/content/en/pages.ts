import type {
  AboutContent,
  ContactContent,
  FaqPageContent,
  FormContent,
  GetStartedContent,
  HelpContent,
  HowItWorksContent,
  LegalContent,
  PricingContent,
  ResourcesContent,
} from "../types";

export const pricing: PricingContent = {
  meta: {
    title: "Pricing | Zameel Business & Client Management Plans",
    description:
      "Explore Zameel's planned Starter, Professional and Business plans for freelancers, professionals and agencies. Request pricing details and early access.",
  },
  eyebrow: "Pricing",
  heading: "A plan for every stage of your business.",
  description:
    "Find the right Zameel experience for the way you work today and the business you are building for tomorrow.",
  pendingNote:
    "Final pricing, billing cycles and plan limits are being confirmed ahead of launch. Request pricing and we'll share details for your market and business type as soon as they are available.",
  tiers: [
    {
      id: "starter",
      name: "Starter",
      audience: "For independent professionals getting organized.",
      description: "The essentials to manage clients, send proposals and invoice professionally.",
      highlights: [
        "Client and lead records",
        "Proposals and quotations",
        "Invoices with payment status",
        "Calendar and appointments",
        "Arabic and English workspace",
      ],
      cta: "Request pricing",
    },
    {
      id: "professional",
      name: "Professional",
      audience: "For established professionals managing multiple client relationships and projects.",
      description: "Everything in Starter, plus the tools to run projects and automate routine work.",
      highlights: [
        "Everything in Starter",
        "Project management with tasks and milestones",
        "Agreements and document records",
        "Workflow automation and reminders",
        "Client portal",
        "Business insights",
      ],
      cta: "Request pricing",
      featured: true,
    },
    {
      id: "business",
      name: "Business",
      audience: "For agencies and growing teams requiring more advanced business management tools.",
      description: "Everything in Professional, built for teams working across many accounts.",
      highlights: [
        "Everything in Professional",
        "Team members and permissions",
        "Shared pipeline and account visibility",
        "Branded client portal",
        "Priority onboarding support",
      ],
      cta: "Talk to us",
    },
  ],
  includedHeading: "Included in every plan",
  included: [
    "Arabic and English interface with full right-to-left support",
    "Regional currencies for proposals and invoices",
    "Bilingual documents",
    "Your data, exportable on request",
    "Onboarding guidance from the Zameel team",
  ],
  comparison: {
    heading: "Compare plans",
    description: "What each plan is designed to include. Limits and seat counts will be confirmed with pricing.",
    featureColumn: "Included",
    rows: [
      { label: "Client and lead records", values: [true, true, true] },
      { label: "Pipeline stages", values: [true, true, true] },
      { label: "Proposals and quotations", values: [true, true, true] },
      { label: "Invoices with payment status", values: [true, true, true] },
      { label: "Calendar and appointments", values: [true, true, true] },
      { label: "Arabic and English workspace", values: [true, true, true] },
      { label: "Projects, tasks and milestones", values: [false, true, true] },
      { label: "Agreements and document records", values: [false, true, true] },
      { label: "Workflow automation and reminders", values: [false, true, true] },
      { label: "Client portal", values: [false, true, true] },
      { label: "Business insights", values: [false, true, true] },
      { label: "Team members and permissions", values: [false, false, true] },
      { label: "Shared pipeline and account visibility", values: [false, false, true] },
      { label: "Branded client portal", values: [false, false, true] },
      { label: "Onboarding support", values: ["Guided", "Guided", "Priority"] },
    ],
    note: "Plan contents are as designed and subject to change before launch.",
  },
  faqHeading: "Pricing questions",
  faqs: [
    {
      question: "When will pricing be announced?",
      answer:
        "Pricing will be published before general availability. If you request pricing now, we'll contact you with the plan details for your market as soon as they are confirmed.",
    },
    {
      question: "Is there a free trial?",
      answer:
        "Trial and early-access terms are being finalized. We won't advertise a trial period until it is confirmed; early-access participants will receive the terms in writing.",
    },
    {
      question: "Can I switch plans later?",
      answer: "Yes. Plans are designed so you can move between them as your business changes. The exact procedure will be described in the Subscription and Cancellation Policy.",
    },
    {
      question: "Which currencies will I be billed in?",
      answer: "Billing currencies and payment methods depend on the markets we launch in and will be stated clearly at the time of subscription.",
    },
  ],
  cta: {
    heading: "Not sure which plan fits?",
    description: "Tell us about your business and we'll recommend a starting point.",
    primary: "Request pricing",
    secondary: "Explore the Platform",
  },
};

export const about: AboutContent = {
  meta: {
    title: "About Zameel | A Business Companion for the Middle East",
    description:
      "Zameel helps freelancers, agencies and growing businesses in the Middle East spend less time on admin and more on meaningful work. Our mission and values.",
  },
  eyebrow: "About Zameel",
  heading: "Every great business deserves a great companion.",
  intro: [
    "Zameel was created around the belief that professionals should spend more time doing meaningful work and less time managing disconnected business processes.",
    "Across the Middle East, freelancers, entrepreneurs and growing businesses are creating remarkable opportunities. Yet managing clients, projects, documents and everyday operations can often become unnecessarily complicated.",
    "Zameel is designed to bring these essential business activities together through a modern, connected and locally relevant experience.",
  ],
  mission: {
    title: "Our mission",
    text: "To simplify business management for professionals across the Middle East through accessible, connected and locally relevant digital tools.",
  },
  vision: {
    title: "Our vision",
    text: "To become a trusted business companion for independent professionals and growing service-based businesses throughout the region.",
  },
  valuesTitle: "Our values",
  values: [
    { title: "Simplicity", description: "Powerful tools should feel clear, not complicated." },
    { title: "Trust", description: "We say what we do, and we protect what you share with us." },
    { title: "Innovation", description: "We build thoughtfully, with technology that serves the work." },
    { title: "Professionalism", description: "Every detail should help you look and feel established." },
    { title: "Regional relevance", description: "Designed for how business is done in the Middle East." },
    { title: "Customer-centered design", description: "Built with the people who use it, not just for them." },
  ],
  markets: {
    heading: "Built for the region, market by market",
    description: "Zameel is designed for businesses across the Middle East. Country-specific services are introduced as they are confirmed.",
    items: ["Qatar", "United Arab Emirates", "Saudi Arabia", "Kuwait", "Bahrain", "Oman", "Lebanon", "Egypt"],
  },
  roadmap: {
    heading: "What we are building toward",
    description: "The direction of the platform. Items are plans, not promises, and will be announced as they ship.",
    items: [
      { icon: "languages", title: "Bilingual everything", description: "Interface, documents and client portal in Arabic and English from day one." },
      { icon: "receipt", title: "Regional payments", description: "Payment options for each market, added only once providers are confirmed." },
      { icon: "workflow", title: "Deeper automation", description: "More connected steps between inquiry, proposal, project and invoice." },
      { icon: "users", title: "Teams and roles", description: "Shared accounts, permissions and visibility for growing agencies." },
    ],
  },
  nameMeaning: {
    title: "Why “Zameel”?",
    text: "Zameel (زميل) means colleague or companion in Arabic. It reflects what we want the platform to be: a reliable companion that works alongside you, rather than another complicated tool to manage.",
  },
  cta: {
    heading: "Build the business you want to run.",
    description: "We're opening early access to businesses across the region. We'd love to hear about yours.",
    primary: "Request early access",
    secondary: "Contact us",
  },
};

export const contact: ContactContent = {
  meta: {
    title: "Contact Zameel | Talk to the Team",
    description:
      "Get in touch with the Zameel team about early access, pricing, partnerships or support. We reply in Arabic or English.",
  },
  eyebrow: "Contact",
  heading: "Let's talk about your business.",
  description:
    "Whether you want early access, pricing for your team, or have a question about how Zameel works, send us a message and we'll get back to you in Arabic or English.",
  topics: [
    { icon: "sparkles", title: "Early access", description: "Be among the first businesses to use Zameel before general availability." },
    { icon: "receipt", title: "Pricing and plans", description: "Get plan details for your market and business type." },
    { icon: "briefcase", title: "Partnerships", description: "Agencies, consultants and communities interested in working together." },
    { icon: "shield", title: "Privacy and security", description: "Questions about how your data is handled." },
  ],
  formHeading: "Send us a message",
  emailLabel: "Prefer email?",
  responseNote: "We aim to respond within two business days.",
  faqHeading: "Before you write",
  faqs: [
    { question: "Can I see the platform before requesting access?", answer: "Yes. The product pages and the interactive demos on the homepage show how Zameel is designed to work. We can also walk you through it on a call." },
    { question: "Do you reply in Arabic?", answer: "Yes. Write to us in Arabic or English and we will reply in the same language." },
    { question: "Is there a cost to join early access?", answer: "Early-access terms are being finalized and will be shared in writing before you commit to anything." },
  ],
};

export const getStarted: GetStartedContent = {
  meta: {
    title: "Get Started with Zameel | Request Early Access",
    description:
      "Request early access to Zameel, the business and client management platform for the Middle East. Tell us about your business and we'll get you set up.",
  },
  eyebrow: "Get started",
  heading: "Make Zameel your business companion.",
  description:
    "Zameel is opening early access to businesses across the region. Tell us a little about how you work, and we'll be in touch to set you up and walk you through the platform.",
  bullets: [
    "Guided setup for your clients, services and documents",
    "Arabic or English onboarding, whichever you prefer",
    "A direct line to the team as the platform evolves",
  ],
  formHeading: "Request early access",
  nextSteps: {
    heading: "What happens next",
    items: [
      { title: "We review your request", description: "We look at your business type and market so the setup conversation is relevant." },
      { title: "A short call or message exchange", description: "We walk through how Zameel fits your workflow, in Arabic or English." },
      { title: "Guided setup", description: "Your services, clients and documents are set up with help from the team." },
    ],
  },
  hasAppHeading: "Ready to create your workspace?",
  hasAppDescription: "Create your Zameel account and start organizing your business today.",
  hasAppCta: "Create your account",
};

export const form: FormContent = {
  name: "Full name",
  email: "Work email",
  company: "Business name",
  country: "Country",
  countryPlaceholder: "Select your country",
  countries: [
    { code: "QA", name: "Qatar" },
    { code: "AE", name: "United Arab Emirates" },
    { code: "SA", name: "Saudi Arabia" },
    { code: "KW", name: "Kuwait" },
    { code: "BH", name: "Bahrain" },
    { code: "OM", name: "Oman" },
    { code: "LB", name: "Lebanon" },
    { code: "EG", name: "Egypt" },
    { code: "JO", name: "Jordan" },
    { code: "OTHER", name: "Other" },
  ],
  businessType: "What best describes you?",
  businessTypes: [
    { value: "freelancer", label: "Freelancer or independent professional" },
    { value: "agency", label: "Agency" },
    { value: "consultant", label: "Consultant" },
    { value: "creative", label: "Creative professional (photo, video, design, events)" },
    { value: "small-business", label: "Small or medium business" },
    { value: "other", label: "Other" },
  ],
  message: "Anything you'd like us to know?",
  messagePlaceholder: "Tell us about your business, your team size, or what you're hoping Zameel will help with.",
  consent: "I agree to be contacted about Zameel and have read the Privacy Policy.",
  submit: "Send request",
  submitting: "Sending…",
  successTitle: "Thank you. We've received your request.",
  successText: "We aim to get back to you within two business days, in the language you wrote to us in.",
  errorTitle: "We couldn't send your request.",
  errorText: "Please try again in a moment.",
  errorWithEmail: "Please try again in a moment, or email us directly at",
  required: "This field is required.",
  invalidEmail: "Please enter a valid email address.",
  honeypot: "Leave this field empty",
};

export const faq: FaqPageContent = {
  meta: {
    title: "Frequently Asked Questions | Zameel",
    description:
      "Answers to common questions about Zameel: who it's for, Arabic support, invoicing and payments, team use, supported countries and how to get started.",
  },
  eyebrow: "FAQ",
  heading: "Frequently asked questions",
  description: "Straight answers about what Zameel is, what it does today, and what is still being confirmed.",
  groups: [
    {
      title: "About Zameel",
      items: [
        {
          question: "What is Zameel?",
          answer:
            "Zameel is a business and client management platform designed to help service-based professionals organize their clients, projects, documents and business operations through one connected workspace.",
        },
        {
          question: "Who is Zameel designed for?",
          answer:
            "Zameel is designed for freelancers, agencies, consultants, creative professionals and small businesses that provide services to clients, with a focus on professionals working across the Middle East.",
        },
        {
          question: "What does the name mean?",
          answer: "Zameel (زميل) means colleague or companion in Arabic. It reflects the idea of a reliable business companion rather than another complicated tool.",
        },
        {
          question: "Is Zameel a HoneyBook or CRM alternative?",
          answer:
            "Zameel is designed to cover the same ground as platforms in this category: client management, proposals, projects, scheduling and invoicing. The difference is that it is built specifically for the Arabic- and English-speaking Middle East, with regional currencies and right-to-left support from the start.",
        },
      ],
    },
    {
      title: "Language and region",
      items: [
        {
          question: "Is Zameel available in Arabic?",
          answer:
            "Yes. Zameel is designed as a bilingual product from the ground up. The experience is being built in Arabic and English with full right-to-left layouts, so you can work in the language you and your clients prefer.",
        },
        {
          question: "Which countries does Zameel support?",
          answer:
            "Zameel is being built for businesses in Qatar, the UAE, Saudi Arabia, Kuwait, Bahrain, Oman, Lebanon, Egypt and the wider region. Country-specific services such as local payment options may arrive at different times, and we'll state availability for each country clearly.",
        },
        {
          question: "Which currencies can I use?",
          answer:
            "Zameel is designed to support the currencies used across the region, including QAR, AED, SAR, KWD, BHD, OMR, EGP, LBP, USD and EUR, for both proposals and invoices. The final list will be confirmed at launch.",
        },
      ],
    },
    {
      title: "Features",
      items: [
        {
          question: "Can I manage multiple clients and projects?",
          answer:
            "Yes. Zameel is built around managing many client relationships and projects at the same time, each with its own records, documents, tasks and invoices. Any limits per plan will be published clearly on the pricing page once plans are finalized.",
        },
        {
          question: "Can I create invoices and collect payments?",
          answer:
            "Zameel lets you create professional invoices in regional currencies and track their status, from sent to paid. Online payment collection depends on the payment providers available in each country. We'll announce supported providers and countries as each integration is confirmed, not before.",
        },
        {
          question: "Does Zameel support electronic signatures?",
          answer:
            "Zameel organizes your agreements and their status. Electronic signatures, and their legal standing in each country, will be described clearly once reviewed. Until then, you can attach agreements signed through your usual process.",
        },
        {
          question: "Does Zameel integrate with WhatsApp, email or calendars?",
          answer:
            "Integrations are on the roadmap, and we'll list each one once it is available and tested. Until then, Zameel works alongside the channels you already use, as the record behind the conversation.",
        },
      ],
    },
    {
      title: "Teams, plans and getting started",
      items: [
        {
          question: "Can my team use Zameel?",
          answer:
            "Zameel is designed for both independent professionals and teams. Team access and permissions are planned for the Business plan; the details of seats and roles will be confirmed with the pricing announcement.",
        },
        {
          question: "How much does Zameel cost?",
          answer:
            "Pricing for the Starter, Professional and Business plans will be announced before general availability. You can request pricing for your market on the pricing page.",
        },
        {
          question: "How can I get started?",
          answer:
            "Zameel is currently in early access. Request access with a few details about your business and we'll be in touch to get you set up and walk you through the platform.",
        },
        {
          question: "What happens to my data if I leave?",
          answer:
            "Your business data belongs to you. The export and retention procedure after cancellation is described in the Subscription and Cancellation Policy and will be finalized before launch.",
        },
      ],
    },
  ],
  searchLabel: "Search questions",
  searchPlaceholder: "Search questions, e.g. invoices, Arabic, team",
  noResults: "No questions match your search. Try another word or contact us.",
  cta: {
    heading: "Still have a question?",
    description: "Send us a message and we'll answer in Arabic or English.",
    primary: "Contact us",
  },
};

export const help: HelpContent = {
  meta: {
    title: "Help Center | Getting Started with Zameel",
    description:
      "Guides to setting up your Zameel workspace, adding clients, creating proposals and invoices, scheduling, the client portal and account settings.",
  },
  eyebrow: "Help Center",
  heading: "How can we help?",
  description:
    "Short guides to getting set up and working in Zameel, written against the current design. This help center will grow and be updated as the platform rolls out; if you can't find what you need, contact us.",
  categories: [
    {
      title: "Getting started",
      description: "Setting up your workspace and business profile.",
      icon: "sparkles",
      articles: [
        {
          title: "Setting up your business profile",
          body: "Add your business name in Arabic and English, logo, contact details and default currency. These details appear on proposals, invoices and in your client portal, so complete them before sending your first document.",
        },
        {
          title: "Choosing your workspace language",
          body: "Zameel can be used in Arabic or English. Your workspace language controls the interface direction and date formats. Documents for clients can be issued in either language regardless of your workspace setting.",
        },
        {
          title: "Adding your services",
          body: "Services are the building blocks of proposals, quotations and invoices. Add each service with a name, description and default price so documents can be built in minutes.",
        },
      ],
    },
    {
      title: "Clients and leads",
      description: "Capturing inquiries and organizing records.",
      icon: "users",
      articles: [
        {
          title: "Adding a client or lead",
          body: "Create a record with contact details, company, preferred language and notes. Leads move through your pipeline stages and become clients when work is confirmed.",
        },
        {
          title: "Understanding pipeline stages",
          body: "Stages represent where a relationship stands, from new inquiry to confirmed work. You can rename stages to match how your business qualifies opportunities.",
        },
      ],
    },
    {
      title: "Proposals, agreements and invoices",
      description: "Creating and tracking documents.",
      icon: "file-text",
      articles: [
        {
          title: "Creating a proposal or quotation",
          body: "Start from a client record, add services, adjust quantities and pricing, choose the currency and language, and share. Track whether the document has been viewed and record its acceptance.",
        },
        {
          title: "Recording an agreement",
          body: "Create an agreement from an accepted proposal, add your terms and attach the confirmed copy. The agreement links the proposal to the project.",
        },
        {
          title: "Creating and tracking an invoice",
          body: "Generate an invoice from an accepted proposal or project milestone, set the due date and share it. Update the status as it is paid; overdue invoices appear on your dashboard.",
        },
      ],
    },
    {
      title: "Projects and scheduling",
      description: "Planning work and managing your calendar.",
      icon: "kanban",
      articles: [
        {
          title: "Planning a project",
          body: "Projects are created from accepted proposals. Add tasks with due dates, group them into milestones and track completion. Deadlines appear on your calendar.",
        },
        {
          title: "Scheduling appointments",
          body: "Add appointments against a client or project. Reminders are prepared ahead of time so you stay on schedule.",
        },
      ],
    },
    {
      title: "Client portal",
      description: "What your clients see.",
      icon: "layout",
      articles: [
        {
          title: "Sharing with the client portal",
          body: "When you share a proposal, agreement, update or invoice, it appears in that client's private portal. You decide what is shared for each client.",
        },
      ],
    },
    {
      title: "Account and billing",
      description: "Plans, subscriptions and your data.",
      icon: "shield",
      articles: [
        {
          title: "Plans and subscriptions",
          body: "Plan details, billing cycles and the cancellation procedure are described on the pricing page and in the Subscription and Cancellation Policy, and will be finalized before launch.",
        },
        {
          title: "Exporting your data",
          body: "Your business data belongs to you. Export options will be documented as they are released; in the meantime, contact us and we'll help.",
        },
      ],
    },
  ],
  searchLabel: "Search help articles",
  searchPlaceholder: "Search help, e.g. proposal, calendar, export",
  noResults: "No articles match your search yet. Contact us and we will help directly.",
  contactCta: {
    heading: "Can't find what you're looking for?",
    description: "Our team is happy to help in Arabic or English.",
    primary: "Contact support",
  },
};

export const howItWorks: HowItWorksContent = {
  meta: {
    title: "How Zameel Works | From Inquiry to Invoice",
    description:
      "See how Zameel connects the client journey: inquiry, client record, proposal, agreement, project, invoice and completion, all in one bilingual workspace.",
  },
  eyebrow: "How it works",
  heading: "One journey. One workspace.",
  description:
    "Zameel follows the natural shape of a client relationship. Each stage builds on the last, so information is entered once and used everywhere.",
  steps: [
    {
      title: "Capture the inquiry",
      description: "Every request, whichever channel it came through, is recorded as a lead with the service, source and budget.",
      feature: "client-management",
    },
    {
      title: "Send a proposal",
      description: "Build the proposal from your services, in the client's language and currency, and track when it is viewed.",
      feature: "proposals",
    },
    {
      title: "Confirm the agreement",
      description: "Record scope, timeline and payment terms so expectations are shared from day one.",
      feature: "contracts",
    },
    {
      title: "Plan and deliver",
      description: "Tasks, milestones and appointments are linked to the project; clients follow progress in their portal.",
      feature: "project-management",
    },
    {
      title: "Invoice and get paid",
      description: "Invoices come from the agreed amounts, and their status is visible to you and your client.",
      feature: "invoicing",
    },
    {
      title: "Learn and grow",
      description: "Reports build themselves from the work recorded, so you can decide what to do next with confidence.",
      feature: "insights",
    },
  ],
  principles: {
    heading: "The principles behind Zameel",
    items: [
      { icon: "workflow", title: "Enter once, use everywhere", description: "Client details flow from inquiry to invoice without retyping." },
      { icon: "languages", title: "Bilingual by design", description: "Arabic and English are first-class in the interface and in documents." },
      { icon: "map-pin", title: "Regional by default", description: "Currencies, working weeks and conventions that match your market." },
      { icon: "shield", title: "Honest about what's ready", description: "We describe features as they are, and say clearly what is still coming." },
    ],
  },
  cta: {
    heading: "See it with your own clients.",
    description: "Request early access and we'll walk you through the journey with your business in mind.",
    primary: "Request early access",
    secondary: "Explore the Platform",
  },
};

export const resources: ResourcesContent = {
  meta: {
    title: "Resources & Guides for Service Businesses | Zameel",
    description:
      "Practical guides on managing clients, writing proposals, invoicing and running a freelance business or agency in the Middle East, from the Zameel team.",
  },
  eyebrow: "Resources",
  heading: "Practical guides for running a better business.",
  description: "Articles on client management, proposals, invoicing and operations, written for freelancers, agencies and service businesses in the region.",
  readMore: "Read article",
  minutesRead: "min read",
  categories: {
    "business-basics": "Business basics",
    "client-management": "Client management",
    "proposals-invoicing": "Proposals & invoicing",
    agencies: "Agencies",
    operations: "Operations",
  },
  allCategories: "All topics",
  filterLabel: "Filter by topic",
  backToResources: "All resources",
  relatedHeading: "Keep reading",
  publishedOn: "Published",
  otherLanguageHint: "Read this topic in Arabic",
  cta: {
    heading: "Put these ideas into practice.",
    description: "Zameel brings clients, proposals, projects and invoices into one workspace.",
    primary: "Request early access",
  },
};

export const legal: LegalContent = {
  meta: {
    title: "Legal | Zameel Terms, Privacy and Policies",
    description: "Zameel's Terms of Service, Privacy Policy, Cookie Policy, Subscription and Cancellation Policy and Acceptable Use Policy.",
  },
  heading: "Legal",
  description: "The policies that govern your use of Zameel.",
  draftNotice:
    "This document is a draft pending legal review. Items marked as placeholders will be completed before publication.",
  lastUpdated: "Last updated",
  pages: [
    { slug: "terms", title: "Terms of Service", description: "The agreement between you and Zameel when you use the platform." },
    { slug: "privacy", title: "Privacy Policy", description: "What we collect, why, and how to exercise your rights." },
    { slug: "cookies", title: "Cookie Policy", description: "How this website uses cookies and similar technologies." },
    { slug: "subscription", title: "Subscription & Cancellation Policy", description: "Plans, billing, renewals, cancellation and refunds." },
    { slug: "acceptable-use", title: "Acceptable Use Policy", description: "What is and isn't allowed when using Zameel." },
  ],
  indexLabel: "All policies",
};
