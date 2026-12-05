/* =========================================================
   Kept Office — shared site content
   Edit prices, packages, FAQs and shop products here once;
   all three design options read from this file.
   ========================================================= */
window.KEPT = {
  brand: {
    name: "Kept Office",
    email: "hello@keptoffice.com",
    instagram: "https://instagram.com/keptoffice",
    // Google Calendar appointment-schedule link (free 30-minute discovery call)
    bookingUrl: "https://calendar.app.google/33wXVy1uMqBZSU277",
    // TODO: optional — a Formspree (or similar) endpoint. If empty, forms open the visitor's email app instead.
    formEndpoint: "",
    zarRate: 16.8,
    offer: "Founding offer: 15% off your first month or first website — for the first 10 clients only."
  },

  img: {
    heroDesk:   "../shared/img/hero-desk.jpg",
    office:     "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80",
    laptop:     "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=1200&q=80",
    typing:     "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=1200&q=80",
    planner:    "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=1200&q=80",
    notebook:   "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?auto=format&fit=crop&w=1200&q=80",
    social:     "../shared/img/social-media.jpg",
    analytics:  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    webdesign:  "../shared/img/website-design.jpg",
    meeting:    "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80",
    restaurant: "../emerald-olive/img/eo-hero.jpg",
    salon:      "../shared/img/lumiere-reception.jpg",
    salonSpa:   "../shared/img/lumiere-massage.jpg",
    salonLaser: "../shared/img/lumiere-laser.jpg",
    estate:     "../shared/img/atlantic-villa.jpg",
    estateLiving: "../shared/img/atlantic-living.jpg",
    estateTerrace: "../shared/img/atlantic-terrace.jpg",
    capetown:   "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1400&q=80",
    executive:  "../shared/img/executive-support.jpg",
    shopCover:  "../shared/img/shop-cover.webp"
  },

  services: [
    { tab: "executive", title: "Executive Support", img: "executive",
      text: "Inbox, calendar, travel, documents and trackers — handled quietly and to a high standard.", from: 450, unit: "/mo" },
    { tab: "social", title: "Social Media", img: "social",
      text: "Designed posts, Reels and a content calendar you approve, scheduled ahead every month.", from: 300, unit: "/mo" },
    { tab: "websites", title: "Websites", img: "webdesign",
      text: "A polished, mobile-friendly business website with booking and enquiry forms. Live in 14 days.", from: 500, unit: " once-off" },
    { tab: "shop", title: "Shop", img: "shopCover",
      text: "Toolkits, templates and mini-courses for assistants, social media managers and website builders.", from: 17, unit: "" }
  ],

  steps: [
    { n: "01", title: "Book a free call", text: "A relaxed 30-minute chat about what's on your plate and what you'd like off it." },
    { n: "02", title: "Choose your package", text: "A fixed monthly price, paid upfront. No hourly billing, no surprises." },
    { n: "03", title: "Hand it over", text: "I batch your work each week and reply within one business day, Monday to Friday." }
  ],

  packages: {
    executive: [
      { name: "Essentials", price: 450,
        items: ["Inbox management with a weekly clean-up", "Tailored email reply templates", "Calendar and appointment scheduling", "General administrative support", "A weekly summary of your priorities"] },
      { name: "Professional", price: 800, featured: true,
        items: ["Everything in Essentials", "Meeting agendas and minutes", "Documents, presentations and reports", "Excel trackers for stock, invoices and records", "Follow-up correspondence with clients and contacts", "Travel research and itinerary planning"] },
      { name: "Executive", price: 1400,
        items: ["Everything in Professional", "Project trackers", "Research reports and SOPs", "Monthly planning call", "Priority turnaround"] }
    ],
    social: [
      { name: "Starter", price: 300,
        items: ["1 platform", "12 designed posts", "Captions and hashtags", "Scheduled in advance", "Monthly report"] },
      { name: "Growth", price: 550, featured: true,
        items: ["2 platforms", "16 posts + 4 Reels", "Stories twice a week", "Content calendar for your approval", "Report and strategy notes"] },
      { name: "Premium", price: 850,
        items: ["3 platforms", "20 posts + 8 Reels", "Comments and DMs answered on weekdays", "Shoot planning", "Paid ads setup and management (ad spend separate)"] }
    ],
    websites: [
      { name: "Business Website", price: 500, once: true, featured: true,
        items: ["Up to 5 pages", "Branding to match your business", "Mobile-friendly", "Contact form and WhatsApp button", "Booking or enquiry form", "Instagram feed and map", "SEO basics", "Training video so you can edit it", "Live in 14 days"] }
    ]
  },

  addons: [
    { name: "Online shop", price: "+$300", zar: 300 },
    { name: "Extra page", price: "+$50", zar: 50 },
    { name: "Logo design", price: "+$100", zar: 100 },
    { name: "Care plan", price: "$40/mo", zar: 40 }
  ],

  samples: [
    { name: "Emerald & Olive", type: "Restaurant", img: "restaurant", url: "../emerald-olive/", wix: "https://hello6197744.wixsite.com/emerald", domain: "emeraldandolive.co.za" },
    { name: "Lumière Beauty", type: "Beauty salon", img: "salon", url: "", preview: "lumiere", domain: "lumierebeauty.co.za" },
    { name: "Atlantic Keys", type: "Estate agency", img: "estate", url: "", preview: "atlantic", domain: "atlantickeys.co.za" }
  ],

  faq: {
    executive: [
      ["How do you get access to my inbox and calendar?", "You add me as a delegate in Google Workspace or Outlook. You stay in control and can remove access at any time."],
      ["How quickly will you reply?", "Within one business day, Monday to Friday. Executive clients get priority turnaround."],
      ["Do you do personal errands or same-day requests?", "No — packages cover planned, batched business admin so the quality stays high."],
      ["Is my information kept confidential?", "Always. I'm happy to sign your NDA, and Kept Office is run fully separately from any other work."],
      ["How do I pay?", "Fixed monthly packages in US dollars, paid upfront. PayFast or Yoco for rands, PayPal internationally. Cancel any month."]
    ],
    social: [
      ["Do I get to approve posts before they go live?", "Yes. You receive a content calendar each month and nothing is posted without your approval."],
      ["Which platforms do you manage?", "Instagram, Facebook, LinkedIn and TikTok. Choose 1, 2 or 3 depending on your package."],
      ["Is ad spend included in Premium?", "No — I set up and manage the ads; the ad budget is paid directly by you to the platform."],
      ["Who takes the photos?", "You supply photos or I plan a simple shoot list for you. Premium includes shoot planning."],
      ["Is there a contract?", "Packages run month to month, paid upfront. No long lock-ins."]
    ],
    websites: [
      ["What do you need from me?", "Your logo (or I can design one), photos and a short questionnaire. I write the copy with you."],
      ["Is the domain included?", "Domains and Wix plans are paid by you so they stay in your name. I'll set everything up."],
      ["What does the care plan cover?", "Monthly updates, small text and photo changes, backups and a quick health check for $40/mo."]
    ]
  },

  /* ---------- Shop: exactly eight products ----------
     img     = product thumbnail (shared/img). If empty, a built-in preview is drawn.
     buyUrl  = the checkout link for this product (e.g. its Payhip product page).
               Leave "" until checkout is set up — the button then explains how to order.
     demo    = sample content for the "Look inside" preview (shared/mockups.js). */
  products: [
    { id: "ea-toolkit", name: "The Executive Assistant Toolkit", cat: "Executive Assistant", type: "Toolkit", price: 29,
      img: "../shared/img/shop-ea-toolkit.jpg", buyUrl: "",
      fmt: "Word · Excel · PDF",
      desc: "Everything an executive or virtual assistant needs to run a calm, organised desk: polished email templates, meeting paperwork, briefings, trackers and planners, ready to edit and use from day one.",
      who: "Executive assistants, virtual assistants and office managers who want professional systems without building them from scratch.",
      items: ["60 professional email templates for scheduling, travel, follow-ups and difficult conversations", "Meeting agenda templates: board, team, client and one-to-one", "Meeting minutes templates with action-item tables", "Executive briefing templates: daily brief, meeting brief and travel brief", "Calendar management planner (Excel) with scheduling rules", "Travel planner and itinerary templates (Excel + Word)", "Task and priority tracker (Excel) with automatic overdue flags", "Daily and weekly planning sheets", "Executive communication guidelines", "Administrative organisation checklists", "Start Here guide explaining how to use every file"],
      kind: "doc", demo: { title: "Executive Briefing", sub: "Thursday 14 March · prepared by your EA", list: ["08:30 Leadership stand-up — agenda attached", "10:00 Call with Atlantic Keys — notes on p.2", "13:00 Lunch with the CFO — booked, The Pot Luck Club", "Decision needed: approve Q2 travel budget", "Reply needed: Sarah's board-pack question"], check: true } },

    { id: "ea-course", name: "The Modern Executive Assistant – Mini Course", cat: "Executive Assistant", type: "Mini course", price: 59,
      img: "../shared/img/shop-ea-course.jpg", buyUrl: "",
      fmt: "PDF · Word · Excel",
      desc: "A complete beginner-friendly course that teaches you how to do the work of a professional executive assistant: emails, calendars, meetings, travel, task systems, remote work and finding your first clients.",
      who: "Beginners and career-changers who want to become an executive or virtual assistant, and new assistants who want to work to a senior standard.",
      items: ["10 full modules with step-by-step lessons", "Realistic workplace scenarios and worked examples", "Professional email examples for real situations", "Practical exercises in every module", "Course workbook with space for every exercise", "Downloadable worksheets, templates and checklists", "CV, cover letter and proposal templates for EA roles", "Final practical assignment with a self-assessment checklist", "Start Here guide with a suggested 4-week study plan"],
      kind: "doc", demo: { title: "Module 4 · Calendar and time management", sub: "Lesson 4.2 · Scheduling a meeting across time zones", list: ["Collect: who, why, how long, by when", "Check: priorities, buffers and travel time", "Offer: 2–3 options in the attendee's time zone", "Confirm: invite with agenda, link and dial-in", "Protect: add prep time before and notes time after"] } },

    { id: "smm-toolkit", name: "The Social Media Management Toolkit", cat: "Social Media", type: "Toolkit", price: 19,
      img: "../shared/img/shop-smm-toolkit.jpg", buyUrl: "",
      fmt: "Excel · Word · PDF",
      desc: "The planning, approval and reporting templates a freelance social media manager uses every month, all in one place and easy to edit for each client.",
      who: "Freelance and new social media managers, and small business owners who manage their own accounts.",
      items: ["Monthly content calendar (Excel)", "Weekly content planner (Excel)", "Social media strategy template", "Client onboarding questionnaire", "Content approval form", "Social media audit template", "Caption planning worksheet", "Hashtag research tracker (Excel)", "Monthly performance report with automatic calculations (Excel)", "Client management tracker (Excel)", "Content creation checklist", "Start Here guide explaining how to use every file"],
      kind: "calendar", demo: { month: "April", start: 2, tags: { 1: "Reel", 3: "Tip", 6: "Promo", 8: "Quote", 10: "Reel", 13: "Story", 15: "Tip", 17: "Launch", 20: "Reel", 22: "FAQ", 24: "Promo", 27: "Recap", 29: "Reel" } } },

    { id: "smm-course", name: "Social Media Manager – Mini Course", cat: "Social Media", type: "Mini course", price: 59,
      img: "../shared/img/shop-smm-course.jpg", buyUrl: "",
      fmt: "PDF · Word · Excel",
      desc: "Learn how to start and run a social media management business: strategy, content planning, platforms, scheduling, analytics, pricing, finding clients and keeping them happy.",
      who: "Beginners who want to offer social media management as a service, and freelancers who want a clearer, more professional process.",
      items: ["12 full modules with step-by-step lessons", "Sample social media strategy for a real-style business", "Content planning exercises and worked examples", "Client scenarios with suggested responses", "Sample monthly report and how to read the numbers", "Course workbook with space for every exercise", "Client management templates and worksheets", "Package and pricing worksheet", "Final practical project: build a 30-day plan and pitch for a client", "Start Here guide with a suggested 4-week study plan"],
      kind: "post", demo: { slides: [ { tone: "accent", text: "Module 3 · Building a strategy", small: "Lesson 3.1" }, { tone: "paper", text: "Goal → audience → pillars → plan", small: "02 / 06" }, { tone: "soft", text: "Report: reach up 38%", small: "Sample report" } ] } },

    { id: "web-toolkit", name: "The Website Launch Toolkit", cat: "Websites", type: "Toolkit", price: 19,
      img: "../shared/img/shop-web-toolkit.jpg", buyUrl: "",
      fmt: "Word · Excel · PDF",
      desc: "Plan, write, check and launch a website with confidence. Step-by-step planning documents and checklists that take you from first idea to a live, maintained site.",
      who: "Small business owners building their own website, and freelancers who build websites for clients.",
      items: ["Website planning workbook", "Website discovery questionnaire", "Sitemap planner", "Website content planning worksheet", "Homepage structure guide with a section-by-section layout", "Website design checklist", "Mobile responsiveness checklist", "Website launch checklist", "Website handover checklist", "Website maintenance planner (Excel)", "Start Here guide explaining how to use every file"],
      kind: "doc", demo: { title: "Website launch checklist", sub: "Tick every item before you go live", list: ["Every page has a clear heading and button", "Contact form sends to the right inbox", "Site checked on a phone, tablet and laptop", "Page titles and descriptions written", "Domain connected and secure (https)"], check: true, done: 3 } },

    { id: "web-course", name: "Website Design From Scratch – Mini Course", cat: "Websites", type: "Mini course", price: 69,
      img: "../shared/img/shop-web-course.jpg", buyUrl: "",
      fmt: "PDF · Word · Excel",
      desc: "A practical, non-technical course that teaches you how to plan, design and launch a professional website yourself, and explains the design decisions behind it, not just which buttons to click.",
      who: "Complete beginners, small business owners and aspiring freelance web designers. No coding needed.",
      items: ["11 full modules with step-by-step tutorials", "Platform comparison to help you choose the right builder", "Layout, colour and typography lessons with visual examples", "Homepage layout examples, section by section", "About, Services and Contact page formulas", "Mobile, SEO and testing lessons in plain language", "Course workbook with space for every exercise", "Website planning worksheets and design checklists", "Final project: plan, build and publish your own website", "Start Here guide with a suggested 4-week study plan"],
      kind: "doc", demo: { title: "Module 5 · Designing a homepage", sub: "The six sections every homepage needs", list: ["1 · Hero: who you help and one clear button", "2 · Proof: logos, reviews or results", "3 · Services: three short cards", "4 · About: a friendly photo and story", "5 · Call to action, then footer"] } },

    { id: "onboarding", name: "The Client Onboarding Bundle", cat: "Business", type: "Bundle", price: 17,
      img: "../shared/img/shop-onboarding-bundle.jpg", buyUrl: "",
      fmt: "Word · Excel · PDF",
      desc: "Give every new client a smooth, professional start, from the first welcome email to a warm goodbye. Editable documents that make you look organised and help you avoid misunderstandings.",
      who: "Freelancers, virtual assistants, designers, consultants and other service providers.",
      items: ["Client welcome email templates", "Client discovery questionnaire", "Client information form", "Project brief template", "Service agreement template and agreement checklist (a starting point — have it reviewed by a legal professional before use)", "Client onboarding checklist", "Project timeline template (Excel)", "Feedback and revision form", "Client offboarding checklist", "Thank-you and follow-up email templates", "Start Here guide explaining how to use every file"],
      kind: "doc", demo: { title: "Welcome — let's get started!", sub: "Client onboarding checklist", check: true, done: 3, list: ["Agreement signed", "Discovery questionnaire complete", "Project brief approved", "Kick-off call booked", "Deposit invoice paid"] } },

    { id: "organisation", name: "The Business Organisation Bundle", cat: "Business", type: "Bundle", price: 19,
      img: "../shared/img/shop-organisation-bundle.jpg", buyUrl: "",
      fmt: "Excel · Word · PDF",
      desc: "One connected spreadsheet system to run your business week by week: a live dashboard, projects, tasks, clients, expenses and goals, plus printable planning and review pages.",
      who: "Freelancers, entrepreneurs and small business owners who want everything in one organised place.",
      items: ["Business dashboard that updates automatically from your other sheets", "Project management tracker", "Task and deadline tracker with overdue flags", "Client management spreadsheet", "Business expenses tracker with monthly totals", "Monthly goal tracker with progress bars", "Weekly planning sheet", "Monthly review worksheet", "Productivity planner", "Business organisation checklist", "Start Here guide explaining how to use every file"],
      kind: "dashboard", demo: { file: "Business Organisation System.xlsx", title: "Business Dashboard",
        cols: [["Projects", ["3 active", "1 due this week"]], ["Tasks", ["12 open", "2 overdue"]], ["Money", ["Expenses $640", "Goal 70% done"]]] } }
  ]
};
