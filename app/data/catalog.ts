export type Product = {
  name: string;
  slug: string;
  price: string;
  priceValue: number;
  rating: string;
  reviews: string;
  category: string;
  tag: string;
  description: string;
  image: string;
  gallery: string[];
  prime: boolean;
  stock: number;
};

const detailGallery = [
  "/images/illustrations/details/detail-1.svg",
  "/images/illustrations/details/detail-2.svg",
  "/images/illustrations/details/detail-3.svg",
  "/images/illustrations/details/detail-4.svg",
];

export const categories = [
  {
    label: "Electronics",
    slug: "electronics",
    image: "/images/illustrations/categories/electronics.svg",
  },
  {
    label: "Home & Kitchen",
    slug: "home-kitchen",
    image: "/images/illustrations/categories/home-kitchen.svg",
  },
  {
    label: "Fashion",
    slug: "fashion",
    image: "/images/illustrations/categories/fashion.svg",
  },
  {
    label: "Beauty",
    slug: "beauty",
    image: "/images/illustrations/categories/beauty.svg",
  },
  {
    label: "Sports",
    slug: "sports",
    image: "/images/illustrations/categories/sports.svg",
  },
  {
    label: "Office",
    slug: "office",
    image: "/images/illustrations/categories/office.svg",
  },
];

