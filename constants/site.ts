export const site = {
  name: "Shubham Traders",
  tagline: "Processing Quality. Building Trust.",
  description:
    "A trusted coriander processing and trading company based in Neemuch, Madhya Pradesh, specializing in machine cleaning, grading, sorting, and packaging.",
  founded: 2012,
  location: {
    city: "Neemuch",
    state: "Madhya Pradesh",
    country: "India",
    full: "Neemuch, Madhya Pradesh, India",
  },
  contact: {
    phone: `+91 ${process.env.NEXT_PUBLIC_CONTACT_NUMBER?.slice(0, 5)} ${process.env.NEXT_PUBLIC_CONTACT_NUMBER?.slice(5)}`,
    phoneRaw: `+91${process.env.NEXT_PUBLIC_CONTACT_NUMBER}`,
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919584452593",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@shubhamtraders.in",
    address: "Jamuniya kalan, Neemuch, Madhya Pradesh 458441",
    hours: "Mon – Sat · 9:00 AM – 7:00 PM",
  },
  social: {
    facebook: "#",
    instagram: "#",
    linkedin: "#",
  },
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Process", href: "/process" },
  { label: "Machines", href: "/machines" },
  { label: "Quality", href: "/quality" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const heroImages = {
  seeds:
    "https://images.pexels.com/photos/10487771/pexels-photo-10487771.jpeg?auto=compress&cs=tinysrgb&w=1200",
  leaves:
    "https://images.pexels.com/photos/10329642/pexels-photo-10329642.jpeg?auto=compress&cs=tinysrgb&w=1200",
  field:
    "https://images.pexels.com/photos/36886952/pexels-photo-36886952.jpeg?auto=compress&cs=tinysrgb&w=1200",
  factory:
    "https://images.pexels.com/photos/36823725/pexels-photo-36823725.jpeg?auto=compress&cs=tinysrgb&w=1600",
  machine:
    "https://images.pexels.com/photos/11679691/pexels-photo-11679691.jpeg?auto=compress&cs=tinysrgb&w=1200",
  packing:
    "https://images.pexels.com/photos/5532664/pexels-photo-5532664.jpeg?auto=compress&cs=tinysrgb&w=1200",
  warehouse:
    "https://images.pexels.com/photos/13830911/pexels-photo-13830911.jpeg?auto=compress&cs=tinysrgb&w=1200",
  inspection:
    "https://images.pexels.com/photos/17765437/pexels-photo-17765437.jpeg?auto=compress&cs=tinysrgb&w=1200",
  farmer:
    "https://images.pexels.com/photos/11070641/pexels-photo-11070641.jpeg?auto=compress&cs=tinysrgb&w=1200",
  harvest:
    "https://images.pexels.com/photos/18431220/pexels-photo-18431220.jpeg?auto=compress&cs=tinysrgb&w=1200",
  spiceBags:
    "https://images.pexels.com/photos/35431352/pexels-photo-35431352.jpeg?auto=compress&cs=tinysrgb&w=1200",
  spiceFlatlay:
    "https://images.pexels.com/photos/674483/pexels-photo-674483.jpeg?auto=compress&cs=tinysrgb&w=1200",
  macroSeeds:
    "https://images.pexels.com/photos/35809381/pexels-photo-35809381.jpeg?auto=compress&cs=tinysrgb&w=1200",
  burlap:
    "https://images.pexels.com/photos/21958122/pexels-photo-21958122.jpeg?auto=compress&cs=tinysrgb&w=1200",
  cilantro:
    "https://images.pexels.com/photos/3866618/pexels-photo-3866618.jpeg?auto=compress&cs=tinysrgb&w=1200",
  conveyor:
    "https://images.pexels.com/photos/5532675/pexels-photo-5532675.jpeg?auto=compress&cs=tinysrgb&w=1200",
  bottling:
    "https://images.pexels.com/photos/38336747/pexels-photo-38336747.jpeg?auto=compress&cs=tinysrgb&w=1200",
  grainSort:
    "https://images.pexels.com/photos/1267326/pexels-photo-1267326.jpeg?auto=compress&cs=tinysrgb&w=1200",
  grainHands:
    "https://images.pexels.com/photos/5538162/pexels-photo-5538162.jpeg?auto=compress&cs=tinysrgb&w=1200",
  spicesTray:
    "https://images.pexels.com/photos/4871315/pexels-photo-4871315.jpeg?auto=compress&cs=tinysrgb&w=1200",
};

export const journey = [
  {
    step: "Farm",
    icon: "Sprout",
    desc: "Sourced directly from trusted farms across Madhya Pradesh, Rajasthan & Gujarat.",
  },
  {
    step: "Collection",
    icon: "Truck",
    desc: "Raw coriander collected and brought to our processing facility in Neemuch.",
  },
  {
    step: "Cleaning",
    icon: "Sparkles",
    desc: "Advanced machines remove dust, stones, and foreign particles.",
  },
  {
    step: "Grading",
    icon: "Filter",
    desc: "Precision grading classifies seeds by size for consistent quality.",
  },
  {
    step: "Quality Check",
    icon: "ShieldCheck",
    desc: "Every batch is inspected for purity, moisture, and consistency.",
  },
  {
    step: "Packaging",
    icon: "Package",
    desc: "Hygienic, secure packaging suitable for transport and storage.",
  },
  {
    step: "Dispatch",
    icon: "Send",
    desc: "Reliable dispatch to traders, wholesalers, and businesses nationwide.",
  },
];

export const services = [
  {
    title: "Machine Cleaning",
    slug: "machine-cleaning",
    icon: "Sparkles",
    desc: "Our advanced cleaning process removes dust, stones, and unwanted materials, ensuring cleaner and higher-quality coriander.",
    image: heroImages.macroSeeds,
    points: [
      "Dust & stone removal",
      "Foreign particle separation",
      "Improved product quality",
    ],
  },
  {
    title: "Grading",
    slug: "grading",
    icon: "Filter",
    desc: "We use precision grading machines to classify coriander based on size and quality, helping customers receive uniform products.",
    image: heroImages.grainSort,
    points: [
      "Size-based classification",
      "Uniform consistency",
      "Better market value",
    ],
  },
  {
    title: "Sorting",
    slug: "sorting",
    icon: "ListFilter",
    desc: "Our sorting process improves product consistency and removes defective or damaged seeds.",
    image: heroImages.grainHands,
    points: [
      "Defective seed removal",
      "Consistency improvement",
      "Purity assurance",
    ],
  },
  {
    title: "Packaging",
    slug: "packaging",
    icon: "Package",
    desc: "Hygienic packaging methods preserve freshness and protect the product during transportation.",
    image: heroImages.burlap,
    points: [
      "Hygienic sealing",
      "Transport-safe packing",
      "Freshness preservation",
    ],
  },
  {
    title: "Bulk Supply",
    slug: "bulk-supply",
    icon: "Truck",
    desc: "We provide dependable bulk supply solutions for traders, wholesalers, and businesses.",
    image: heroImages.warehouse,
    points: [
      "Large-volume capacity",
      "Reliable timelines",
      "Nationwide dispatch",
    ],
  },
];

export const machines = [
  {
    name: "Seed Cleaning Machine",
    slug: "seed-cleaning",
    desc: "Removes dust, stones, and foreign particles with high efficiency.",
    image: heroImages.factory,
    specs: [
      { label: "Capacity", value: "1200 KG / Hour" },
      { label: "Power", value: "5 HP Motor" },
      { label: "Screen Type", value: "Triple Layer" },
      { label: "Automation", value: "Semi-Automatic" },
    ],
    working:
      "Raw coriander passes through a series of vibrating screens that separate dust, stones, and lightweight impurities. Triple-layer sieves ensure thorough cleaning at every pass.",
    benefits: [
      "High cleaning efficiency",
      "Minimal product loss",
      "Consistent output quality",
    ],
  },
  {
    name: "Gravity Separator",
    slug: "gravity-separator",
    desc: "Separates damaged or lightweight seeds to improve overall quality.",
    image: heroImages.machine,
    specs: [
      { label: "Capacity", value: "800 KG / Hour" },
      { label: "Power", value: "3 HP Motor" },
      { label: "Deck Type", value: "Adjustable Tilting" },
      { label: "Air Control", value: "Variable" },
    ],
    working:
      "The gravity deck uses air resistance and vibration to stratify seeds by density. Damaged and lightweight seeds rise to the top and are separated from healthy, dense grains.",
    benefits: [
      "Removes damaged seeds",
      "Improves purity",
      "Enhances grade consistency",
    ],
  },
  {
    name: "Grading Machine",
    slug: "grading-machine",
    desc: "Sorts coriander according to size for better consistency.",
    image: heroImages.conveyor,
    specs: [
      { label: "Capacity", value: "1000 KG / Hour" },
      { label: "Power", value: "4 HP Motor" },
      { label: "Sieve Range", value: "Customizable" },
      { label: "Grades", value: "3 Size Grades" },
    ],
    working:
      "Interchangeable cylindrical and flat sieves sort seeds into precise size categories. Each grade is collected in separate outlets for uniform, market-ready lots.",
    benefits: [
      "Uniform size grades",
      "Higher market value",
      "Customizable sieves",
    ],
  },
  {
    name: "Packaging Machine",
    slug: "packaging-machine",
    desc: "Ensures secure and hygienic packing for transportation and storage.",
    image: heroImages.packing,
    specs: [
      { label: "Bag Sizes", value: "25 / 40 / 50 KG" },
      { label: "Power", value: "2 HP Motor" },
      { label: "Weighing", value: "Auto-Pneumatic" },
      { label: "Sealing", value: "Heat Stitched" },
    ],
    working:
      "Auto-pneumatic weighing fills each bag to exact weight, then heat-stitched sealing locks in freshness. Compatible with jute, PP, and custom packaging formats.",
    benefits: [
      "Accurate weighing",
      "Tamper-proof sealing",
      "Flexible bag sizes",
    ],
  },
];

export const products = [
  {
    name: "Premium Machine Cleaned Coriander",
    slug: "premium-machine-cleaned",
    desc: "Carefully processed coriander with enhanced cleanliness and purity.",
    image: heroImages.macroSeeds,
    quality: {
      moisture: "Below 9%",
      purity: "99%+",
      foreignMatter: "Below 0.5%",
    },
    packing: ["25 KG", "40 KG", "50 KG", "Custom"],
  },
  {
    name: "Graded Coriander",
    slug: "graded-coriander",
    desc: "Uniformly graded coriander suitable for wholesale and commercial markets.",
    image: heroImages.spiceFlatlay,
    quality: {
      moisture: "Below 9%",
      purity: "98%+",
      foreignMatter: "Below 1%",
    },
    packing: ["25 KG", "40 KG", "50 KG", "Custom"],
  },
  {
    name: "Bulk Supply Coriander",
    slug: "bulk-supply",
    desc: "Reliable supply for large-volume requirements across different markets.",
    image: heroImages.spiceBags,
    quality: {
      moisture: "Below 10%",
      purity: "97%+",
      foreignMatter: "Below 1.5%",
    },
    packing: ["50 KG", "Custom Packaging"],
  },
];

export const packagingOptions = [
  { size: "25 KG", use: "Retail & small wholesale", icon: "Package" },
  { size: "40 KG", use: "Standard commercial supply", icon: "Boxes" },
  { size: "50 KG", use: "Bulk & export orders", icon: "Container" },
  { size: "Custom", use: "Tailored to your requirements", icon: "Settings" },
];

export const stats = [
  { value: 12, suffix: "+", label: "Years of Experience" },
  { value: 800, suffix: "+", label: "Trusted Farmers" },
  { value: 20000, suffix: "+", label: "Tons Processed", compact: true },
  { value: 99, suffix: "%", label: "Customer Satisfaction" },
];

export const liveStats = [
  {
    label: "Processing Capacity",
    value: "1200",
    unit: "KG / Hour",
    icon: "Gauge",
  },
  {
    label: "Daily Output",
    value: "10,000",
    unit: "KG / Day",
    icon: "TrendingUp",
  },
  { label: "Purity Standard", value: "99", unit: "% +", icon: "ShieldCheck" },
  { label: "On-Time Dispatch", value: "98", unit: "%", icon: "Truck" },
];

export const whyChooseUs = [
  {
    title: "Modern Processing Machinery",
    icon: "Cog",
    desc: "State-of-the-art equipment for cleaning, grading, and packaging.",
  },
  {
    title: "Experienced & Skilled Team",
    icon: "Users",
    desc: "A dedicated team with years of hands-on processing expertise.",
  },
  {
    title: "Reliable Bulk Supply",
    icon: "Truck",
    desc: "Consistent large-volume supply for traders and wholesalers.",
  },
  {
    title: "Consistent Product Quality",
    icon: "BadgeCheck",
    desc: "Every batch meets strict quality and purity standards.",
  },
  {
    title: "Timely Delivery",
    icon: "Clock",
    desc: "Efficient logistics ensure your orders arrive on schedule.",
  },
  {
    title: "Transparent Business Practices",
    icon: "Handshake",
    desc: "Honest, clear, and dependable dealings with every partner.",
  },
];

export const certifications = [
  {
    name: "FSSAI",
    desc: "Food Safety & Standards Authority of India",
    icon: "ShieldCheck",
  },
  { name: "GST", desc: "Goods & Services Tax Registered", icon: "Receipt" },
  {
    name: "MSME",
    desc: "Micro, Small & Medium Enterprises",
    icon: "Building2",
  },
];

export const timeline = [
  {
    year: "2012",
    title: "Started",
    desc: "Shubham Traders began operations in Neemuch with a focus on quality coriander trading.",
    icon: "Sprout",
  },
  {
    year: "2016",
    title: "New Machines",
    desc: "Invested in modern cleaning and grading machinery to scale processing capacity.",
    icon: "Cog",
  },
  {
    year: "2020",
    title: "Expansion",
    desc: "Expanded our facility and supply network across multiple states.",
    icon: "TrendingUp",
  },
  {
    year: "2025",
    title: "Modern Processing",
    desc: "Fully equipped with advanced machinery for end-to-end coriander processing.",
    icon: "Factory",
  },
];

export const testimonials = [
  {
    name: "Rajesh Agarwal",
    role: "Wholesaler · Indore",
    quote:
      "The consistency and cleanliness of Shubham Traders' coriander is unmatched. Our customers always come back satisfied.",
    rating: 5,
  },
  {
    name: "Mahesh Patil",
    role: "Trader · Mumbai",
    quote:
      "Reliable bulk supply and on-time delivery every single order. A partner we genuinely trust.",
    rating: 5,
  },
  {
    name: "Suresh Kumar",
    role: "Farmer · Neemuch",
    quote:
      "Transparent dealings and fair process. They treat farmers with respect and honesty.",
    rating: 5,
  },
];

export const faqs = [
  {
    q: "Do you supply bulk quantities?",
    a: "Yes. We specialize in bulk supply for traders, wholesalers, and businesses across India, with reliable timelines.",
  },
  {
    q: "What is the minimum order quantity?",
    a: "Our minimum order is typically 25 KG. For custom or large-volume requirements, please contact us directly.",
  },
  {
    q: "What is the typical processing time?",
    a: "Most standard orders are processed and dispatched within 2–4 business days depending on volume.",
  },
  {
    q: "Where are you located?",
    a: "We are based in Neemuch, Madhya Pradesh — one of India's well-known agricultural regions for coriander.",
  },
  {
    q: "What are your working hours?",
    a: "We operate Monday to Saturday, 9:00 AM to 7:00 PM. You can reach us via phone, WhatsApp, or the inquiry form.",
  },
];

export const processSteps = [
  {
    step: "Raw Material Collection",
    icon: "Sprout",
    desc: "Coriander is sourced from trusted farms and collected at our facility.",
  },
  {
    step: "Initial Inspection",
    icon: "Search",
    desc: "Each lot is inspected for quality before processing begins.",
  },
  {
    step: "Machine Cleaning",
    icon: "Sparkles",
    desc: "Dust, stones, and foreign particles are removed.",
  },
  {
    step: "Dust Removal",
    icon: "Wind",
    desc: "Air-based systems extract fine dust and lightweight matter.",
  },
  {
    step: "Precision Grading",
    icon: "Filter",
    desc: "Seeds are classified by size for uniform consistency.",
  },
  {
    step: "Quality Inspection",
    icon: "ShieldCheck",
    desc: "Purity, moisture, and consistency are verified.",
  },
  {
    step: "Packaging",
    icon: "Package",
    desc: "Hygienic, secure packaging for transport and storage.",
  },
  {
    step: "Storage",
    icon: "Warehouse",
    desc: "Finished goods stored in controlled conditions.",
  },
  {
    step: "Dispatch",
    icon: "Send",
    desc: "Reliable dispatch to customers nationwide.",
  },
];

export const supplyNetwork = [
  { state: "Madhya Pradesh", role: "Home Base", primary: true },
  { state: "Rajasthan", role: "Active Supply" },
  { state: "Gujarat", role: "Active Supply" },
];

export const farmerBenefits = [
  {
    title: "Easy Process",
    icon: "Sparkles",
    desc: "Simple, transparent collection and intake at our facility.",
  },
  {
    title: "Fast Payment",
    icon: "Wallet",
    desc: "Prompt, fair settlements with no delays.",
  },
  {
    title: "Modern Machines",
    icon: "Cog",
    desc: "Your produce processed on advanced, efficient machinery.",
  },
  {
    title: "Support",
    icon: "LifeBuoy",
    desc: "Dedicated assistance at every step of the partnership.",
  },
];

export const sustainability = [
  {
    title: "Dust Control",
    icon: "Wind",
    desc: "Closed-system dust extraction keeps the facility and air clean.",
  },
  {
    title: "Clean Processing",
    icon: "Sparkles",
    desc: "Hygienic methods maintain product and facility cleanliness.",
  },
  {
    title: "Waste Management",
    icon: "Recycle",
    desc: "Byproducts are segregated and managed responsibly.",
  },
  {
    title: "Energy Efficient Machines",
    icon: "Zap",
    desc: "Modern equipment designed to minimize energy use.",
  },
];

export const qualityStandards = [
  "Modern Processing Equipment",
  "Careful Inspection",
  "Hygienic Handling",
  "Secure Packaging",
  "Freshness Preservation",
];

export const galleryItems = [
  {
    src: heroImages.factory,
    title: "Processing Facility",
    category: "Facility",
  },
  {
    src: heroImages.macroSeeds,
    title: "Cleaned Coriander",
    category: "Product",
  },
  { src: heroImages.machine, title: "Sorting Line", category: "Machinery" },
  { src: heroImages.burlap, title: "Packaged Lots", category: "Packaging" },
  { src: heroImages.warehouse, title: "Warehouse", category: "Facility" },
  { src: heroImages.grainHands, title: "Quality Check", category: "Quality" },
  { src: heroImages.conveyor, title: "Conveyor System", category: "Machinery" },
  { src: heroImages.spiceBags, title: "Market Dispatch", category: "Dispatch" },
  {
    src: heroImages.inspection,
    title: "Batch Inspection",
    category: "Quality",
  },
  {
    src: heroImages.cilantro,
    title: "Fresh Harvest",
    category: "Raw Material",
  },
  { src: heroImages.packing, title: "Packing Unit", category: "Packaging" },
  {
    src: heroImages.spicesTray,
    title: "Finished Product",
    category: "Product",
  },
];

export const factoryTour = [
  {
    name: "Factory Entrance",
    desc: "Welcome to our Neemuch processing facility.",
    image: heroImages.factory,
    icon: "DoorOpen",
  },
  {
    name: "Cleaning Unit",
    desc: "Where raw coriander is cleaned of all impurities.",
    image: heroImages.macroSeeds,
    icon: "Sparkles",
  },
  {
    name: "Grading",
    desc: "Precision sizing for consistent, uniform lots.",
    image: heroImages.grainSort,
    icon: "Filter",
  },
  {
    name: "Packing",
    desc: "Hygienic, secure packaging for every order.",
    image: heroImages.burlap,
    icon: "Package",
  },
  {
    name: "Warehouse",
    desc: "Controlled storage before dispatch.",
    image: heroImages.warehouse,
    icon: "Warehouse",
  },
];

export const values = [
  {
    name: "Quality",
    icon: "BadgeCheck",
    desc: "Uncompromising standards in every batch.",
  },
  {
    name: "Trust",
    icon: "Handshake",
    desc: "Honest, dependable partnerships.",
  },
  {
    name: "Integrity",
    icon: "ShieldCheck",
    desc: "Transparent and ethical practices.",
  },
  {
    name: "Innovation",
    icon: "Lightbulb",
    desc: "Modern methods and continuous improvement.",
  },
  {
    name: "Customer Satisfaction",
    icon: "Heart",
    desc: "Putting partners first, always.",
  },
];

export const aboutContent = {
  heading: "Built on Trust. Driven by Quality.",
  content:
    "Shubham Traders is a coriander processing and trading company located in Neemuch, one of India's well-known agricultural regions. Our facility is equipped with modern machinery that helps us deliver clean, graded, and high-quality coriander for the market.\n\nWe work with dedication, transparency, and a commitment to quality, building long-term relationships with farmers, traders, wholesalers, and business partners.",
  mission:
    "To provide reliable coriander processing services through modern technology, consistent quality standards, and customer-focused operations.",
  vision:
    "To become one of the most trusted names in coriander processing by delivering quality products and building lasting relationships across the agricultural supply chain.",
};
