import type { Feature } from "../types";

export const features: Feature[] = [
  {
    slug: "client-management",
    name: "Client Management",
    icon: "users",
    heading: "Build stronger client relationships.",
    summary:
      "Organize client information, inquiries, communications and project history in one central workspace. Stay informed about every relationship without searching through disconnected tools.",
    ctaLabel: "Explore Client Management",
    meta: {
      title: "Client Management & CRM Software for Service Businesses | Zameel",
      description:
        "Keep every client record, inquiry and conversation in one organized workspace. Client management software built for freelancers and agencies in the Middle East.",
    },
    hero: {
      eyebrow: "Client Management",
      heading: "Every client, every detail, in one place.",
      description:
        "Zameel gives each client a single, organized record: contact details, inquiries, notes, proposals, projects and invoices, connected so you always know where a relationship stands.",
    },
    capabilities: [
      {
        icon: "users",
        title: "Organized client records",
        description:
          "Store contact details, company information, preferred language and notes for every client and lead, in Arabic or English.",
      },
      {
        icon: "workflow",
        title: "Inquiry to client in one step",
        description:
          "Capture new inquiries, qualify them and convert them into client records without retyping anything.",
      },
      {
        icon: "kanban",
        title: "A clear pipeline",
        description:
          "Track leads and opportunities through the stages that match your business, from first contact to confirmed work.",
      },
      {
        icon: "file-text",
        title: "Complete relationship history",
        description:
          "See proposals, contracts, projects, appointments and invoices for each client together, instead of across five apps.",
      },
    ],
    workflow: {
      heading: "From inquiry to long-term client",
      description: "A typical week with client management in Zameel.",
      steps: [
        "A new inquiry arrives and is captured as a lead with the service they're interested in.",
        "You add notes after the first call and move the lead to the next stage of your pipeline.",
        "When the client confirms, their record becomes the home for the proposal, project and invoices.",
        "Months later, a returning client's full history is one click away.",
      ],
    },
    connects: {
      heading: "The foundation for everything else",
      description:
        "Client records are the center of your Zameel workspace. Proposals, projects, appointments and invoices all attach to the client, so context is never lost.",
      related: ["proposals", "project-management", "invoicing", "client-portal"],
    },
    comparison: {
      heading: "Client records, before and after Zameel",
      description: "The same relationship, managed two ways.",
      rows: [
        { before: "Contact details spread across phone, email and chat apps.", after: "One record per client with contacts, notes and preferences." },
        { before: "No clear picture of which leads are waiting on you.", after: "A pipeline that shows every opportunity and its next step." },
        { before: "History reconstructed from old messages.", after: "Proposals, projects and invoices listed under the client." },
        { before: "Handover means forwarding a pile of emails.", after: "A teammate opens the record and is up to speed." },
      ],
    },
    faqs: [
      {
        question: "Can I keep client details in both Arabic and English?",
        answer:
          "Yes. Client names, company details and notes can be written in either language, and the workspace supports right-to-left and left-to-right layouts.",
      },
      {
        question: "Is there a limit to how many clients I can manage?",
        answer:
          "Zameel is designed to handle growing client lists. Any limits by plan will be stated transparently on the pricing page when plans are finalized.",
      },
      {
        question: "Can I import clients from a spreadsheet?",
        answer:
          "Import tooling is planned as part of onboarding. During early access, our team will help you bring existing client lists into Zameel.",
      },
    ],
  },
  {
    slug: "project-management",
    name: "Project Management",
    icon: "kanban",
    heading: "Keep every project moving.",
    summary:
      "Organize tasks, deadlines, deliverables and project progress. Know what is happening, what comes next and what needs your attention.",
    ctaLabel: "Explore Project Management",
    meta: {
      title: "Project Management for Agencies & Freelancers | Zameel",
      description:
        "Plan tasks, deadlines and deliverables for every client project in Zameel. See progress at a glance and keep clients informed without extra tools.",
    },
    hero: {
      eyebrow: "Project Management",
      heading: "Know what's happening, and what's next.",
      description:
        "Zameel turns confirmed work into structured projects with tasks, deadlines and deliverables, linked to the client, the agreement and the invoices behind them.",
    },
    capabilities: [
      {
        icon: "kanban",
        title: "Tasks and milestones",
        description: "Break projects into tasks with owners, due dates and status, grouped by milestone or phase.",
      },
      {
        icon: "calendar",
        title: "Deadlines you can see",
        description: "Upcoming due dates appear on your dashboard and calendar so nothing slips quietly.",
      },
      {
        icon: "bar-chart",
        title: "Progress at a glance",
        description: "Each project shows completion, outstanding tasks and what is waiting on the client.",
      },
      {
        icon: "file-text",
        title: "Deliverables and files in context",
        description: "Keep briefs, drafts and final files attached to the project they belong to.",
      },
    ],
    workflow: {
      heading: "A project from kickoff to delivery",
      description: "How project management fits into the rest of your work.",
      steps: [
        "An accepted proposal becomes a project with the agreed scope already in place.",
        "You plan tasks and deadlines and, on a team plan, assign work to team members.",
        "Progress updates as tasks are completed, and clients can follow along in their portal.",
        "When the last deliverable is approved, the final invoice is one step away.",
      ],
    },
    connects: {
      heading: "Connected to the commercial side",
      description:
        "Projects in Zameel start from proposals and end in invoices, so the scope you sold, the work you deliver and the amount you bill always line up.",
      related: ["proposals", "scheduling", "client-portal", "invoicing"],
    },
    comparison: {
      heading: "Project work, before and after Zameel",
      description: "From scattered to-do lists to one plan.",
      rows: [
        { before: "Tasks in a notes app, deadlines in your head.", after: "Tasks with owners, due dates and milestones in one place." },
        { before: "Clients ask for updates by message.", after: "Progress visible to the client in their portal." },
        { before: "Scope agreed in the proposal gets lost.", after: "The project starts from the accepted scope." },
        { before: "Final invoice delayed because nobody noticed delivery.", after: "Completion leads straight to the final invoice." },
      ],
    },
    faqs: [
      {
        question: "Can I run several projects for the same client?",
        answer: "Yes. A client can have any number of projects, each with its own tasks, files and invoices.",
      },
      {
        question: "Does Zameel support team task assignment?",
        answer:
          "Assigning tasks to team members is part of the team functionality planned for the Business plan. Independent professionals can use the same project tools on their own.",
      },
    ],
  },
  {
    slug: "proposals",
    name: "Proposals & Quotations",
    icon: "file-text",
    heading: "Turn opportunities into business.",
    summary:
      "Create professional proposals and quotations that clearly communicate your services, deliverables and pricing. Make it easier for clients to understand your offer and take the next step.",
    ctaLabel: "Explore Proposals",
    meta: {
      title: "Proposal & Quotation Software for Freelancers | Zameel",
      description:
        "Create clear, professional proposals and quotations in Arabic or English with Zameel. Present services, deliverables and pricing in regional currencies.",
    },
    hero: {
      eyebrow: "Proposals & Quotations",
      heading: "Proposals that are easy to say yes to.",
      description:
        "Build proposals and quotations from your own services, present pricing clearly in your client's currency and language, and track where each opportunity stands.",
    },
    capabilities: [
      {
        icon: "file-text",
        title: "Proposals and quotations from your services",
        description: "Reuse your service descriptions and pricing so each document takes minutes, not an afternoon.",
      },
      {
        icon: "languages",
        title: "Bilingual documents",
        description: "Prepare documents in Arabic or English to match how each client prefers to work.",
      },
      {
        icon: "receipt",
        title: "Regional currencies",
        description: "Quote in the currencies your clients use, including QAR, AED, SAR, KWD, BHD, OMR, EGP and USD.",
      },
      {
        icon: "eye",
        title: "Status you can follow",
        description: "See which proposals are drafted, sent, viewed or accepted without chasing through email threads.",
      },
    ],
    workflow: {
      heading: "From inquiry to accepted proposal",
      description: "A simple flow that keeps the commercial conversation organized.",
      steps: [
        "Start a proposal from the client's inquiry, with their details already filled in.",
        "Add services, deliverables, timelines and pricing from your library.",
        "Share the proposal and track when the client has viewed it.",
        "On acceptance, move straight to the agreement and project setup.",
      ],
    },
    connects: {
      heading: "Where the client journey begins",
      description:
        "An accepted proposal in Zameel carries its scope and pricing forward into the contract, the project plan and the invoices, so nothing is re-entered.",
      related: ["client-management", "contracts", "project-management", "invoicing"],
    },
    comparison: {
      heading: "Proposals, before and after Zameel",
      description: "Less rebuilding, more winning.",
      rows: [
        { before: "Every proposal starts from last month's document.", after: "Proposals built from your service library in minutes." },
        { before: "Pricing retyped and occasionally wrong.", after: "Prices pulled from services, totals calculated for you." },
        { before: "No idea whether the client has opened it.", after: "Status from draft to accepted, visible at a glance." },
        { before: "Accepted scope copied by hand into the project.", after: "Acceptance carries the scope into agreement and project." },
      ],
    },
    faqs: [
      {
        question: "What is the difference between a proposal and a quotation in Zameel?",
        answer:
          "A quotation focuses on itemized pricing. A proposal adds context such as scope, approach, timeline and terms. Both are created from the same service library and can be issued in either language.",
      },
      {
        question: "Can clients accept proposals online?",
        answer:
          "Clients can review the proposals you share with them, and you can record their acceptance. Online acceptance and electronic signatures will be described once we have reviewed how they stand legally in each market.",
      },
    ],
  },
  {
    slug: "contracts",
    name: "Contracts",
    icon: "file-signature",
    heading: "Start every project with clarity.",
    summary:
      "Keep agreements, project expectations and important documents organized throughout the client journey.",
    ctaLabel: "Explore Contracts",
    meta: {
      title: "Contract & Agreement Management Software | Zameel",
      description:
        "Keep client agreements, scopes and important documents organized and linked to each project in Zameel, so expectations are clear from day one.",
    },
    hero: {
      eyebrow: "Contracts",
      heading: "Agreements that stay attached to the work.",
      description:
        "Keep your agreements, scope documents and terms organized alongside the client and project they belong to, so everyone works from the same understanding.",
    },
    capabilities: [
      {
        icon: "file-signature",
        title: "Agreement records",
        description: "Store each agreement with its scope, dates, value and status, linked to the client and project.",
      },
      {
        icon: "file-text",
        title: "Reusable terms",
        description: "Keep your standard terms and clauses ready to include in new agreements.",
      },
      {
        icon: "eye",
        title: "Clear status",
        description: "See which agreements are drafted, awaiting the client, active or completed.",
      },
      {
        icon: "lock",
        title: "Documents in one safe place",
        description: "Upload signed copies and related documents so they are never lost in an inbox.",
      },
    ],
    workflow: {
      heading: "From accepted proposal to active agreement",
      description: "Keeping the paperwork in step with the project.",
      steps: [
        "An accepted proposal creates the basis for the agreement: scope, timeline and value.",
        "Add your standard terms and any project-specific conditions.",
        "Share the agreement with the client and record its status.",
        "Attach the confirmed copy, and the project is ready to begin.",
      ],
    },
    connects: {
      heading: "The bridge between selling and delivering",
      description:
        "Agreements in Zameel sit between the proposal and the project, keeping scope, dates and payment terms consistent across all three.",
      related: ["proposals", "project-management", "invoicing", "client-portal"],
    },
    comparison: {
      heading: "Agreements, before and after Zameel",
      description: "Paperwork that keeps pace with the work.",
      rows: [
        { before: "Signed PDFs buried in email threads.", after: "Each agreement stored with the client and project." },
        { before: "Terms rewritten for every job.", after: "Reusable standard terms and clauses." },
        { before: "Unclear which agreements are still open.", after: "Draft, awaiting client, active and completed states." },
        { before: "Payment terms differ between proposal and contract.", after: "Scope, dates and terms stay consistent across documents." },
      ],
    },
    faqs: [
      {
        question: "Does Zameel provide electronic signatures?",
        answer:
          "Zameel organizes your agreements and their status. Electronic signatures, and their legal standing in each country, will be described clearly once reviewed. Until then, you can attach agreements signed through your usual process.",
      },
      {
        question: "Can I use my own contract templates?",
        answer: "Yes. Your standard terms and templates can be stored and reused for new agreements.",
      },
    ],
  },
  {
    slug: "invoicing",
    name: "Invoicing & Payments",
    icon: "receipt",
    heading: "Make managing your finances simpler.",
    summary:
      "Create professional invoices, monitor payment statuses and keep track of outstanding balances from your business workspace.",
    ctaLabel: "Explore Invoicing",
    meta: {
      title: "Invoicing Software for Freelancers & Small Business | Zameel",
      description:
        "Create professional invoices in regional currencies, track payment status and see outstanding balances in one place. Invoicing built for the Middle East.",
    },
    hero: {
      eyebrow: "Invoicing & Payments",
      heading: "Professional invoices. Clear balances.",
      description:
        "Create invoices from the work you've agreed, issue them in your client's currency and language, and always know what has been paid and what is still outstanding.",
    },
    capabilities: [
      {
        icon: "receipt",
        title: "Invoices from your projects",
        description: "Generate invoices from accepted proposals and project milestones instead of starting from a blank page.",
      },
      {
        icon: "languages",
        title: "Bilingual, branded documents",
        description: "Issue invoices in Arabic or English with your business details and branding.",
      },
      {
        icon: "bar-chart",
        title: "Payment status and balances",
        description: "Track each invoice from draft to paid, and see your total outstanding balance at a glance.",
      },
      {
        icon: "workflow",
        title: "Reminders for overdue invoices",
        description: "Set reminders for invoices that pass their due date so follow-ups don't depend on memory.",
      },
    ],
    workflow: {
      heading: "From milestone to payment",
      description: "Invoicing that follows the shape of your projects.",
      steps: [
        "A milestone is completed, and an invoice is created from the agreed amount.",
        "The invoice is issued to the client in their preferred language and currency.",
        "Its status is tracked from sent to paid as you record payments.",
        "Outstanding balances and recent payments appear on your dashboard and reports.",
      ],
    },
    connects: {
      heading: "Closing the loop",
      description:
        "Because invoices come from proposals and projects, the amount billed always matches the work agreed, and your business insights reflect reality.",
      related: ["proposals", "project-management", "insights", "automation"],
    },
    comparison: {
      heading: "Invoicing, before and after Zameel",
      description: "Clear money, less chasing.",
      rows: [
        { before: "Invoices created in a spreadsheet template.", after: "Invoices generated from agreed amounts and milestones." },
        { before: "Outstanding balances tallied by hand.", after: "Outstanding and paid totals always up to date." },
        { before: "Overdue follow-ups depend on remembering.", after: "Reminders prepared when an invoice passes its due date." },
        { before: "Clients ask which invoices are still open.", after: "Invoice status visible in the client portal." },
      ],
    },
    faqs: [
      {
        question: "Can clients pay online through Zameel?",
        answer:
          "Online payment collection depends on the payment providers available in each country. We'll list supported providers, countries and any fees once each integration is confirmed. Until then, invoices carry your own payment instructions, such as bank transfer details.",
      },
      {
        question: "Does Zameel handle VAT or electronic invoicing requirements?",
        answer:
          "Invoices can include the tax lines you configure. Zameel does not yet claim compliance with any country's VAT or e-invoicing rules. If and when support for a specific country is confirmed, we'll document it clearly.",
      },
      {
        question: "Which currencies are supported?",
        answer: "Zameel is designed to support the currencies used across the region, including QAR, AED, SAR, KWD, BHD, OMR, EGP, LBP, USD and EUR. The final list will be confirmed at launch.",
      },
    ],
  },
  {
    slug: "scheduling",
    name: "Scheduling",
    icon: "calendar",
    heading: "Make time for what matters.",
    summary:
      "Organize appointments, meetings and important project dates without losing track of your schedule.",
    ctaLabel: "Explore Scheduling",
    meta: {
      title: "Appointment Scheduling Software for Service Businesses | Zameel",
      description:
        "Keep client meetings, appointments and project deadlines on one calendar in Zameel, connected to the clients and projects they belong to.",
    },
    hero: {
      eyebrow: "Scheduling",
      heading: "One calendar for clients, projects and deadlines.",
      description:
        "See your appointments, meetings and project dates together, each linked to the client and work it relates to, so your day and your business stay in sync.",
    },
    capabilities: [
      {
        icon: "calendar",
        title: "Appointments linked to clients",
        description: "Schedule calls, shoots, site visits and meetings against the right client and project.",
      },
      {
        icon: "kanban",
        title: "Project dates on the same calendar",
        description: "Task deadlines and milestones appear next to your appointments.",
      },
      {
        icon: "workflow",
        title: "Reminders before it's time",
        description: "Get reminded ahead of appointments and deadlines so you arrive prepared.",
      },
      {
        icon: "map-pin",
        title: "Regional working week",
        description: "Calendar views designed around your local working week and holidays.",
      },
    ],
    workflow: {
      heading: "A week in your calendar",
      description: "Scheduling that connects to the rest of your business.",
      steps: [
        "A new inquiry turns into a discovery call booked against the lead.",
        "Project kickoff and review meetings are scheduled from the project itself.",
        "Deadlines appear alongside meetings so you can plan realistic weeks.",
        "Reminders keep you on time and prepared.",
      ],
    },
    connects: {
      heading: "Time, connected to work",
      description:
        "Every appointment in Zameel belongs to a client or project, so your calendar is never a separate silo from the work it represents.",
      related: ["client-management", "project-management", "automation", "client-portal"],
    },
    comparison: {
      heading: "Scheduling, before and after Zameel",
      description: "A calendar that knows your clients.",
      rows: [
        { before: "Meetings in one calendar, deadlines in another.", after: "Appointments and project dates on one calendar." },
        { before: "Appointments with no link to the project.", after: "Every appointment belongs to a client or project." },
        { before: "Preparation starts when the meeting starts.", after: "Reminders ahead of time, with the context attached." },
        { before: "Weekend and holiday differences cause mix-ups.", after: "Views designed around the regional working week." },
      ],
    },
    faqs: [
      {
        question: "Can clients book appointments themselves?",
        answer:
          "Client self-booking is planned as part of the client portal. We'll confirm it once it is released.",
      },
      {
        question: "Does Zameel sync with Google Calendar or Outlook?",
        answer:
          "Calendar integrations are on the roadmap. We'll list supported integrations once they are available and tested.",
      },
    ],
  },
  {
    slug: "automation",
    name: "Workflow Automation",
    icon: "workflow",
    heading: "Let routine work take care of itself.",
    summary:
      "Simplify repetitive administrative tasks through connected workflows, reminders and supported automations.",
    ctaLabel: "Explore Automation",
    meta: {
      title: "Business Workflow Automation for Small Teams | Zameel",
      description:
        "Automate reminders, follow-ups and routine steps in your client workflow with Zameel, so admin work happens on time without manual effort.",
    },
    hero: {
      eyebrow: "Workflow Automation",
      heading: "The admin that used to depend on memory.",
      description:
        "Zameel handles the routine steps between stages, such as reminders, follow-ups and status changes, so your process runs consistently for every client.",
    },
    capabilities: [
      {
        icon: "workflow",
        title: "Stage-based workflows",
        description: "Define what happens when a lead is qualified, a proposal is accepted or a project is completed.",
      },
      {
        icon: "calendar",
        title: "Reminders and follow-ups",
        description: "Automatic reminders for unanswered proposals, upcoming appointments and overdue invoices.",
      },
      {
        icon: "file-text",
        title: "Templates that fill themselves",
        description: "Reusable templates for proposals, agreements and messages that pull in client and project details.",
      },
      {
        icon: "check",
        title: "Consistent client experience",
        description: "Every client gets the same timely, professional steps, no matter how busy the week is.",
      },
    ],
    workflow: {
      heading: "What automation looks like in practice",
      description: "Small, reliable steps that add up.",
      steps: [
        "A proposal hasn't been viewed in three days: a follow-up reminder appears on your dashboard.",
        "A proposal is accepted: the project is created and a kickoff task is scheduled.",
        "An invoice passes its due date: a reminder is prepared for you to send.",
        "A project is completed: a closing checklist appears, including the final invoice.",
      ],
    },
    connects: {
      heading: "The glue between modules",
      description:
        "Automation in Zameel works across clients, proposals, projects, scheduling and invoicing, which is only possible because they live in one workspace.",
      related: ["proposals", "invoicing", "scheduling", "project-management"],
    },
    comparison: {
      heading: "Admin work, before and after Zameel",
      description: "Routine steps that run themselves.",
      rows: [
        { before: "Follow-ups happen when you remember.", after: "Reminders for unanswered proposals and overdue invoices." },
        { before: "New projects set up from scratch every time.", after: "Acceptance creates the project and its kickoff task." },
        { before: "Messages and documents retyped per client.", after: "Templates filled with client and project details." },
        { before: "Busy weeks mean steps get skipped.", after: "The same professional steps for every client, every time." },
      ],
    },
    faqs: [
      {
        question: "Does Zameel send messages to my clients automatically?",
        answer:
          "Zameel prepares reminders and follow-ups for you inside your workspace. Sending channels such as email or WhatsApp, and whether sending is automatic or one click, will be documented as each channel is confirmed. We don't list a channel as available before it is.",
      },
      {
        question: "Can I customize the automations?",
        answer: "Yes. Workflows are built around your pipeline stages and project phases, so you decide which steps run and when.",
      },
    ],
  },
  {
    slug: "client-portal",
    name: "Client Portal",
    icon: "layout",
    heading: "Give your clients a better experience.",
    summary:
      "Provide clients with a dedicated space to access relevant project information, documents and updates.",
    ctaLabel: "Explore Client Portal",
    meta: {
      title: "Client Portal Software for Agencies & Freelancers | Zameel",
      description:
        "Give each client a private space to view proposals, agreements, project progress and invoices. Zameel's client portal is bilingual and built for the region.",
    },
    hero: {
      eyebrow: "Client Portal",
      heading: "A professional space for every client.",
      description:
        "Clients see their proposals, agreements, project updates and invoices in one private, branded place, in the language they prefer, instead of searching through email.",
    },
    capabilities: [
      {
        icon: "layout",
        title: "Everything in one place for the client",
        description: "Proposals, agreements, project progress, files and invoices, organized per project.",
      },
      {
        icon: "languages",
        title: "Arabic and English",
        description: "Each client experiences the portal in their preferred language and direction.",
      },
      {
        icon: "sparkles",
        title: "Your brand, not ours",
        description: "Present your business name, logo and colors so the experience feels like yours.",
      },
      {
        icon: "lock",
        title: "Private by design",
        description: "Clients only see what belongs to them, and you control what is shared.",
      },
    ],
    workflow: {
      heading: "What the client sees",
      description: "A calmer experience on the other side of the relationship.",
      steps: [
        "The client receives access to their portal when their first proposal is shared.",
        "They review the proposal and agreement without hunting through attachments.",
        "During the project, they follow progress and find files when they need them.",
        "Invoices and their status are visible, which reduces back-and-forth about payments.",
      ],
    },
    connects: {
      heading: "A window into your workspace",
      description:
        "The portal shows clients a curated view of the same proposals, projects and invoices you manage in Zameel, with no duplicate data to maintain.",
      related: ["proposals", "contracts", "project-management", "invoicing"],
    },
    comparison: {
      heading: "The client experience, before and after Zameel",
      description: "What your clients see.",
      rows: [
        { before: "Attachments scattered across emails and chats.", after: "Proposals, agreements, files and invoices in one place." },
        { before: "Clients ask for status updates.", after: "Progress and next steps visible at any time." },
        { before: "Documents in the wrong language for the client.", after: "Each client sees the portal in their preferred language." },
        { before: "Generic links that feel like someone else's tool.", after: "Your name, logo and colours on the client's space." },
      ],
    },
    faqs: [
      {
        question: "Do my clients need to create an account?",
        answer:
          "Clients access their portal through a private invitation. The exact sign-in method will be documented as the portal is rolled out.",
      },
      {
        question: "Can I control what each client sees?",
        answer: "Yes. You decide which documents, updates and files are shared with each client.",
      },
    ],
  },
  {
    slug: "insights",
    name: "Business Insights",
    icon: "bar-chart",
    heading: "Understand your business at a glance.",
    summary:
      "Access organized information about your projects, client activity and financial performance to make more informed business decisions.",
    ctaLabel: "Explore Business Insights",
    meta: {
      title: "Business Reports & Insights for Service Businesses | Zameel",
      description:
        "See revenue, outstanding balances, project status and client activity in clear reports. Zameel turns everyday work into business insight.",
    },
    hero: {
      eyebrow: "Business Insights",
      heading: "The numbers behind your work, without the spreadsheet.",
      description:
        "Because your proposals, projects and invoices already live in Zameel, your reports build themselves: revenue, outstanding balances, pipeline and project health.",
    },
    capabilities: [
      {
        icon: "bar-chart",
        title: "Financial overview",
        description: "Invoiced, paid and outstanding amounts by period, client and currency.",
      },
      {
        icon: "kanban",
        title: "Pipeline and proposals",
        description: "How many opportunities are open, their value and how proposals are converting.",
      },
      {
        icon: "calendar",
        title: "Project health",
        description: "Active projects, approaching deadlines and work waiting on clients.",
      },
      {
        icon: "users",
        title: "Client activity",
        description: "Your most active clients, returning clients and relationships going quiet.",
      },
    ],
    workflow: {
      heading: "Insight without extra effort",
      description: "Reports that reflect the work you already track.",
      steps: [
        "Every proposal, project and invoice you create feeds the reports automatically.",
        "Your dashboard shows the headline numbers each time you sign in.",
        "Monthly, you review revenue, outstanding balances and pipeline in one view.",
        "You make decisions on pricing, capacity and follow-ups based on real activity.",
      ],
    },
    connects: {
      heading: "Built on everything else",
      description:
        "Insights only work because clients, proposals, projects and invoices are connected in one workspace. No spreadsheets to maintain, no reconciliation.",
      related: ["invoicing", "proposals", "project-management", "client-management"],
    },
    comparison: {
      heading: "Reporting, before and after Zameel",
      description: "Numbers without the spreadsheet.",
      rows: [
        { before: "Monthly revenue compiled by hand.", after: "Invoiced, paid and outstanding totals by period." },
        { before: "Pipeline value is a guess.", after: "Open proposals and their value in one view." },
        { before: "Problem projects discovered too late.", after: "Approaching deadlines and stalled work surfaced early." },
        { before: "Reports built for the accountant from scratch.", after: "Activity data ready to review or export." },
      ],
    },
    faqs: [
      {
        question: "Can I export reports?",
        answer: "Exporting report data for your accountant or your records is planned. We'll confirm the formats as the feature is released.",
      },
      {
        question: "Are these accounting reports?",
        answer:
          "No. Zameel reports on your business activity: invoices, payments recorded, pipeline and projects. It does not replace accounting software or an accountant.",
      },
    ],
  },
];
