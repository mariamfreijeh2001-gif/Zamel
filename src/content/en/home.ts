import type { HomeContent } from "../types";

export const home: HomeContent = {
  meta: {
    title: "Zameel | CRM & Business Management Software for the Middle East",
    description:
      "Manage clients, projects, proposals and invoices in one connected CRM and business management platform built for freelancers and businesses in the Middle East.",
  },
  hero: {
    pill: "Early access · Designed for the Middle East",
    eyebrow: "Built for the way you do business",
    heading: "Your business. Better connected.",
    description:
      "Bring your clients, projects, proposals, invoices and daily workflows together in one connected workspace. Zameel helps you stay organized, work professionally and focus on growing your business.",
    primaryCta: "Get Started",
    secondaryCta: "Explore the Platform",
    microcopy: "Designed for freelancers, agencies and service-based businesses across the Middle East.",
  },
  regional: {
    heading: "Built for your business. Designed for your region.",
    description:
      "Every market has its own way of doing business. Zameel is designed with Middle Eastern professionals in mind, combining modern business management tools with a locally relevant experience.",
    items: [
      {
        icon: "languages",
        title: "Work in your language",
        description: "Manage your business through an experience designed for Arabic and English speakers, with full right-to-left support.",
      },
      {
        icon: "workflow",
        title: "Built around your workflow",
        description: "Organize your client relationships and business operations in a way that works for you, not the other way around.",
      },
      {
        icon: "map-pin",
        title: "Locally relevant business tools",
        description: "Work with regional currencies, bilingual documents and the conventions your clients already expect.",
      },
      {
        icon: "sparkles",
        title: "Professional at every step",
        description: "Give clients a consistent experience, from their first inquiry to project completion.",
      },
    ],
  },
  problem: {
    heading: "Running a business shouldn't mean running between tools.",
    lead: "Client messages in one place. Project details in another. Invoices in spreadsheets. Contracts buried in emails.",
    description:
      "Managing your business can quickly become more complicated than doing the work itself. Zameel brings your essential business operations together, helping you spend less time switching between tools and more time delivering exceptional work.",
  },
  features: {
    eyebrow: "The platform",
    heading: "Everything your business needs to move forward.",
    description:
      "From your first client inquiry to the completion of a project, Zameel brings your essential business tools into one connected experience.",
    imageAlt: "Zameel workspace showing the clients list with pipeline stages, active projects and recent activity (illustrative sample data)",
  },
  steps: {
    eyebrow: "How it works",
    heading: "From first inquiry to paid invoice.",
    description: "Three steps. One workspace. Everything your client work needs.",
    items: [
      { title: "Capture and quote", description: "Log the inquiry, build a proposal from your services and share it in the client's language." },
      { title: "Agree and deliver", description: "Record the agreement, plan the project and keep the client informed in their portal." },
      { title: "Invoice and grow", description: "Invoice the agreed amount, track what is paid and watch the numbers build themselves." },
    ],
    cta: "See the full journey",
  },
  spotlights: {
    eyebrow: "Product",
    heading: "Built for the work you actually do.",
    description: "Clear tools for quoting, delivering, getting paid and keeping clients close, designed as one workspace rather than a stack of apps.",
    items: [
      {
        slug: "proposals",
        image: "proposal",
        eyebrow: "Proposals & quotations",
        heading: "Proposals that are easy to say yes to.",
        description: "Build proposals from your own services, price them in your client's currency and language, and see when they have been viewed.",
        cta: "Explore proposals",
        imageAlt: "A Zameel proposal for a brand identity project with line items and a total in Qatari riyals (illustrative)",
      },
      {
        slug: "invoicing",
        image: "invoice",
        eyebrow: "Invoicing",
        heading: "Professional invoices. Clear balances.",
        description: "Invoices come from the amounts you agreed. Status moves from sent to paid, and outstanding balances are always in view.",
        cta: "Explore invoicing",
        imageAlt: "A Zameel invoice with status, due date and amount, shown next to an outstanding balance summary (illustrative)",
      },
      {
        slug: "client-portal",
        image: "portal",
        eyebrow: "Client portal",
        heading: "A professional space for every client.",
        description: "Clients see proposals, agreements, project progress and invoices in one private place, in the language they prefer.",
        cta: "Explore the client portal",
        imageAlt: "The Zameel client portal showing a project's proposal, agreement, progress and invoice for one client (illustrative)",
      },
    ],
  },
  contact: {
    eyebrow: "Contact",
    heading: "Tell us about your business.",
    description: "Request early access or ask a question. We reply in Arabic or English within two business days.",
  },
  journey: { eyebrow: "One journey. One workspace." },
  solutions: {
    eyebrow: "Solutions",
    heading: "Different businesses. One smarter way to work.",
    description:
      "Whether you work independently or lead a growing team, Zameel helps you bring structure to the way you manage your business.",
  },
  why: {
    eyebrow: "Why Zameel",
    heading: "More than software. Your business companion.",
    description: "Zameel is built around a simple idea: managing your business should not get in the way of growing it.",
    items: [
      { icon: "layout", title: "Stay organized", description: "Keep your important business information connected and easy to access." },
      { icon: "sparkles", title: "Work professionally", description: "Create a consistent, organized experience for every client." },
      { icon: "workflow", title: "Reduce complexity", description: "Simplify the way you manage everyday operations." },
      { icon: "bar-chart", title: "Grow with confidence", description: "Build structured workflows that support your next stage of business." },
    ],
  },
  security: {
    eyebrow: "Security & privacy",
    heading: "Your business deserves peace of mind.",
    description:
      "We recognize the importance of protecting business information and respecting the privacy of the professionals who use Zameel.",
    items: [
      {
        icon: "lock",
        title: "Your data stays yours",
        description: "The client records, documents and financial information you add to Zameel belong to you and your business.",
      },
      {
        icon: "key",
        title: "Account access controls",
        description: "Sign in with your own credentials. Team plans are designed so you decide who on your team can see and change business information.",
      },
      {
        icon: "eye",
        title: "Transparent privacy practices",
        description: "Our privacy policy explains in plain language what we collect, why, and how to exercise your rights.",
      },
    ],
    note: "We'll publish our specific security measures, and any certifications, once they have been independently reviewed. We don't make claims we can't back up.",
  },
  pricing: {
    eyebrow: "Pricing",
    heading: "A plan for every stage of your business.",
    description:
      "Starter, Professional and Business plans are being finalized ahead of launch. Find the one that fits the way you work today and the business you are building for tomorrow.",
    ctaLabel: "Compare plans",
  },
  faq: {
    eyebrow: "FAQ",
    heading: "Questions, answered.",
    description: "The things people most often ask before getting started with Zameel.",
    moreLabel: "See all questions",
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
        question: "Is Zameel available in Arabic?",
        answer:
          "Yes. Zameel is designed as a bilingual product from the ground up. The experience is being built in Arabic and English with full right-to-left layouts, so you can work in the language you and your clients prefer.",
      },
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
        question: "Can my team use Zameel?",
        answer:
          "Zameel is designed for both independent professionals and teams. Team access and permissions are planned for the Business plan; the details of seats and roles will be confirmed with the pricing announcement.",
      },
      {
        question: "Which countries does Zameel support?",
        answer:
          "Zameel is being built for businesses in Qatar, the UAE, Saudi Arabia, Kuwait, Bahrain, Oman, Lebanon, Egypt and the wider region. Country-specific services such as local payment options may arrive at different times, and we'll state availability for each country clearly.",
      },
      {
        question: "How can I get started?",
        answer:
          "Zameel is currently in early access. Request access with a few details about your business and we'll be in touch to get you set up and walk you through the platform.",
      },
    ],
  },
  finalCta: {
    heading: "Build the business you want to run.",
    description:
      "Bring clarity to your operations, professionalism to your client experience and more focus to the work that matters. Make Zameel your business companion.",
    primaryCta: "Get Started with Zameel",
    secondaryCta: "Explore the Platform",
  },
};