export const products: Product[] = [
  {
    name: "Nova wireless earbuds",
    slug: "nova-wireless-earbuds",
    price: "$89",
    priceValue: 89,
    rating: "4.7",
    reviews: "12,490",
    category: "Electronics",
    tag: "Best Seller",
    description:
      "Active noise canceling, adaptive fit, and 28-hour battery with fast charge.",
    image: "/images/illustrations/products/earbuds.svg",
    gallery: ["/images/illustrations/products/earbuds.svg", ...detailGallery],
    prime: true,
    stock: 24,
  },
  {
    name: "Aero standing desk",
    slug: "aero-standing-desk",
    price: "$289",
    priceValue: 289,
    rating: "4.7",
    reviews: "2,441",
    category: "Office",
    tag: "Top Rated",
    description:
      "Quiet dual motors, preset heights, and a matte bamboo surface.",
    image: "/images/illustrations/products/standing-desk.svg",
    gallery: ["/images/illustrations/products/standing-desk.svg", ...detailGallery],
    prime: true,
    stock: 8,
  },
  {
    name: "Arc smart toaster",
    slug: "arc-smart-toaster",
    price: "$64",
    priceValue: 64,
    rating: "4.6",
    reviews: "8,122",
    category: "Home & Kitchen",
    tag: "Editors' Pick",
    description:
      "Smart browning sensors with bagel, defrost, and artisan modes.",
    image: "/images/illustrations/products/toaster.svg",
    gallery: ["/images/illustrations/products/toaster.svg", ...detailGallery],
    prime: true,
    stock: 19,
  },
  {
    name: "Pulse fitness tracker",
    slug: "pulse-fitness-tracker",
    price: "$74",
    priceValue: 74,
    rating: "4.6",
    reviews: "6,330",
    category: "Sports",
    tag: "Trending",
    description:
      "Sleep scoring, wellness insights, and 10-day battery life.",
    image: "/images/illustrations/products/fitness-tracker.svg",
    gallery: ["/images/illustrations/products/fitness-tracker.svg", ...detailGallery],
    prime: true,
    stock: 0,
  },
  {
    name: "Cloud knit throw",
    slug: "cloud-knit-throw",
    price: "$39",
    priceValue: 39,
    rating: "4.5",
    reviews: "9,841",
    category: "Home & Kitchen",
    tag: "Cozy pick",
    description:
      "Oversized waffle knit with a soft brushed finish.",
    image: "/images/illustrations/products/throw.svg",
    gallery: ["/images/illustrations/products/throw.svg", ...detailGallery],
    prime: true,
    stock: 42,
  },
  {
    name: "Terra active jogger",
    slug: "terra-active-jogger",
    price: "$28",
    priceValue: 28,
    rating: "4.4",
    reviews: "18,002",
    category: "Fashion",
    tag: "Everyday",
    description:
      "Moisture-wicking fabric with four-way stretch.",
    image: "/images/illustrations/products/jogger.svg",
    gallery: ["/images/illustrations/products/jogger.svg", ...detailGallery],
    prime: false,
    stock: 15,
  },
  {
    name: "Lumen task lamp",
    slug: "lumen-task-lamp",
    price: "$52",
    priceValue: 52,
    rating: "4.8",
    reviews: "3,204",
    category: "Home & Kitchen",
    tag: "Design pick",
    description:
      "Warm lighting with adjustable arm and matte finish.",
    image: "/images/illustrations/products/lamp.svg",
    gallery: ["/images/illustrations/products/lamp.svg", ...detailGallery],
    prime: true,
    stock: 9,
  },
  {
    name: "Saffron mist eau de parfum",
    slug: "saffron-mist-eau-de-parfum",
    price: "$140",
    priceValue: 140,
    rating: "4.9",
    reviews: "1,218",
    category: "Beauty",
    tag: "Luxury",
    description:
      "Amber, saffron, and cedarwood with 8-hour wear.",
    image: "/images/illustrations/products/perfume.svg",
    gallery: ["/images/illustrations/products/perfume.svg", ...detailGallery],
    prime: false,
    stock: 6,
  },
  {
    name: "Studio planner",
    slug: "studio-planner",
    price: "$19",
    priceValue: 19,
    rating: "4.9",
    reviews: "5,710",
    category: "Office",
    tag: "Staff pick",
    description:
      "Weekly spreads, goal tracking, and dot grid notes.",
    image: "/images/illustrations/products/planner.svg",
    gallery: ["/images/illustrations/products/planner.svg", ...detailGallery],
    prime: true,
    stock: 27,
  },
  {
    name: "Zen air purifier",
    slug: "zen-air-purifier",
    price: "$118",
    priceValue: 118,
    rating: "4.6",
    reviews: "2,908",
    category: "Home & Kitchen",
    tag: "Healthy home",
    description:
      "HEPA filtration with quiet night mode.",
    image: "/images/illustrations/products/air-purifier.svg",
    gallery: ["/images/illustrations/products/air-purifier.svg", ...detailGallery],
    prime: true,
    stock: 12,
  },
  {
    name: "Summit trail backpack",
    slug: "summit-trail-backpack",
    price: "$84",
    priceValue: 84,
    rating: "4.7",
    reviews: "6,012",
    category: "Sports",
    tag: "Outdoor",
    description:
      "Water-resistant shell with 32L capacity.",
    image: "/images/illustrations/products/backpack.svg",
    gallery: ["/images/illustrations/products/backpack.svg", ...detailGallery],
    prime: false,
    stock: 18,
  },
  {
    name: "Velvet matte lipstick",
    slug: "velvet-matte-lipstick",
    price: "$22",
    priceValue: 22,
    rating: "4.5",
    reviews: "4,531",
    category: "Beauty",
    tag: "Vegan",
    description:
      "Long-wear color with moisturizing oils.",
    image: "/images/illustrations/products/lipstick.svg",
    gallery: ["/images/illustrations/products/lipstick.svg", ...detailGallery],
    prime: true,
    stock: 33,
  },
];

export const deals = [
  {
    title: "Flash Deals",
    note: "Up to 60% off",
    price: "$39",
    tag: "Limited time",
    image: "/images/illustrations/deals/deal-fashion.svg",
  },
  {
    title: "Home Audio",
    note: "Bundles from",
    price: "$149",
    tag: "Top-rated",
    image: "/images/illustrations/deals/deal-audio.svg",
  },
  {
    title: "Fashion Week",
    note: "Styles from",
    price: "$24",
    tag: "Trending",
    image: "/images/illustrations/deals/deal-style.svg",
  },
  {
    title: "Wellness",
    note: "Daily rituals",
    price: "$18",
    tag: "Best value",
    image: "/images/illustrations/deals/deal-wellness.svg",
  },
];

export const curatedRows = [
  {
    label: "Inspired by your browsing history",
    items: [
      "Minimalist desk set",
      "Noise-canceling headset",
      "Neutral sneakers",
      "Matte drinkware",
      "Studio backpack",
      "Smart lamp",
    ],
  },
  {
    label: "Recommended for your business",
    items: [
      "Bulk sticky notes",
      "Shipping supplies",
      "Wireless scanners",
      "Label printers",
      "Thermal rolls",
      "Packaging tape",
    ],
  },
];
