// Copy and pricing for the redesigned marketing site.
// Infinite Studio is not launched yet: its plans and prices are planned and may change.

export const tagline =
  "AI-powered digital solutions and automation for small businesses";

export const paths = [
  {
    num: "01",
    name: "Establish Your Digital Foundation",
    price: "From $3,500",
    unit: "website project",
    tagline:
      "Launch a professional customer experience without paying for technology you do not need.",
    features: [
      "Focused 3–5 page website",
      "AI-assisted build with professional UI/UX refinement",
      "Foundational SEO, analytics, and lead capture",
      "Mobile, accessibility, performance, and launch QA",
      "A year of Infinite Studio Essentials included once it launches",
    ],
  },
  {
    num: "02",
    name: "Connect & Automate Your Business",
    price: "From $2,500",
    unit: "scoped around the workflow",
    tagline:
      "Reduce repetitive work and make the tools you already use operate as one connected system.",
    features: [
      "Workflow and process mapping",
      "AI-assisted intake, routing, and follow-up",
      "CRM, scheduling, billing, and operations connections",
      "Human review, measurement, and team handoff",
    ],
  },
  {
    num: "03",
    name: "Build a Custom Solution",
    price: "Custom scope",
    unit: "delivered in practical phases",
    tagline:
      "Create the portal, internal tool, or digital product your business cannot buy off the shelf.",
    features: [
      "Product strategy and experience design",
      "Web applications and customer portals",
      "Internal operations tools",
      "Iterative launch and ongoing improvement",
    ],
  },
];

export const essentials = {
  name: "Infinite Studio Essentials",
  yearly: "$299",
  monthly: "$29",
  yearlyNote: "About $25 a month. Saves $49 over monthly.",
  monthlyNote: "Billed monthly.",
  note: "First year included with a launch project, starting when Studio launches. No AI assistant.",
  items: [
    "Edit page text, headings and buttons with a live preview",
    "Upload and replace photos, with alt text",
    "Blog posts, dates and list-style content",
    "Draft, publish, and undo from Change history",
    "Business hours, contact details and social links in one place",
    "Hosting and updates for the site we built",
  ],
};

export const studioPlans = [
  {
    badge: "Starter",
    name: "Studio AI Starter",
    monthly: "$49",
    yearly: "$490",
    yearlyNote: "about $41 a month, save $98",
    requests: "60 requests each month",
    tone: "light",
    items: [
      "Assistant with your approval on every change",
      "Edit pages, blog, photos, clinics and venues",
      "Change history and undo",
    ],
  },
  {
    badge: "Popular",
    name: "Studio AI",
    monthly: "$89",
    yearly: "$890",
    yearlyNote: "about $74 a month, save $178",
    requests: "200 requests each month",
    tone: "light",
    items: [
      "Everything in Starter",
      "Suggestions and reminders on your launchpad",
      "Scheduled tasks",
      "Choose what publishes on its own",
      "Connect Claude or ChatGPT",
    ],
  },
  {
    badge: "Most complete",
    name: "Studio AI Pro",
    monthly: "$249",
    yearly: "$2,490",
    yearlyNote: "about $208 a month, save $498",
    requests: "500 requests each month",
    tone: "dark",
    items: [
      "Everything in Studio AI",
      "Email campaigns and automations",
      "Custom agents",
      "Build new Studio pages with AI",
      "Priority help from Infinite Creations",
    ],
  },
];

export const care = {
  name: "Infinite Care",
  price: "$295",
  availability:
    "Add it to Studio AI or Studio AI Pro once Studio launches, or use it on its own for any website, including sites that do not use Infinite Studio. Hosting is included when Care is used on its own. No contract.",
  items: [
    "A monthly review with you of what changed and what to do next",
    "A named person who answers, with a one business day response on urgent issues",
    "A human check on anything risky before it goes live",
    "A short roadmap for the next month or quarter",
    "We watch uptime, backups and security, and fix problems for you",
    "Pause any month",
  ],
};

export const assistantChanges = [
  { title: "Contact page:", detail: "adds Saturday, 9 am to 1 pm, to the hours." },
  { title: "Home page:", detail: "updates the hours in the footer." },
  {
    title: "Email draft:",
    detail: "writes a short note to your list for you to review.",
  },
];

export const studioNav = [
  "Launchpad",
  "Pages",
  "AI assistant",
  "Change history",
  "Weekly report",
  "Leads",
];

export const homeFeatureTiles = [
  {
    tone: "dark",
    icon: "M4 5h16v11H9l-5 4z",
    title: "Ask in plain words",
    text: "Change a page, write a post or fix a photo by describing it, the way you would to a person.",
  },
  {
    tone: "light",
    icon: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
    title: "You stay in control",
    text: "Every change is a draft first. Approve it, edit it or throw it away. Nothing publishes on its own unless you set the rules.",
  },
  {
    tone: "light",
    icon: "M12 3v4M12 17v4M3 12h4M17 12h4M7 7l2.5 2.5M14.5 14.5L17 17M17 7l-2.5 2.5M9.5 14.5L7 17",
    title: "Custom agents on Pro",
    text: "Build agents that handle recurring work, like answering common questions or refreshing seasonal content, within limits you set.",
  },
  {
    tone: "light",
    icon: "M4 20V10M10 20V4M16 20v-7M22 20H2",
    title: "Reports and leads in one place",
    text: "A weekly summary of what changed and who got in touch, with new inquiries waiting in your Leads inbox.",
  },
];

