export type FeatureSlug =
  | "client-management"
  | "project-management"
  | "proposals"
  | "contracts"
  | "invoicing"
  | "scheduling"
  | "automation"
  | "client-portal"
  | "insights";

export type SolutionSlug =
  | "freelancers"
  | "agencies"
  | "consultants"
  | "creatives"
  | "small-businesses";

export type IconName =
  | "users"
  | "kanban"
  | "file-text"
  | "file-signature"
  | "receipt"
  | "calendar"
  | "workflow"
  | "layout"
  | "bar-chart"
  | "languages"
  | "map-pin"
  | "sparkles"
  | "shield"
  | "briefcase"
  | "palette"
  | "building"
  | "camera"
  | "lightbulb"
  | "check"
  | "lock"
  | "key"
  | "server"
  | "eye";

export interface Cta {
  label: string;
  href: string;
}

export interface Meta {
  title: string;
  description: string;
}

export interface Item {
  title: string;
  description: string;
  icon?: IconName;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface Feature {
  slug: FeatureSlug;
  name: string;
  icon: IconName;
  /** Short marketing heading used on cards and tabs. */
  heading: string;
  /** One-paragraph summary used on cards and the homepage. */
  summary: string;
  ctaLabel: string;
  meta: Meta;
  hero: { eyebrow: string; heading: string; description: string };
  capabilities: Item[];
  workflow: { heading: string; description: string; steps: string[] };
  connects: { heading: string; description: string; related: FeatureSlug[] };
  /** Without / with comparison rows for this module. */
  comparison: { heading: string; description: string; rows: { before: string; after: string }[] };
  faqs: Faq[];
}

export interface Solution {
  slug: SolutionSlug;
  name: string;
  icon: IconName;
  heading: string;
  summary: string;
  meta: Meta;
  hero: { eyebrow: string; heading: string; description: string };
  challenges: { heading: string; items: string[] };
  howItHelps: { heading: string; items: Item[] };
  workflow: { heading: string; steps: { title: string; description: string }[] };
  modules: FeatureSlug[];
  /** A typical day, shown as a timeline. */
  dayInLife: { heading: string; description: string; items: { time: string; title: string; description: string }[] };
  /** Illustrative dashboard numbers for this business type. */
  snapshot: { heading: string; stats: { label: string; value: string; hint?: string }[]; note: string };
  cta: { heading: string; description: string };
}

export interface DashboardDemo {
  brandLabel: string;
  nav: string[];
  title: string;
  subtitle: string;
  liveLabel: string;
  stats: { label: string; value: string; delta?: string }[];
  activityTitle: string;
  activity: { who: string; what: string; when: string; tone: "mint" | "amber" | "sky" | "coral" }[];
  projectsTitle: string;
  projects: { name: string; client: string; progress: number; due: string }[];
  appointmentsTitle: string;
  appointments: { time: string; title: string; client: string }[];
  invoicesTitle: string;
  invoices: { number: string; client: string; amount: string; status: "paid" | "due" | "overdue" }[];
  statusLabels: { paid: string; due: string; overdue: string };
  disclaimer: string;
}

export interface JourneyStage {
  id: string;
  label: string;
  title: string;
  description: string;
  /** Which preview panel to render. */
  preview: "inquiry" | "client" | "proposal" | "agreement" | "project" | "invoice" | "complete";
}

export interface JourneyDemo {
  heading: string;
  description: string;
  stages: JourneyStage[];
  next: string;
  previous: string;
  disclaimer: string;
  sample: {
    clientName: string;
    clientCompany: string;
    service: string;
    source: string;
    email: string;
    budgetLabel: string;
    budget: string;
    proposalTitle: string;
    lineItems: { label: string; amount: string }[];
    total: string;
    totalLabel: string;
    agreementTitle: string;
    agreementPoints: string[];
    tasks: { title: string; done: boolean }[];
    invoiceNumber: string;
    invoiceDue: string;
    invoiceDueLabel: string;
    completeTitle: string;
    completeText: string;
    labels: Record<string, string>;
  };
}

export interface BeforeAfterDemo {
  beforeLabel: string;
  afterLabel: string;
  before: string[];
  after: string[];
  workspaceLabel: string;
  hint: string;
}

export interface FeaturePreview {
  slug: FeatureSlug;
  title: string;
  rows: { primary: string; secondary: string; meta: string; tone?: "mint" | "amber" | "sky" | "coral" }[];
}

export interface HomeContent {
  meta: Meta;
  hero: {
    pill: string;
    eyebrow: string;
    heading: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    microcopy: string;
  };
  regional: { heading: string; description: string; items: Item[] };
  problem: { heading: string; lead: string; description: string };
  features: { eyebrow: string; heading: string; description: string; imageAlt: string };
  steps: { eyebrow: string; heading: string; description: string; items: { title: string; description: string }[]; cta: string };
  spotlights: { eyebrow: string; heading: string; description: string; items: { slug: FeatureSlug; image: "proposal" | "invoice" | "portal" | "calendar" | "clients"; eyebrow: string; heading: string; description: string; cta: string; imageAlt: string }[] };
  contact: { eyebrow: string; heading: string; description: string };
  journey: { eyebrow: string };
  solutions: { eyebrow: string; heading: string; description: string };
  why: { eyebrow: string; heading: string; description: string; items: Item[] };
  security: { eyebrow: string; heading: string; description: string; items: Item[]; note: string };
  pricing: { eyebrow: string; heading: string; description: string; ctaLabel: string };
  faq: { eyebrow: string; heading: string; description: string; items: Faq[]; moreLabel: string };
  finalCta: { heading: string; description: string; primaryCta: string; secondaryCta: string };
}

export interface NavContent {
  product: string;
  solutions: string;
  howItWorks: string;
  pricing: string;
  resources: string;
  about: string;
  login: string;
  getStarted: string;
  earlyAccess: string;
  bookDemo: string;
  switchLocale: string;
  switchLocaleShort: string;
  openMenu: string;
  closeMenu: string;
  productMenuTitle: string;
  productMenuDescription: string;
  solutionsMenuTitle: string;
  solutionsMenuDescription: string;
  allFeatures: string;
  resourcesMenu: { label: string; href: string; description: string }[];
}

export interface FooterContent {
  description: string;
  columns: { title: string; links: { label: string; href: string; external?: boolean }[] }[];
  languageLabel: string;
  copyright: string;
  madeFor: string;
}

export interface PricingTier {
  id: "starter" | "professional" | "business";
  name: string;
  audience: string;
  description: string;
  highlights: string[];
  cta: string;
  featured?: boolean;
}

export interface PricingContent {
  meta: Meta;
  eyebrow: string;
  heading: string;
  description: string;
  pendingNote: string;
  tiers: PricingTier[];
  includedHeading: string;
  included: string[];
  comparison: { heading: string; description: string; featureColumn: string; rows: { label: string; values: (boolean | string)[] }[]; note: string };
  faqHeading: string;
  faqs: Faq[];
  cta: { heading: string; description: string; primary: string; secondary: string };
}

export interface AboutContent {
  meta: Meta;
  eyebrow: string;
  heading: string;
  intro: string[];
  mission: { title: string; text: string };
  vision: { title: string; text: string };
  valuesTitle: string;
  values: Item[];
  nameMeaning: { title: string; text: string };
  markets: { heading: string; description: string; items: string[] };
  roadmap: { heading: string; description: string; items: Item[] };
  cta: { heading: string; description: string; primary: string; secondary: string };
}

export interface FormContent {
  name: string;
  email: string;
  company: string;
  country: string;
  countryPlaceholder: string;
  countries: { code: string; name: string }[];
  businessType: string;
  businessTypes: { value: string; label: string }[];
  message: string;
  messagePlaceholder: string;
  consent: string;
  submit: string;
  submitting: string;
  successTitle: string;
  successText: string;
  errorTitle: string;
  errorText: string;
  errorWithEmail: string;
  required: string;
  invalidEmail: string;
  honeypot: string;
}

export interface ContactContent {
  meta: Meta;
  eyebrow: string;
  heading: string;
  description: string;
  topics: Item[];
  formHeading: string;
  emailLabel: string;
  responseNote: string;
  faqHeading: string;
  faqs: Faq[];
}

export interface GetStartedContent {
  meta: Meta;
  eyebrow: string;
  heading: string;
  description: string;
  bullets: string[];
  formHeading: string;
  nextSteps: { heading: string; items: { title: string; description: string }[] };
  hasAppHeading: string;
  hasAppDescription: string;
  hasAppCta: string;
}

export interface FaqPageContent {
  meta: Meta;
  eyebrow: string;
  heading: string;
  description: string;
  groups: { title: string; items: Faq[] }[];
  searchLabel: string;
  searchPlaceholder: string;
  noResults: string;
  cta: { heading: string; description: string; primary: string };
}

export interface HelpContent {
  meta: Meta;
  eyebrow: string;
  heading: string;
  description: string;
  categories: { title: string; description: string; icon: IconName; articles: { title: string; body: string }[] }[];
  searchLabel: string;
  searchPlaceholder: string;
  noResults: string;
  contactCta: { heading: string; description: string; primary: string };
}

export interface HowItWorksContent {
  meta: Meta;
  eyebrow: string;
  heading: string;
  description: string;
  steps: { title: string; description: string; feature: FeatureSlug }[];
  principles: { heading: string; items: Item[] };
  cta: { heading: string; description: string; primary: string; secondary: string };
}

export interface ResourcesContent {
  meta: Meta;
  eyebrow: string;
  heading: string;
  description: string;
  readMore: string;
  minutesRead: string;
  categories: Record<string, string>;
  allCategories: string;
  filterLabel: string;
  backToResources: string;
  relatedHeading: string;
  publishedOn: string;
  otherLanguageHint: string;
  cta: { heading: string; description: string; primary: string };
}

export interface LegalContent {
  meta: Meta;
  heading: string;
  description: string;
  draftNotice: string;
  lastUpdated: string;
  pages: { slug: string; title: string; description: string }[];
  indexLabel: string;
}

export interface CommonContent {
  brand: string;
  tagline: string;
  taglineSecondary: string;
  getStarted: string;
  explorePlatform: string;
  requestEarlyAccess: string;
  bookDemo: string;
  learnMore: string;
  sampleData: string;
  illustrativePreview: string;
  skipToContent: string;
  breadcrumbHome: string;
  notFound: { title: string; description: string; cta: string };
  featuresIndexHeading: string;
  featuresIndexDescription: string;
  solutionsIndexHeading: string;
  solutionsIndexDescription: string;
  exploreFeature: string;
  exploreSolution: string;
  relatedFeatures: string;
  featureFaqHeading: string;
  featureCta: { heading: string; description: string; primary: string; secondary: string };
  solutionsPageMeta: Meta;
  productPageMeta: Meta;
  modulesHeading: string;
  capabilitiesHeading: string;
  workflowHeading: string;
  trustNote: string;
  inThisArticle: string;
}

export interface LocaleContent {
  common: CommonContent;
  nav: NavContent;
  footer: FooterContent;
  home: HomeContent;
  features: Feature[];
  featurePreviews: FeaturePreview[];
  solutions: Solution[];
  dashboard: DashboardDemo;
  journey: JourneyDemo;
  beforeAfter: BeforeAfterDemo;
  pricing: PricingContent;
  about: AboutContent;
  contact: ContactContent;
  getStarted: GetStartedContent;
  form: FormContent;
  faq: FaqPageContent;
  help: HelpContent;
  howItWorks: HowItWorksContent;
  resources: ResourcesContent;
  legal: LegalContent;
}
