export const NAV_LINKS = [
  { label: "Product", href: "#product" },
  { label: "Trades", href: "#trades" },
  { label: "Pricing", href: "#" },
  { label: "Stories", href: "#stories" },
] as const;

export const HERO = {
  eyebrow: "Voice AI for home services",
  headline: "Every call\nanswered.",
  headlineEm: "Every job booked.",
  subheadline:
    "FieldCall is an AI receptionist built for HVAC, plumbing, electrical, and auto repair. It answers 24/7, books into your calendar, and texts you after every call — so you never lose a job to voicemail again.",
  cta1: "Start free trial — 14 days",
  cta2: "See it live",
  stats: [
    { value: "$4K+", label: "recovered per week, avg" },
    { value: "<3s", label: "answer time, every call" },
    { value: "85%", label: "gross margin" },
  ],
} as const;

export const LOGO_STRIP = {
  headline: "Trusted by home service businesses across the US",
  logos: [
    "Alpine HVAC",
    "Sunset Plumbing",
    "Brightline Electric",
    "Peak Roofing",
    "BlueSky A/C",
    "CoreTemp",
    "WaterWorks Pro",
    "SparkLine",
  ],
} as const;

export const BENTO_CARDS = [
  {
    title: "24/7 answering — including 11pm emergency calls",
    description:
      "Your highest-ticket jobs come after hours. FieldCall answers every call, triages emergencies, and routes urgent calls to your cell immediately.",
    icon: "Clock",
    dark: true,
    span: true,
    schedule: [
      { time: "11:08 PM", job: "Burst pipe — flooding kitchen", color: "#f87171", badge: "URGENT", badgeBg: "rgba(239,68,68,.15)" },
      { time: "11:34 PM", job: "No hot water — water heater", color: "#fbbf24", badge: "Tomorrow", badgeBg: "rgba(251,191,36,.15)" },
      { time: "11:58 PM", job: "AC tune-up — annual service", color: "#4ade80", badge: "Booked", badgeBg: "rgba(74,222,128,.15)" },
    ],
  },
  {
    title: "Smart job triage",
    description:
      "Separates emergencies from routine calls and prioritises your schedule automatically.",
    icon: "Activity",
    triage: [
      { title: "Gas smell + no heat", sub: "Forwarded to your cell", badge: "Urgent", type: "urgent" as const },
      { title: "AC service request", sub: "Booked for Thursday", badge: "Booked", type: "booked" as const },
      { title: "Annual tune-up", sub: "Added to waitlist", badge: "Waitlist", type: "later" as const },
    ],
  },
  {
    title: "Real results, fast",
    description:
      "Operators recover 2–5 missed jobs per week — from week one.",
    icon: "BarChart",
    stats: [
      { value: "94%", label: "Calls answered" },
      { value: "2.1×", label: "More jobs booked" },
      { value: "<3s", label: "Answer time" },
      { value: "85%", label: "Gross margin" },
    ],
  },
  {
    title: "Books straight into Google Calendar, Jobber & ServiceTitan",
    description:
      "No double entry. FieldCall checks your real availability and books directly into your existing tools — nothing changes in how you run your business.",
    icon: "Calendar",
    span: true,
    cream: true,
  },
] as const;

export const NUMBERS = [
  { value: "$2,400", label: "Average job recovered per week" },
  { value: "14 days", label: "Free trial — no card required" },
  { value: "30 min", label: "Setup time to go live" },
  { value: "<5%", label: "Monthly churn — they stick around" },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "I was on a job when a $2,800 water heater call came in. FieldCall booked it, texted me the details, and the customer never knew I wasn't in the office. That's the ROI right there.",
    name: "Mike Torres",
    business: "Torres Plumbing Co. · Redmond, WA",
    initial: "M",
  },
  {
    quote:
      "We were paying $320 a month for an answering service that just took messages. FieldCall actually books the jobs. Switched instantly and haven't looked back.",
    name: "Sarah Chen",
    business: "Alpine HVAC · Denver, CO",
    initial: "S",
  },
  {
    quote:
      "My customers now say \"your receptionist is so helpful\" — they don't even know it's AI. Setup took 20 minutes. I should've done this two years ago.",
    name: "Dave Kowalski",
    business: "Brightline Electric · Chicago, IL",
    initial: "D",
  },
] as const;

export const DASHBOARD = {
  metrics: [
    { label: "Calls this week", value: "47", change: "↑ 12% vs last week" },
    { label: "Jobs booked", value: "31", change: "↑ 8% vs last week" },
    { label: "Est. revenue", value: "$18,400", change: "↑ 22% vs last week" },
    { label: "Answer rate", value: "97%", change: "↔ stable", stable: true },
  ],
  calls: [
    { name: "Tom Richards", type: "Water heater", status: "Booked" },
    { name: "Priya Sharma", type: "AC tune-up", status: "Booked" },
    { name: "Jim Calloway", type: "Panel upgrade", status: "Pending" },
  ],
  sidebarItems: ["Overview", "Call Log", "Bookings", "Settings"],
} as const;

export const CTA = {
  headline: "Your next customer is calling right now.",
  subheadline:
    "Start your free 14-day trial. No credit card. Set up in 30 minutes. Cancel anytime.",
  cta1: "Start free trial",
  cta2: "Book a demo",
} as const;

export const FOOTER_LINKS = {
  product: [
    { label: "How it works", href: "#" },
    { label: "Pricing", href: "#" },
    { label: "Integrations", href: "#" },
    { label: "Security", href: "#" },
  ],
  trades: [
    { label: "HVAC", href: "#" },
    { label: "Plumbing", href: "#" },
    { label: "Electrical", href: "#" },
    { label: "Auto repair", href: "#" },
  ],
  company: [
    { label: "About", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Contact", href: "#" },
  ],
} as const;

export const HERO_CALL = {
  agentName: "FieldCall Agent — Mike's Plumbing",
  transcript:
    '"I have Tuesday at 2pm open for the water heater — does that work for you, Tom?"',
  booking: {
    job: "Water heater replacement · ~3 hrs",
    date: "Tuesday, March 18 · 2:00 PM",
    address: "423 Oak Street, Bellevue WA",
  },
  sms: {
    label: "SMS sent to Mike →",
    text: "Tom R. · 423 Oak St · water heater · Tue 2pm · est. $1,800",
  },
} as const;