export const studioFeatures = [
  { icon: "M4 5h16v11H9l-5 4z", title: "AI assistant", text: "Update pages, write posts and fix photos by describing what you want. You approve every change.", plan: "Starter and up" },
  { icon: "M5 4h14v16H5zM8 9h8M8 13h8M8 17h5", title: "Simple content editing", text: "Edit your text, photos, posts and dates yourself in a clean editor with a live preview.", plan: "All plans" },
  { icon: "M12 3a6 6 0 0 0-4 10.5V17h8v-3.5A6 6 0 0 0 12 3zM9 21h6", title: "Suggestions and reminders", text: "Studio notices what to fix or improve, and reminds you about dates that matter, right on your launchpad.", plan: "Studio AI and up" },
  { icon: "M4 20V10M10 20V4M16 20v-7M22 20H2", title: "Weekly report", text: "A plain-language summary of what changed, what worked and what to do next.", plan: "Studio AI and up" },
  { icon: "M3 6h18v12H3zM3 7l9 7 9-7", title: "Leads inbox", text: "Every inquiry from your site in one place, with suggested replies ready for you to review.", plan: "Studio AI and up" },
  { icon: "M12 8v5l3 2M21 12a9 9 0 1 1-3-6.7M21 4v5h-5", title: "Change history and undo", text: "See who or what changed each page, including code updates pushed to GitHub, and go back any time.", plan: "All plans" },
  { icon: "M9 12h6M12 9v6M4 12a8 8 0 1 0 16 0 8 8 0 0 0-16 0z", title: "Connect Claude or ChatGPT", text: "Use the AI tools you already know to work with your site, with the same approval steps.", plan: "Studio AI and up" },
  { icon: "M12 3v4M12 17v4M3 12h4M17 12h4M7 7l2.5 2.5M14.5 14.5L17 17M17 7l-2.5 2.5M9.5 14.5L7 17", title: "Custom agents", text: "Build agents for recurring work, such as answering common questions or refreshing seasonal content, within limits you set.", plan: "Pro" },
  { icon: "M3 6h18v12H3zM3 7l9 7 9-7M15 18l3 3", title: "Email campaigns and automations", text: "Write and send email to your list, and set up follow-ups that run on their own.", plan: "Pro" },
];

export const studioControl = [
  { n: "1", title: "Approve every change", text: "By default the assistant drafts and you decide. Nothing goes live without your yes." },
  { n: "2", title: "Choose what runs on its own", text: "Set rules for routine tasks you trust it with, like posting a scheduled update, and keep approval for the rest." },
  { n: "3", title: "Undo anything", text: "Every change is saved in Change history, so you can see what happened and go back." },
];

export const studioFaq = [
  { q: "When is Infinite Studio available?", a: "It is coming soon. Join the waitlist and we will let you know when early access opens." },
  { q: "Do I need a website from Infinite Creations?", a: "Studio works best with sites we build, because we set them up to connect. If you have an existing site, ask us whether it can be connected." },
  { q: "What is a request?", a: 'One thing you ask the assistant to do, like "add the Dec 18 clinic" or "write a blog post about flu shots". Need more in a month? Add 100 requests for $25 any time.' },
  { q: "Can the AI change my site without asking?", a: "Only if you set a rule that allows it. Otherwise every change waits for your approval, and every change can be undone." },
  { q: "Can I get a person to help?", a: "Yes. Infinite Care is $295 a month. Add it to Studio AI or Pro, or use it on its own for any website, for a monthly review, a named contact and human checks on risky changes." },
];

export const loopStages = [
  { n: "1", title: "Watch", text: "Studio keeps an eye on your pages, photos, hours, search results and customer messages.", tone: "light" },
  { n: "2", title: "Suggest", text: "When it spots something to fix or improve, it explains what and why in plain words.", tone: "light" },
  { n: "3", title: "You decide", text: "Approve, edit or skip. Nothing goes live without you, unless you set rules for it.", tone: "dark" },
  { n: "4", title: "Learn", text: "It publishes, checks the result and reports back, so each suggestion gets smarter.", tone: "light" },
];

export const loopSignals = [
  "Most visitors reach the home page, but few get as far as the contact form.",
  'The main button says "Contact us", which does not say what happens next.',
  "Pages that ask for one clear next step tend to get more replies.",
];

export const steps = [
  { n: "1", title: "Find where work gets stuck", text: "We start with the workflow and the outcome you want, not with a tool." },
  { n: "2", title: "Release something useful", text: "You see working progress, clear decisions and documented next steps." },
  { n: "3", title: "Care for it and keep improving", text: "We can stay involved to maintain, measure and improve what we build." },
];
