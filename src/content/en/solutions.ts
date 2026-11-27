import type { Solution } from "../types";

export const solutions: Solution[] = [
  {
    slug: "freelancers",
    name: "Freelancers",
    icon: "briefcase",
    heading: "Focus on your craft, not administrative work.",
    summary:
      "Keep clients, projects and invoices organized while building a more professional independent business.",
    meta: {
      title: "Freelancer Management Software | Zameel for Freelancers",
      description:
        "Run your freelance business professionally. Zameel helps freelancers in the Middle East manage clients, proposals, projects and invoices in one workspace.",
    },
    hero: {
      eyebrow: "Zameel for Freelancers",
      heading: "Look established from your very first client.",
      description:
        "Zameel gives you the structure of a well-run studio without the overhead: organized clients, clear proposals, tidy projects and invoices you can follow up without awkwardness.",
    },
    challenges: {
      heading: "What independent work usually looks like",
      items: [
        "Inquiries arrive on WhatsApp, email and Instagram, and get lost between them.",
        "Each proposal is rebuilt from the last one in a document you can't quite find.",
        "Invoices live in a spreadsheet, and following up on late payments feels awkward.",
        "You never quite know how much work is in the pipeline for next month.",
      ],
    },
    howItHelps: {
      heading: "How Zameel helps",
      items: [
        { icon: "users", title: "One list of clients and leads", description: "Every inquiry becomes a record with notes, history and next steps." },
        { icon: "file-text", title: "Proposals in minutes", description: "Build proposals from your own services and share them in Arabic or English." },
        { icon: "receipt", title: "Invoices you can actually track", description: "Issue invoices in your client's currency and see what's outstanding." },
        { icon: "bar-chart", title: "A clear view of your month", description: "Open opportunities, active projects and expected income in one dashboard." },
      ],
    },
    workflow: {
      heading: "A typical client, start to finish",
      steps: [
        { title: "Capture the inquiry", description: "Log the lead with the service they want and where they came from." },
        { title: "Send a proposal", description: "Choose your services, set the price, and share it professionally." },
        { title: "Deliver the project", description: "Track tasks and deadlines, and keep the client informed through their portal." },
        { title: "Get paid", description: "Invoice from the agreed amount and follow up when it's overdue." },
      ],
    },
    modules: ["client-management", "proposals", "invoicing", "scheduling"],
    dayInLife: {
      heading: "A day as an independent professional",
      description: "How Zameel fits into an ordinary working day.",
      items: [
        { time: "09:00", title: "Check the dashboard", description: "Two inquiries came in overnight; both are logged with the service requested." },
        { time: "10:30", title: "Send a proposal", description: "Build a quotation from your packages and share it in the client's language." },
        { time: "14:00", title: "Deliver the work", description: "Mark the milestone complete; the client sees the update in their portal." },
        { time: "17:00", title: "Invoice and close the day", description: "Create the milestone invoice and see tomorrow's appointments." },
      ],
    },
    snapshot: { heading: "Your month at a glance", stats: [{ label: "Active clients", value: "6" }, { label: "Open proposals", value: "QAR 23,500" }, { label: "Outstanding", value: "QAR 8,400" }], note: "Illustrative sample data" },
    cta: {
      heading: "Run your independent business like a business.",
      description: "Request early access and see how Zameel fits the way you already work.",
    },
  },
  {
    slug: "agencies",
    name: "Agencies",
    icon: "building",
    heading: "Run every account from one connected workspace.",
    summary:
      "Bring client relationships, project delivery and team workflows into one connected business experience.",
    meta: {
      title: "Zameel for Agencies | Project & Client Management Software",
      description:
        "Zameel helps marketing, design and digital agencies in the Middle East manage client accounts, proposals, projects, team work and invoicing in one workspace.",
    },
    hero: {
      eyebrow: "Zameel for Agencies",
      heading: "Every account, every project, one source of truth.",
      description:
        "From pitch to delivery to billing, Zameel keeps your agency's client work connected, so account managers, creatives and finance all see the same picture.",
    },
    challenges: {
      heading: "The agency problem",
      items: [
        "Client context is spread across chat groups, decks and shared drives.",
        "Scope agreed in the proposal drifts from what the project team delivers.",
        "Finance chases account managers to find out what can be invoiced.",
        "New team members take weeks to understand where each client stands.",
      ],
    },
    howItHelps: {
      heading: "How Zameel helps",
      items: [
        { icon: "users", title: "Account records the whole team shares", description: "Contacts, history, agreements and projects for each client, visible to those who need it." },
        { icon: "kanban", title: "Projects linked to scope", description: "Projects start from the accepted proposal, so delivery and billing stay aligned." },
        { icon: "layout", title: "A branded client portal", description: "Clients review proposals, follow progress and find invoices without a weekly status email." },
        { icon: "bar-chart", title: "Pipeline and revenue visibility", description: "Open opportunities, active retainers and outstanding balances across all accounts." },
      ],
    },
    workflow: {
      heading: "How an agency uses Zameel",
      steps: [
        { title: "Qualify the lead", description: "Track new business through your pipeline stages." },
        { title: "Pitch and agree", description: "Issue the proposal and agreement, bilingual where needed." },
        { title: "Deliver as a team", description: "Plan tasks and milestones, assign work across the team and track progress." },
        { title: "Bill and report", description: "Invoice milestones or retainers and review account performance." },
      ],
    },
    modules: ["client-management", "project-management", "client-portal", "insights"],
    dayInLife: {
      heading: "A day in an agency on Zameel",
      description: "Account, delivery and finance working from the same records.",
      items: [
        { time: "09:00", title: "Pipeline review", description: "New business and open proposals across all accounts, in one view." },
        { time: "11:00", title: "Kickoff", description: "An accepted proposal becomes a project; tasks are assigned to the team." },
        { time: "15:00", title: "Client check-in", description: "The account manager answers from the record, not from memory." },
        { time: "17:30", title: "Billing", description: "Finance sees which milestones and retainers are ready to invoice." },
      ],
    },
    snapshot: { heading: "Agency overview", stats: [{ label: "Active accounts", value: "14" }, { label: "Projects in delivery", value: "22" }, { label: "Outstanding", value: "AED 96,300" }], note: "Illustrative sample data" },
    cta: {
      heading: "Give your agency one connected workspace.",
      description: "Request early access and tell us about your team. We'll show you how Zameel fits.",
    },
  },
  {
    slug: "consultants",
    name: "Consultants",
    icon: "lightbulb",
    heading: "Run every engagement with clarity, from proposal to invoice.",
    summary:
      "Manage client engagements, proposals, appointments and deliverables with greater clarity and organization.",
    meta: {
      title: "Zameel for Consultants | Engagement & Client Management",
      description:
        "Zameel helps consultants and advisory professionals manage engagements, proposals, appointments, deliverables and invoices in one organized, bilingual workspace.",
    },
    hero: {
      eyebrow: "Zameel for Consultants",
      heading: "Engagements that run as well as your advice.",
      description:
        "Zameel organizes each engagement around the client: the proposal that won it, the sessions scheduled, the deliverables promised and the invoices that follow.",
    },
    challenges: {
      heading: "What gets in the way",
      items: [
        "Engagement scope, timelines and fees are scattered across emails and documents.",
        "Sessions and workshops are booked in one calendar, deliverables tracked in another.",
        "Follow-up proposals for existing clients start from scratch every time.",
        "Invoices for retainers and milestones are easy to delay and hard to track.",
      ],
    },
    howItHelps: {
      heading: "How Zameel helps",
      items: [
        { icon: "file-text", title: "Structured proposals", description: "Define scope, phases and fees clearly, and reuse what works." },
        { icon: "calendar", title: "Sessions linked to engagements", description: "Appointments and deadlines belong to the client and project they serve." },
        { icon: "file-signature", title: "Agreements on record", description: "Keep engagement letters and terms attached to the work." },
        { icon: "receipt", title: "Milestone and retainer invoicing", description: "Invoice on schedule and see outstanding balances across clients." },
      ],
    },
    workflow: {
      heading: "An engagement in Zameel",
      steps: [
        { title: "Scope the engagement", description: "Prepare a proposal with phases, deliverables and fees." },
        { title: "Confirm the agreement", description: "Record the engagement terms and start date." },
        { title: "Deliver and meet", description: "Schedule sessions, track deliverables and share updates through the portal." },
        { title: "Invoice and review", description: "Bill each milestone and review what each engagement has brought in." },
      ],
    },
    modules: ["proposals", "scheduling", "contracts", "invoicing"],
    dayInLife: {
      heading: "A day in a consulting practice",
      description: "Engagements, sessions and invoices in step.",
      items: [
        { time: "08:30", title: "Prepare for the session", description: "The engagement record shows scope, previous notes and open deliverables." },
        { time: "10:00", title: "Workshop", description: "The session was booked against the engagement, with a reminder sent the day before." },
        { time: "13:00", title: "Follow-up proposal", description: "A phase-two proposal starts from the original engagement." },
        { time: "16:00", title: "Milestone invoice", description: "Phase one is complete; the invoice uses the agreed fee." },
      ],
    },
    snapshot: { heading: "Practice overview", stats: [{ label: "Active engagements", value: "5" }, { label: "Sessions this week", value: "7" }, { label: "Outstanding", value: "SAR 42,000" }], note: "Illustrative sample data" },
    cta: {
      heading: "Bring structure to every engagement.",
      description: "Request early access and see how Zameel supports consulting work.",
    },
  },
  {
    slug: "creatives",
    name: "Creative Professionals",
    icon: "camera",
    heading: "Spend more time creating.",
    summary:
      "Simplify bookings, project communication, agreements and business administration.",
    meta: {
      title: "Zameel for Creative Professionals | Bookings & Invoices",
      description:
        "Zameel helps photographers, videographers, designers and event professionals manage bookings, proposals, agreements, projects and invoices in one place.",
    },
    hero: {
      eyebrow: "Zameel for Creative Professionals",
      heading: "Less admin between you and the work you love.",
      description:
        "Whether you shoot weddings, design brands or plan events, Zameel keeps bookings, proposals, agreements and payments organized so creativity gets your attention.",
    },
    challenges: {
      heading: "Familiar frustrations",
      items: [
        "Booking requests come from every channel, and dates get double-checked by hand.",
        "Packages and pricing are re-explained in every conversation.",
        "Agreements and deposits are tracked in chat threads.",
        "Delivering files and final invoices means a flurry of messages at the end.",
      ],
    },
    howItHelps: {
      heading: "How Zameel helps",
      items: [
        { icon: "calendar", title: "Bookings on one calendar", description: "Every shoot, event or session is linked to its client and project." },
        { icon: "file-text", title: "Packages as proposals", description: "Turn your packages into clear, bilingual proposals and quotations." },
        { icon: "file-signature", title: "Agreements and deposits on record", description: "Keep terms, dates and deposit invoices organized per booking." },
        { icon: "layout", title: "A portal for deliveries", description: "Clients find agreements, updates, files and invoices in one branded place." },
      ],
    },
    workflow: {
      heading: "From booking request to final delivery",
      steps: [
        { title: "Receive the request", description: "Capture the date, service and budget as a lead." },
        { title: "Quote the package", description: "Share a proposal with your packages and terms." },
        { title: "Confirm and schedule", description: "Record the agreement, invoice the deposit and book the date." },
        { title: "Deliver and close", description: "Share deliverables through the portal and issue the final invoice." },
      ],
    },
    modules: ["scheduling", "proposals", "contracts", "client-portal"],
    dayInLife: {
      heading: "A day in a creative studio",
      description: "From booking request to delivery.",
      items: [
        { time: "09:00", title: "Booking requests", description: "Three date requests logged as leads with service and budget." },
        { time: "11:00", title: "Quote the package", description: "A bilingual proposal with your packages and terms is shared." },
        { time: "13:00", title: "Confirm and book", description: "Agreement recorded, deposit invoiced, date on the calendar." },
        { time: "18:00", title: "Deliver", description: "Final files shared through the portal with the closing invoice." },
      ],
    },
    snapshot: { heading: "Studio overview", stats: [{ label: "Bookings this month", value: "9" }, { label: "Deposits received", value: "QAR 12,600" }, { label: "Deliveries due", value: "4" }], note: "Illustrative sample data" },
    cta: {
      heading: "Keep the business side of creativity simple.",
      description: "Request early access and tell us what you create.",
    },
  },
  {
    slug: "small-businesses",
    name: "Small Businesses",
    icon: "building",
    heading: "Organized, professional workflows that grow with you.",
    summary:
      "Build organized, professional workflows that support your business as it grows.",
    meta: {
      title: "CRM & Business Management Software for Small Businesses | Zameel",
      description:
        "Zameel gives small and medium service businesses in the Middle East one workspace for clients, quotations, projects, scheduling, invoicing and reporting.",
    },
    hero: {
      eyebrow: "Zameel for Small Businesses",
      heading: "The structure of a bigger company, without the complexity.",
      description:
        "Zameel helps service businesses organize clients, quotations, work and invoices in one system that your team can actually use, in Arabic and English.",
    },
    challenges: {
      heading: "Growing pains",
      items: [
        "Client information lives with individual staff members rather than the business.",
        "Quotations, jobs and invoices are handled in three different tools.",
        "It's hard to see which jobs are active, overdue or waiting on the client.",
        "Reporting means collecting numbers from everyone at the end of the month.",
      ],
    },
    howItHelps: {
      heading: "How Zameel helps",
      items: [
        { icon: "users", title: "A shared client database", description: "Client records, history and documents belong to the business, not to one inbox." },
        { icon: "workflow", title: "Consistent processes", description: "Quotation, agreement, job and invoice follow the same steps for every client." },
        { icon: "kanban", title: "Work visibility", description: "See every active job, its progress and what's due this week." },
        { icon: "bar-chart", title: "Reports without the chase", description: "Revenue, outstanding balances and pipeline from the work already recorded." },
      ],
    },
    workflow: {
      heading: "How a small business runs on Zameel",
      steps: [
        { title: "Record the inquiry", description: "Every request becomes a lead with the right details." },
        { title: "Send the quotation", description: "Price the job in your client's currency and language." },
        { title: "Schedule and deliver", description: "Plan the work, book the dates and track progress." },
        { title: "Invoice and review", description: "Bill the job and see the month's numbers at a glance." },
      ],
    },
    modules: ["client-management", "proposals", "automation", "insights"],
    dayInLife: {
      heading: "A day in a small service business",
      description: "One system the whole team can use.",
      items: [
        { time: "08:30", title: "Morning review", description: "Active jobs, due dates and inquiries waiting for a reply." },
        { time: "10:00", title: "Quotation", description: "A quotation is prepared from the price list and shared with the customer." },
        { time: "14:00", title: "Scheduling", description: "The job is booked and the team can see it on the calendar." },
        { time: "17:00", title: "Invoicing", description: "Completed jobs are invoiced and the month's numbers update." },
      ],
    },
    snapshot: { heading: "Business overview", stats: [{ label: "Jobs this month", value: "31" }, { label: "Quotes awaiting reply", value: "8" }, { label: "Outstanding", value: "KWD 3,900" }], note: "Illustrative sample data" },
    cta: {
      heading: "Give your business one place to run from.",
      description: "Request early access and we'll help you map your current process onto Zameel.",
    },
  },
];
