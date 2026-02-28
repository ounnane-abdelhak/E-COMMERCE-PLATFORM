import type { MarketingPageContent } from "../components/MarketingPage";

type StaticPageKey =
  | "about"
  | "careers"
  | "newsroom"
  | "sustainability"
  | "affiliateProgram"
  | "advertise"
  | "b2b"
  | "creditCards"
  | "reloadBalance"
  | "currency"
  | "returns"
  | "shipping"
  | "contactSupport"
  | "privacy"
  | "terms"
  | "accessibility";

export const staticPages: Record<StaticPageKey, MarketingPageContent> = {
  about: {
    eyebrow: "About E-COMMERCE",
    title: "Building a premium marketplace experience for modern shoppers",
    description:
      "E-COMMERCE is a portfolio ecommerce platform focused on speed, trust, and a polished shopping journey from discovery to checkout.",
    chips: ["Customer-first", "Fast delivery", "Secure checkout", "Global access"],
    stats: [
      { label: "Active products", value: "2,800+" },
      { label: "Delivery partners", value: "120" },
      { label: "Avg. ship time", value: "1.8 days" },
      { label: "Customer rating", value: "4.8/5" },
    ],
    sections: [
      {
        title: "What we optimize",
        body: "Our experience is tuned around reliability, clarity, and confidence.",
        items: [
          "Fast category and product discovery",
          "Personalized search and recommendations",
          "Smooth cart, checkout, and order tracking",
        ],
      },
      {
        title: "How we operate",
        body: "We keep product quality and operational precision at the center.",
        items: [
          "Strict seller and listing quality controls",
          "Data-driven merchandising and inventory planning",
          "Transparent support and return policies",
        ],
      },
    ],
    actions: [
      { label: "Explore products", href: "/" },
      { label: "Contact support", href: "/contact-support", style: "secondary" },
    ],
  },
  careers: {
    eyebrow: "Careers",
    title: "Join a team building practical, high-quality commerce experiences",
    description:
      "We hire product thinkers, operators, and engineers who care about details that improve real customer outcomes.",
    chips: ["Remote-friendly", "Ownership", "Mentorship", "Impact"],
    stats: [
      { label: "Open roles", value: "14" },
      { label: "Teams", value: "6" },
      { label: "Countries", value: "9" },
      { label: "Retention", value: "92%" },
    ],
    sections: [
      {
        title: "What you can expect",
        body: "We value clear ownership, fast feedback loops, and measurable progress.",
        items: [
          "Flexible work with outcome-focused planning",
          "Collaborative product and design reviews",
          "Learning budget and coaching support",
        ],
      },
      {
        title: "Current focus areas",
        body: "We are expanding teams that directly shape core buyer and seller flows.",
        items: [
          "Checkout and payment reliability",
          "Search relevance and merchandising tooling",
          "Post-purchase service and logistics",
        ],
      },
    ],
    actions: [
      { label: "See open roles", href: "/contact-support" },
      { label: "Learn about us", href: "/about", style: "secondary" },
    ],
  },
  newsroom: {
    eyebrow: "Newsroom",
    title: "Company updates, launches, and product milestones",
    description:
      "Follow major releases, partnerships, and platform updates as E-COMMERCE evolves.",
    chips: ["Announcements", "Releases", "Partnerships", "Insights"],
    stats: [
      { label: "Stories this quarter", value: "26" },
      { label: "Major launches", value: "5" },
      { label: "Press mentions", value: "48" },
      { label: "Monthly readers", value: "82K" },
    ],
    sections: [
      {
        title: "Latest highlights",
        body: "Recent updates across customer experience and seller tooling.",
        items: [
          "New smart search ranking model shipped",
          "Expanded same-day delivery coverage",
          "Seller performance dashboard rollout",
        ],
      },
      {
        title: "Media resources",
        body: "Everything needed for accurate press coverage and quick context.",
        items: [
          "Brand assets and media kit",
          "Executive bios and statements",
          "Product screenshots and launch notes",
        ],
      },
    ],
    actions: [
      { label: "Explore new releases", href: "/new" },
      { label: "Contact support", href: "/contact-support", style: "secondary" },
    ],
  },
  sustainability: {
    eyebrow: "Sustainability",
    title: "Reducing environmental impact across packaging and fulfillment",
    description:
      "Our roadmap targets measurable reductions in waste, emissions, and resource use throughout the commerce lifecycle.",
    chips: ["Lower emissions", "Recycled materials", "Circular logistics", "Traceability"],
    stats: [
      { label: "Plastic reduction", value: "34%" },
      { label: "Recycled packaging", value: "78%" },
      { label: "Electric delivery share", value: "41%" },
      { label: "Carbon projects", value: "19" },
    ],
    sections: [
      {
        title: "Packaging improvements",
        body: "We continuously redesign materials to reduce waste and improve reuse.",
        items: [
          "Smaller box sizing recommendations",
          "Recycled and recyclable filler materials",
          "Supplier scorecards for packaging footprint",
        ],
      },
      {
        title: "Delivery footprint",
        body: "Logistics operations are being optimized for lower emissions.",
        items: [
          "Route batching and smarter dispatch windows",
          "Regional fulfillment to shorten shipping distance",
          "EV and low-emission partner incentives",
        ],
      },
    ],
    actions: [
      { label: "Read policy updates", href: "/privacy" },
      { label: "Contact support", href: "/contact-support", style: "secondary" },
    ],
  },
  affiliateProgram: {
    eyebrow: "Affiliate Program",
    title: "Monetize content with trusted products and transparent reporting",
    description:
      "Creators and publishers can earn commission by sharing products with audiences using reliable attribution and analytics.",
    chips: ["Commission payouts", "Deep links", "Performance data", "Creative assets"],
    stats: [
      { label: "Active affiliates", value: "11K+" },
      { label: "Avg. conversion lift", value: "18%" },
      { label: "Payout cadence", value: "Monthly" },
      { label: "Regions", value: "24" },
    ],
    sections: [
      {
        title: "Program features",
        body: "Built for both new and advanced partners.",
        items: [
          "Real-time click and conversion dashboards",
          "Custom campaign links and UTM support",
          "Tiered payouts based on performance",
        ],
      },
      {
        title: "Best practices",
        body: "Focus on relevance and trust to keep conversion quality high.",
        items: [
          "Curate category-focused recommendations",
          "Use comparison pages for decision support",
          "Disclose affiliate relationships clearly",
        ],
      },
    ],
    actions: [
      { label: "Start selling", href: "/sell" },
      { label: "Read terms", href: "/terms", style: "secondary" },
    ],
  },
  advertise: {
    eyebrow: "Advertise",
    title: "Reach high-intent shoppers with targeted placement options",
    description:
      "Campaign tools help brands appear in context across search, category, and product surfaces.",
    chips: ["Sponsored listings", "Audience targeting", "Bid controls", "Attribution"],
    stats: [
      { label: "Monthly ad impressions", value: "48M" },
      { label: "Avg. ROAS", value: "5.2x" },
      { label: "Campaign setup", value: "<10 min" },
      { label: "Supported categories", value: "23" },
    ],
    sections: [
      {
        title: "Campaign controls",
        body: "Fine-grained controls help teams optimize spend quickly.",
        items: [
          "Keyword and product targeting modes",
          "Daily budget and placement controls",
          "Automated bidding recommendations",
        ],
      },
      {
        title: "Measurement",
        body: "Transparent reporting supports iterative campaign tuning.",
        items: [
          "Impression, click, and conversion breakdowns",
          "Attributed sales by campaign and SKU",
          "Insights for creative and pricing alignment",
        ],
      },
    ],
    actions: [
      { label: "Start selling", href: "/sell" },
      { label: "View deals", href: "/deals", style: "secondary" },
    ],
  },
  b2b: {
    eyebrow: "B2B Solutions",
    title: "Procurement tools for teams, offices, and enterprise buyers",
    description:
      "Manage business purchasing with approval workflows, recurring orders, and invoice-ready reporting.",
    chips: ["Bulk pricing", "Approval flows", "Tax controls", "Purchase insights"],
    stats: [
      { label: "Business accounts", value: "9,400+" },
      { label: "Average savings", value: "14%" },
      { label: "Repeat order rate", value: "67%" },
      { label: "Managed categories", value: "31" },
    ],
    sections: [
      {
        title: "Built for teams",
        body: "Role-based controls make procurement safer and faster.",
        items: [
          "Multi-user account permissions",
          "Category restrictions and spend limits",
          "Approval queues for high-value purchases",
        ],
      },
      {
        title: "Operational visibility",
        body: "Exportable data and dashboards support finance and operations teams.",
        items: [
          "Invoice-ready order history",
          "Department-level spending analytics",
          "Recurring supply order automation",
        ],
      },
    ],
    actions: [
      { label: "Contact support", href: "/contact-support" },
      { label: "View office category", href: "/category/office", style: "secondary" },
    ],
  },
  creditCards: {
    eyebrow: "Credit Cards",
    title: "Flexible payment options with secure transaction controls",
    description:
      "Pay with major card networks while benefiting from fraud monitoring and encrypted checkout.",
    chips: ["Visa", "Mastercard", "Amex", "Encryption"],
    stats: [
      { label: "Accepted cards", value: "4+" },
      { label: "Fraud coverage", value: "24/7" },
      { label: "Chargeback support", value: "Fast-track" },
      { label: "Payment success", value: "99.7%" },
    ],
    sections: [
      {
        title: "Security features",
        body: "Multiple layers protect card data and account access.",
        items: [
          "PCI-compliant tokenized processing",
          "Suspicious activity monitoring",
          "Step-up verification for risky actions",
        ],
      },
      {
        title: "Payment experience",
        body: "Checkout is optimized for speed without sacrificing safety.",
        items: [
          "Saved card management in account settings",
          "Clear payment confirmation states",
          "Support-assisted payment issue resolution",
        ],
      },
    ],
    actions: [
      { label: "Go to checkout", href: "/checkout" },
      { label: "Privacy details", href: "/privacy", style: "secondary" },
    ],
  },
  reloadBalance: {
    eyebrow: "Reload Balance",
    title: "Top up your account balance for faster checkout",
    description:
      "Preload funds to speed up repeat purchases and simplify payment management.",
    chips: ["Fast checkout", "Budget control", "Low friction", "Secure balance"],
    stats: [
      { label: "Minimum reload", value: "$10" },
      { label: "Max reload", value: "$1,000" },
      { label: "Processing time", value: "Instant" },
      { label: "Balance history", value: "Full audit" },
    ],
    sections: [
      {
        title: "Why reload",
        body: "Balance reloads work well for frequent buyers and shared accounts.",
        items: [
          "Faster checkout with fewer steps",
          "Predictable monthly spending control",
          "Easy tracking of account top-ups",
        ],
      },
      {
        title: "Managing balance",
        body: "You can monitor and control balance use from account pages.",
        items: [
          "View transaction history by date",
          "Set alerts for low balance levels",
          "Export statements for records",
        ],
      },
    ],
    actions: [
      { label: "Go to account", href: "/account" },
      { label: "Contact support", href: "/contact-support", style: "secondary" },
    ],
  },
  currency: {
    eyebrow: "Currency",
    title: "Shop with localized pricing and supported currency options",
    description:
      "Pricing and checkout totals can adapt to available regional currency settings.",
    chips: ["Localized pricing", "Transparent conversion", "Regional support", "Checkout clarity"],
    stats: [
      { label: "Supported currencies", value: "20+" },
      { label: "Rate refresh", value: "Daily" },
      { label: "Price transparency", value: "High" },
      { label: "Regions covered", value: "35" },
    ],
    sections: [
      {
        title: "How conversion works",
        body: "Rates are applied before payment confirmation so totals stay clear.",
        items: [
          "Preview conversion before placing an order",
          "Consistent display across cart and checkout",
          "Final total shown before confirmation",
        ],
      },
      {
        title: "Region guidance",
        body: "Availability depends on location and payment method compatibility.",
        items: [
          "Currency support by country/region",
          "Potential issuer fees may still apply",
          "Support team can assist with pricing questions",
        ],
      },
    ],
    actions: [
      { label: "View cart", href: "/cart" },
      { label: "Payment options", href: "/credit-cards", style: "secondary" },
    ],
  },
  returns: {
    eyebrow: "Returns",
    title: "Simple return flow with clear eligibility windows",
    description:
      "Most products can be returned within the policy period with status tracking from request to refund.",
    chips: ["30-day window", "Status tracking", "Refund visibility", "Guided workflow"],
    stats: [
      { label: "Standard return window", value: "30 days" },
      { label: "Avg. refund time", value: "3-5 days" },
      { label: "Digital label", value: "Available" },
      { label: "Support coverage", value: "24/7" },
    ],
    sections: [
      {
        title: "Start a return",
        body: "Begin from order history and follow product-specific instructions.",
        items: [
          "Select order and choose return reason",
          "Pick drop-off or pickup option",
          "Track approval and refund updates",
        ],
      },
      {
        title: "Refund details",
        body: "Timing and method depend on payment type and item condition.",
        items: [
          "Original payment method for most returns",
          "Gift card credit option when available",
          "Clear status updates after inspection",
        ],
      },
    ],
    actions: [
      { label: "Open orders", href: "/orders" },
      { label: "Contact support", href: "/contact-support", style: "secondary" },
    ],
  },
  shipping: {
    eyebrow: "Shipping",
    title: "Flexible shipping speeds with real-time delivery tracking",
    description:
      "Choose from standard, expedited, and same-day options where available.",
    chips: ["Standard", "Expedited", "Same-day", "Live updates"],
    stats: [
      { label: "Standard delivery", value: "2-5 days" },
      { label: "Expedited delivery", value: "1-2 days" },
      { label: "Same-day zones", value: "180+" },
      { label: "On-time rate", value: "97%" },
    ],
    sections: [
      {
        title: "Delivery options",
        body: "Options are shown at checkout based on location and item eligibility.",
        items: [
          "Date-based speed selection",
          "Free shipping thresholds",
          "Delivery instructions for drop-off",
        ],
      },
      {
        title: "Tracking and updates",
        body: "Every order includes shipment and milestone tracking.",
        items: [
          "Carrier handoff and route updates",
          "Delivery ETA revisions when needed",
          "Proactive issue notifications",
        ],
      },
    ],
    actions: [
      { label: "Track orders", href: "/orders" },
      { label: "Return policy", href: "/returns", style: "secondary" },
    ],
  },
  contactSupport: {
    eyebrow: "Contact Support",
    title: "Get help fast with account, order, and payment questions",
    description:
      "Our support team can guide you through checkout issues, delivery problems, and account recovery.",
    chips: ["Live chat", "Phone support", "Order help", "Account recovery"],
    stats: [
      { label: "Support hours", value: "24/7" },
      { label: "First response", value: "<2 min" },
      { label: "Avg. resolution", value: "12 min" },
      { label: "CSAT", value: "4.7/5" },
    ],
    sections: [
      {
        title: "Best way to reach us",
        body: "Choose the channel based on urgency and issue type.",
        items: [
          "Live chat for immediate order questions",
          "Phone support for urgent delivery issues",
          "Email follow-up for documentation requests",
        ],
      },
      {
        title: "What to prepare",
        body: "Having a few details ready speeds up resolution.",
        items: [
          "Order number and product details",
          "Screenshots of any checkout/payment error",
          "Preferred contact method and timezone",
        ],
      },
    ],
    actions: [
      { label: "Open help center", href: "/help" },
      { label: "View orders", href: "/orders", style: "secondary" },
    ],
  },
  privacy: {
    eyebrow: "Privacy",
    title: "How we handle customer data and account security",
    description:
      "This page summarizes the key principles behind data collection, usage, and protection on E-COMMERCE.",
    chips: ["Data minimization", "Encryption", "User controls", "Transparency"],
    stats: [
      { label: "Encryption", value: "In transit + at rest" },
      { label: "2FA support", value: "Enabled" },
      { label: "Access controls", value: "Role-based" },
      { label: "Audit cadence", value: "Quarterly" },
    ],
    sections: [
      {
        title: "Data usage principles",
        body: "We use customer data to run essential services and improve relevance.",
        items: [
          "Order processing and account operations",
          "Fraud prevention and security analysis",
          "Experience personalization with controls",
        ],
      },
      {
        title: "Your controls",
        body: "Customers can adjust preferences and manage account data directly.",
        items: [
          "Edit profile and contact details",
          "Manage saved payment and addresses",
          "Request support for privacy-related questions",
        ],
      },
    ],
    actions: [
      { label: "Manage account", href: "/account" },
      { label: "Read terms", href: "/terms", style: "secondary" },
    ],
  },
  terms: {
    eyebrow: "Terms",
    title: "Key rules for using E-COMMERCE services and marketplace tools",
    description:
      "By using this platform, users agree to policies covering orders, payments, returns, and account responsibilities.",
    chips: ["Marketplace policy", "Order terms", "Account conduct", "Dispute handling"],
    stats: [
      { label: "Policy updates", value: "Versioned" },
      { label: "Notice period", value: "30 days" },
      { label: "Coverage", value: "Global" },
      { label: "Support escalation", value: "Available" },
    ],
    sections: [
      {
        title: "Customer responsibilities",
        body: "Use accounts accurately and keep payment and shipping details current.",
        items: [
          "Provide valid billing and shipping information",
          "Protect account credentials and access",
          "Follow return and refund workflow requirements",
        ],
      },
      {
        title: "Marketplace protections",
        body: "Policies are designed to keep transactions fair and dependable.",
        items: [
          "Seller quality and policy enforcement",
          "Order issue mediation and support escalation",
          "Fraud detection and transaction monitoring",
        ],
      },
    ],
    actions: [
      { label: "View privacy", href: "/privacy" },
      { label: "Contact support", href: "/contact-support", style: "secondary" },
    ],
  },
  accessibility: {
    eyebrow: "Accessibility",
    title: "Designing a shopping experience that works for everyone",
    description:
      "We continuously improve keyboard navigation, readable contrast, and assistive technology compatibility.",
    chips: ["Keyboard support", "Semantic markup", "Readable contrast", "Ongoing audits"],
    stats: [
      { label: "Audit cadence", value: "Monthly" },
      { label: "Critical issues SLA", value: "7 days" },
      { label: "Keyboard coverage", value: "Core flows" },
      { label: "Accessibility training", value: "Quarterly" },
    ],
    sections: [
      {
        title: "Current focus",
        body: "Accessibility quality is treated as a core product requirement.",
        items: [
          "Improved form labels and focus states",
          "Better support for screen reader announcements",
          "Reduced interaction complexity in checkout",
        ],
      },
      {
        title: "Feedback channel",
        body: "If something is hard to use, tell us and we will prioritize fixes.",
        items: [
          "Report issues through support",
          "Include device/browser context when possible",
          "Track status of accessibility fixes",
        ],
      },
    ],
    actions: [
      { label: "Contact support", href: "/contact-support" },
      { label: "Open help center", href: "/help", style: "secondary" },
    ],
  },
};
