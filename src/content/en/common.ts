import type { CommonContent, FooterContent, NavContent } from "../types";

export const common: CommonContent = {
  brand: "Zameel",
  tagline: "Your business. Better connected.",
  taglineSecondary: "Less admin. More business.",
  getStarted: "Get Started",
  explorePlatform: "Explore the Platform",
  requestEarlyAccess: "Request early access",
  bookDemo: "Book a demo",
  learnMore: "Learn more",
  sampleData: "Sample data",
  illustrativePreview: "Illustrative product preview · Sample data",
  skipToContent: "Skip to content",
  breadcrumbHome: "Home",
  notFound: {
    title: "We couldn't find that page.",
    description:
      "The link may be out of date, or the page may have moved. Head back to the homepage or explore the platform.",
    cta: "Back to homepage",
  },
  featuresIndexHeading: "Everything your business needs to move forward.",
  featuresIndexDescription:
    "From your first client inquiry to the completion of a project, Zameel brings your essential business tools into one connected experience.",
  solutionsIndexHeading: "Different businesses. One smarter way to work.",
  solutionsIndexDescription:
    "Whether you work independently or lead a growing team, Zameel helps you bring structure to the way you manage your business.",
  exploreFeature: "Explore",
  exploreSolution: "See how it works for",
  relatedFeatures: "Works together with",
  featureFaqHeading: "Common questions",
  featureCta: {
    heading: "See how it fits your business.",
    description:
      "Request early access and we'll show you how this connects with the rest of your workflow.",
    primary: "Request early access",
    secondary: "Explore all features",
  },
  solutionsPageMeta: {
    title: "Solutions for Freelancers, Agencies & Small Businesses | Zameel",
    description:
      "See how Zameel helps freelancers, agencies, consultants, creatives and small businesses in the Middle East manage clients, projects and invoices in one place.",
  },
  productPageMeta: {
    title: "Product Features | Zameel Business & Client Management",
    description:
      "Explore Zameel's connected modules: client management, projects, proposals, contracts, invoicing, scheduling, automation, client portal and insights.",
  },
  modulesHeading: "The modules you'll use most",
  capabilitiesHeading: "What you can do",
  workflowHeading: "How it works day to day",
  trustNote: "Zameel is in early access. Features are described as designed, and we'll confirm each one as it becomes available.",
  inThisArticle: "In this article",
};

export const nav: NavContent = {
  product: "Product",
  solutions: "Solutions",
  howItWorks: "How It Works",
  pricing: "Pricing",
  resources: "Resources",
  about: "About",
  login: "Log In",
  getStarted: "Get Started",
  earlyAccess: "Get started",
  bookDemo: "Book a demo",
  switchLocale: "العربية",
  switchLocaleShort: "AR",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  productMenuTitle: "Platform",
  productMenuDescription: "One connected workspace for every stage of the client journey.",
  solutionsMenuTitle: "Built for the way you work",
  solutionsMenuDescription: "Tailored workflows for independent professionals and growing teams.",
  allFeatures: "See all features",
  resourcesMenu: [
    { label: "Blog & Guides", href: "/resources", description: "Practical articles on running a service business." },
    { label: "Help Center", href: "/help", description: "Answers about getting set up and using Zameel." },
    { label: "FAQ", href: "/faq", description: "Quick answers to the most common questions." },
    { label: "Contact", href: "/contact", description: "Talk to the team about your business." },
  ],
};

export const footer: FooterContent = {
  description:
    "Zameel is a modern business management platform designed to help Middle Eastern professionals manage their clients, streamline their operations and build better businesses.",
  columns: [
    {
      title: "Product",
      links: [
        { label: "Client Management", href: "/product/client-management" },
        { label: "Project Management", href: "/product/project-management" },
        { label: "Proposals & Quotations", href: "/product/proposals" },
        { label: "Contracts", href: "/product/contracts" },
        { label: "Invoicing & Payments", href: "/product/invoicing" },
        { label: "Scheduling", href: "/product/scheduling" },
        { label: "Workflow Automation", href: "/product/automation" },
        { label: "Client Portal", href: "/product/client-portal" },
        { label: "Business Insights", href: "/product/insights" },
      ],
    },
    {
      title: "Solutions",
      links: [
        { label: "For Freelancers", href: "/solutions/freelancers" },
        { label: "For Agencies", href: "/solutions/agencies" },
        { label: "For Consultants", href: "/solutions/consultants" },
        { label: "For Creative Professionals", href: "/solutions/creatives" },
        { label: "For Small Businesses", href: "/solutions/small-businesses" },
        { label: "How It Works", href: "/how-it-works" },
        { label: "Pricing", href: "/pricing" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Zameel", href: "/about" },
        { label: "Contact", href: "/contact" },
        { label: "Get Started", href: "/get-started" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Blog & Guides", href: "/resources" },
        { label: "Help Center", href: "/help" },
        { label: "FAQ", href: "/faq" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Terms of Service", href: "/legal/terms" },
        { label: "Privacy Policy", href: "/legal/privacy" },
        { label: "Cookie Policy", href: "/legal/cookies" },
        { label: "Subscription & Cancellation", href: "/legal/subscription" },
        { label: "Acceptable Use", href: "/legal/acceptable-use" },
      ],
    },
  ],
  languageLabel: "Language",
  copyright: "Zameel. All rights reserved.",
  madeFor: "Designed for businesses across the Middle East.",
};
