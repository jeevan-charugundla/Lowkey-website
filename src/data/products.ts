export type ProductBenefit = {
  icon: "droplet" | "leaf" | "sparkles" | "sun" | "shield" | "thermometer" | "clock" | "heart";
  title: string;
  description: string;
};

export type ProductSpotlightItem = {
  name: string;
  summary: string;
  tone: string;
};

export type ProductStep = {
  step: string;
  title: string;
  description: string;
};

export type ProductFaq = {
  question: string;
  answer: string;
};

export type ProductSpec = {
  label: string;
  value: string;
};

export type Product = {
  id: number;
  slug: string;
  kind: "skincare" | "healthcare";
  name: string;
  category: "Skincare" | "Bodycare" | "Wellness";
  type: string;
  size: string;
  variants?: string[];
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  tag?: string;
  description: string;
  image: string;
  gallery?: string[];
  tone: string;
  benefitHeadline: string;
  benefitItalic: string;
  benefits: ProductBenefit[];
  spotlightEyebrow: string;
  spotlightTitle: string;
  spotlightSubtitle: string;
  spotlightItems: ProductSpotlightItem[];
  howToUseTitle: string;
  steps: ProductStep[];
  specs: ProductSpec[];
  faqs: ProductFaq[];
};

export const products: Product[] = [
  {
    id: 3,
    slug: "gentle-face-wash",
    kind: "skincare",
    name: "LOWKEY Gentle Face Wash",
    category: "Skincare",
    type: "Cleanser · 100 ml",
    size: "100 ml",
    variants: ["100 ml"],
    price: 299,
    rating: 4.8,
    reviews: 93,
    tag: "DAILY ESSENTIAL",
    description:
      "A mild, everyday cleanser that removes dirt and excess oil without drying your skin.",
    image: "/images/products/face-wash.jpg",
    gallery: ["/images/products/face-wash.jpg"],
    tone: "#F2E7EA",
    benefitHeadline: "Everyday cleansing with a",
    benefitItalic: "gentle touch.",
    benefits: [
      {
        icon: "droplet",
        title: "Cleanses Gently",
        description: "Removes everyday impurities and excess oil without stripping.",
      },
      {
        icon: "leaf",
        title: "Feels Refreshing",
        description: "Leaves skin feeling clean, soft, and comfortable.",
      },
      {
        icon: "sparkles",
        title: "Everyday Essential",
        description: "A simple, comforting cleanser made for morning and evening use.",
      },
    ],
    spotlightEyebrow: "INGREDIENT SPOTLIGHT",
    spotlightTitle: "Thoughtfully chosen care.",
    spotlightSubtitle:
      "Crafted as a mild daily cleanser to keep your routine simple and balanced.",
    spotlightItems: [
      {
        name: "Gentle Cleansing Base",
        summary: "Lifts away daily buildup while respecting skin comfort.",
        tone: "#F2E7EA",
      },
      {
        name: "Moisture-Respecting Formula",
        summary: "Designed so skin never feels tight or overly dry after rinsing.",
        tone: "#EADCD7",
      },
    ],
    howToUseTitle: "A simple, 3-step routine.",
    steps: [
      {
        step: "01",
        title: "Wet your face",
        description: "Splash lukewarm water onto your face and neck.",
      },
      {
        step: "02",
        title: "Gently massage",
        description: "Take a small amount and massage in soft circular motions.",
      },
      {
        step: "03",
        title: "Rinse thoroughly",
        description: "Rinse well with water and pat dry with a clean towel.",
      },
    ],
    specs: [
      { label: "Category", value: "Skincare · Daily Cleanser" },
      { label: "Net Quantity", value: "100 ml" },
      { label: "Usage", value: "Morning and evening daily cleansing" },
      { label: "Storage", value: "Store in a cool, dry place away from direct sunlight." },
    ],
    faqs: [
      {
        question: "Is this face wash suitable for daily use?",
        answer:
          "Yes, LOWKEY Gentle Face Wash is formulated as a mild everyday cleanser for morning and evening routines.",
      },
      {
        question: "What is the pack size?",
        answer: "Each tube contains 100 ml of product.",
      },
      {
        question: "How should I store it?",
        answer:
          "Keep the cap closed tightly after use and store in a cool, dry place away from direct sunlight.",
      },
    ],
  },
  {
    id: 1,
    slug: "vitamin-c-face-serum",
    kind: "skincare",
    name: "LOWKEY Vitamin C Face Serum",
    category: "Skincare",
    type: "Serum · 30 ml",
    size: "30 ml",
    variants: ["30 ml"],
    price: 699,
    oldPrice: 899,
    rating: 4.9,
    reviews: 124,
    tag: "BESTSELLER",
    description:
      "A lightweight daily brightening serum formulated for a radiant, even-toned complexion.",
    image: "/images/products/vitamin-c-serum.jpg",
    gallery: ["/images/products/vitamin-c-serum.jpg"],
    tone: "#eadfd3",
    benefitHeadline: "Daily radiance in a",
    benefitItalic: "weightless drop.",
    benefits: [
      {
        icon: "sparkles",
        title: "Brightening Care",
        description: "Supports a fresher, more luminous-looking complexion.",
      },
      {
        icon: "droplet",
        title: "Fast Absorbing",
        description: "Lightweight serum texture that layers easily under moisturizer.",
      },
      {
        icon: "sun",
        title: "Morning Ritual",
        description: "Pairs naturally with daily moisturizer and SPF 50 sunscreen.",
      },
    ],
    spotlightEyebrow: "INGREDIENT SPOTLIGHT",
    spotlightTitle: "Focused daily brightening.",
    spotlightSubtitle:
      "Designed to fit effortlessly after cleansing and before moisturizing.",
    spotlightItems: [
      {
        name: "Vitamin C Care",
        summary: "Helps support an even-looking, refreshed daily glow.",
        tone: "#F2E7EA",
      },
      {
        name: "Lightweight Serum Base",
        summary: "Absorbs cleanly without heaviness or sticky residue.",
        tone: "#EADCD7",
      },
    ],
    howToUseTitle: "Layer cleanly in 3 steps.",
    steps: [
      {
        step: "01",
        title: "Cleanse first",
        description: "Start with clean, slightly damp skin after washing your face.",
      },
      {
        step: "02",
        title: "Apply 2–3 drops",
        description: "Dispense a few drops and press gently across face and neck.",
      },
      {
        step: "03",
        title: "Seal with moisture",
        description: "Follow with moisturizer and SPF during the daytime.",
      },
    ],
    specs: [
      { label: "Category", value: "Skincare · Daily Serum" },
      { label: "Net Quantity", value: "30 ml dropper bottle" },
      { label: "Usage", value: "Apply after cleansing, before moisturizing" },
      { label: "Storage", value: "Keep tightly sealed in a cool, dark place." },
    ],
    faqs: [
      {
        question: "When should I apply LOWKEY Vitamin C Face Serum?",
        answer:
          "Apply after cleansing and before your moisturizer. In the morning, follow with SPF 50 Sunscreen.",
      },
      {
        question: "What size is the bottle?",
        answer: "It comes in a 30 ml dark-tinted dropper bottle.",
      },
      {
        question: "Can I layer it with moisturizer and sunscreen?",
        answer:
          "Yes, its lightweight texture is designed to layer smoothly under LOWKEY Hydrating Face Moisturizer and SPF 50 Sunscreen.",
      },
    ],
  },
  {
    id: 2,
    slug: "hydrating-face-moisturizer",
    kind: "skincare",
    name: "LOWKEY Hydrating Face Moisturizer",
    category: "Skincare",
    type: "Face cream · 50 g",
    size: "50 g",
    variants: ["50 g"],
    price: 349,
    rating: 4.7,
    reviews: 86,
    description:
      "A comforting everyday moisturizer that locks in hydration and leaves skin feeling soft and supple.",
    image: "/images/products/moisturizer.jpg",
    gallery: ["/images/products/moisturizer.jpg"],
    tone: "#e8d8c8",
    benefitHeadline: "Soft, lasting comfort",
    benefitItalic: "every single day.",
    benefits: [
      {
        icon: "droplet",
        title: "Locks In Hydration",
        description: "Helps keep skin feeling nourished, plump, and comfortable.",
      },
      {
        icon: "leaf",
        title: "Soft Cushion Texture",
        description: "Spreads smoothly without feeling greasy or heavy.",
      },
      {
        icon: "heart",
        title: "AM & PM Ready",
        description: "Works equally well under sunscreen or as an evening cream.",
      },
    ],
    spotlightEyebrow: "INGREDIENT SPOTLIGHT",
    spotlightTitle: "Comforting daily hydration.",
    spotlightSubtitle:
      "Created to seal in moisture after cleansing and serums for everyday softness.",
    spotlightItems: [
      {
        name: "Barrier-Friendly Moisture",
        summary: "Helps maintain a soft, supple skin feel throughout the day.",
        tone: "#F2E7EA",
      },
      {
        name: "Balanced Daily Cream",
        summary: "Rich enough to comfort dry areas yet light enough for daily wear.",
        tone: "#EADCD7",
      },
    ],
    howToUseTitle: "Seal in hydration in 3 steps.",
    steps: [
      {
        step: "01",
        title: "Prep your skin",
        description: "Cleanse and apply your preferred serum first.",
      },
      {
        step: "02",
        title: "Dot & smooth",
        description: "Apply a pearl-sized amount evenly over face and neck.",
      },
      {
        step: "03",
        title: "Finish your routine",
        description: "Follow with SPF 50 Sunscreen in the morning.",
      },
    ],
    specs: [
      { label: "Category", value: "Skincare · Face Moisturizer" },
      { label: "Net Quantity", value: "50 g jar" },
      { label: "Usage", value: "Morning and night after cleansing/serum" },
      { label: "Storage", value: "Keep lid closed tightly in a cool, dry place." },
    ],
    faqs: [
      {
        question: "Can I use this moisturizer both morning and night?",
        answer:
          "Yes, it is designed for both daytime hydration under sunscreen and evening recovery.",
      },
      {
        question: "How much product is in the jar?",
        answer: "Each jar contains 50 g of moisturizer.",
      },
      {
        question: "Does it layer well after Vitamin C Face Serum?",
        answer:
          "Yes, apply it once your serum has absorbed to lock in hydration.",
      },
    ],
  },
  {
    id: 6,
    slug: "spf-50-sunscreen",
    kind: "skincare",
    name: "LOWKEY SPF 50 Sunscreen",
    category: "Skincare",
    type: "Sunscreen · 50 g",
    size: "50 g",
    variants: ["50 g"],
    price: 399,
    oldPrice: 499,
    rating: 4.9,
    reviews: 157,
    tag: "CUSTOMER FAVOURITE",
    description:
      "Broad-spectrum everyday sun protection with a weightless, zero-white-cast finish.",
    image: "/images/products/sunscreen.jpg",
    gallery: ["/images/products/sunscreen.jpg"],
    tone: "#eadcc9",
    benefitHeadline: "Weightless protection,",
    benefitItalic: "zero white cast.",
    benefits: [
      {
        icon: "sun",
        title: "Broad-Spectrum SPF 50",
        description: "Everyday sun protection made for daily indoor and outdoor wear.",
      },
      {
        icon: "sparkles",
        title: "Zero White Cast",
        description: "Blends seamlessly into skin with a natural, comfortable finish.",
      },
      {
        icon: "droplet",
        title: "Breathable Feel",
        description: "Lightweight lotion texture that layers cleanly over moisturizer.",
      },
    ],
    spotlightEyebrow: "INGREDIENT SPOTLIGHT",
    spotlightTitle: "Sun care you actually enjoy wearing.",
    spotlightSubtitle:
      "Formulated for comfortable daily reapplication without heaviness.",
    spotlightItems: [
      {
        name: "SPF 50 Shield",
        summary: "Dependable everyday protection as the final step of morning skincare.",
        tone: "#F2E7EA",
      },
      {
        name: "Weightless Finish",
        summary: "Designed to settle invisibly without chalkiness or grease.",
        tone: "#EADCD7",
      },
    ],
    howToUseTitle: "Protect your skin in 3 steps.",
    steps: [
      {
        step: "01",
        title: "Complete skincare",
        description: "Apply after cleansing and moisturizing in the morning.",
      },
      {
        step: "02",
        title: "Apply generously",
        description: "Smooth evenly over face, neck, and exposed areas 15 minutes before sun exposure.",
      },
      {
        step: "03",
        title: "Reapply as needed",
        description: "Reapply during extended outdoor time for consistent coverage.",
      },
    ],
    specs: [
      { label: "Category", value: "Skincare · Daily Sunscreen" },
      { label: "Protection", value: "SPF 50 Broad-Spectrum" },
      { label: "Net Quantity", value: "50 g tube" },
      { label: "Storage", value: "Store away from direct heat and sunlight." },
    ],
    faqs: [
      {
        question: "Does LOWKEY SPF 50 Sunscreen leave a white cast?",
        answer:
          "It is formulated for a weightless, zero-white-cast finish that blends cleanly.",
      },
      {
        question: "What is the net weight?",
        answer: "Each tube contains 50 g of sunscreen.",
      },
      {
        question: "When in my routine should I apply it?",
        answer:
          "Use it as the final step of your morning skincare routine before stepping out.",
      },
    ],
  },
  {
    id: 9,
    slug: "digital-infrared-thermometer",
    kind: "healthcare",
    name: "LOWKEY Digital Infrared Thermometer",
    category: "Wellness",
    type: "Healthcare · Non-contact",
    size: "Non-contact",
    variants: ["Standard"],
    price: 1299,
    rating: 4.8,
    reviews: 68,
    tag: "HEALTHCARE PICK",
    description:
      "Fast, hygienic non-contact infrared thermometer with a clear backlit digital display for everyday family care.",
    image: "/images/products/thermometer.jpg",
    gallery: ["/images/products/thermometer.jpg"],
    tone: "#F2E7EA",
    benefitHeadline: "Hygienic family care,",
    benefitItalic: "measured cleanly.",
    benefits: [
      {
        icon: "thermometer",
        title: "Non-Contact Reading",
        description: "Hygienic forehead measurement without physical skin contact.",
      },
      {
        icon: "clock",
        title: "Quick & Simple",
        description: "One-button operation with a clear backlit digital display.",
      },
      {
        icon: "shield",
        title: "Everyday Reliability",
        description: "Thoughtfully designed for calm, dependable home healthcare.",
      },
    ],
    spotlightEyebrow: "KEY FEATURES",
    spotlightTitle: "Thoughtful home healthcare.",
    spotlightSubtitle:
      "Built for fast, clean temperature checks with an easy-to-read digital screen.",
    spotlightItems: [
      {
        name: "Backlit Digital Display",
        summary: "Clear, high-contrast readout that is easy to check day or night.",
        tone: "#F2E7EA",
      },
      {
        name: "One-Button Operation",
        summary: "Ergonomic handheld design for effortless everyday home use.",
        tone: "#EADCD7",
      },
    ],
    howToUseTitle: "Simple 3-step measurement.",
    steps: [
      {
        step: "01",
        title: "Power on",
        description: "Press the power button to wake the backlit digital display.",
      },
      {
        step: "02",
        title: "Aim near forehead",
        description: "Hold steady at a short non-contact distance from the center of the forehead.",
      },
      {
        step: "03",
        title: "Read the display",
        description: "Press to measure and view the reading clearly on the screen.",
      },
    ],
    specs: [
      { label: "Category", value: "Healthcare · Infrared Thermometer" },
      { label: "Measurement Type", value: "Non-contact infrared" },
      { label: "Display", value: "Backlit digital screen" },
      { label: "Care & Storage", value: "Wipe gently with a dry soft cloth; store in a dry place." },
    ],
    faqs: [
      {
        question: "Does this thermometer require skin contact?",
        answer:
          "No, it is a non-contact infrared thermometer designed for hygienic forehead readings.",
      },
      {
        question: "Is it easy to read in low light?",
        answer:
          "Yes, it features a clear backlit digital display for comfortable reading.",
      },
      {
        question: "How should I clean and store it?",
        answer:
          "Wipe the exterior gently with a soft dry cloth and store in a cool, dry place.",
      },
    ],
  },
  {
    id: 4,
    slug: "silk-body-lotion",
    kind: "skincare",
    name: "Silk Body Lotion",
    category: "Bodycare",
    type: "Body lotion · 200 ml",
    size: "200 ml",
    variants: ["200 ml"],
    price: 549,
    rating: 4.8,
    reviews: 61,
    description:
      "A silky body lotion for a smooth, comfortable, cared-for feel.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    ],
    tone: "#e8d5ca",
    benefitHeadline: "Silky daily softness,",
    benefitItalic: "head to toe.",
    benefits: [
      {
        icon: "droplet",
        title: "Smooth Hydration",
        description: "Leaves body skin feeling soft and comfortably moisturized.",
      },
      {
        icon: "leaf",
        title: "Silky Texture",
        description: "Glides on easily and absorbs without lingering stickiness.",
      },
      {
        icon: "sparkles",
        title: "Everyday Ritual",
        description: "Ideal right after a warm shower for lasting comfort.",
      },
    ],
    spotlightEyebrow: "INGREDIENT SPOTLIGHT",
    spotlightTitle: "Comfort for everyday bodycare.",
    spotlightSubtitle:
      "Made to turn post-shower moisturizing into an easy, comforting habit.",
    spotlightItems: [
      {
        name: "Silky Emulsion",
        summary: "Spreads effortlessly across arms, legs, and dry areas.",
        tone: "#F2E7EA",
      },
      {
        name: "Soft Finish",
        summary: "Leaves skin feeling cared for and smooth.",
        tone: "#EADCD7",
      },
    ],
    howToUseTitle: "3 steps to soft skin.",
    steps: [
      {
        step: "01",
        title: "After showering",
        description: "Pat skin gently dry with a towel.",
      },
      {
        step: "02",
        title: "Apply evenly",
        description: "Smooth lotion generously over your body.",
      },
      {
        step: "03",
        title: "Let absorb",
        description: "Allow a moment to sink in before dressing.",
      },
    ],
    specs: [
      { label: "Category", value: "Bodycare · Daily Lotion" },
      { label: "Net Quantity", value: "200 ml" },
      { label: "Storage", value: "Store in a cool, dry place." },
    ],
    faqs: [
      {
        question: "When is the best time to apply Silk Body Lotion?",
        answer: "Apply right after showering on towel-dried skin for best comfort.",
      },
      {
        question: "What is the bottle size?",
        answer: "200 ml.",
      },
    ],
  },
  {
    id: 5,
    slug: "daily-balance-capsules",
    kind: "healthcare",
    name: "Daily Balance Capsules",
    category: "Wellness",
    type: "Wellness · 30 capsules",
    size: "30 capsules",
    variants: ["30 capsules"],
    price: 899,
    rating: 4.5,
    reviews: 42,
    tag: "WELLNESS PICK",
    description:
      "A sample wellness listing. Review ingredients and suitability with a qualified professional before use.",
    image:
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&q=85",
    ],
    tone: "#e5dfd1",
    benefitHeadline: "Mindful daily wellness,",
    benefitItalic: "made simple.",
    benefits: [
      {
        icon: "shield",
        title: "Thoughtful Routine",
        description: "Packaged for convenient daily wellness tracking.",
      },
      {
        icon: "clock",
        title: "30-Capsule Pack",
        description: "Clear serving format for everyday consistency.",
      },
      {
        icon: "heart",
        title: "Guidance First",
        description: "Review label and consult a qualified professional before use.",
      },
    ],
    spotlightEyebrow: "KEY FEATURES",
    spotlightTitle: "Simple everyday wellness.",
    spotlightSubtitle:
      "Sample wellness listing — always review full label details before use.",
    spotlightItems: [
      {
        name: "30-Capsule Supply",
        summary: "Compact, easy-to-store bottle for daily routines.",
        tone: "#F2E7EA",
      },
      {
        name: "Verified Label Check",
        summary: "Consult a qualified professional regarding individual suitability.",
        tone: "#EADCD7",
      },
    ],
    howToUseTitle: "3 steps for safe use.",
    steps: [
      {
        step: "01",
        title: "Check the label",
        description: "Review the full ingredient list and directions on the pack.",
      },
      {
        step: "02",
        title: "Seek guidance",
        description: "Confirm suitability with a qualified healthcare professional.",
      },
      {
        step: "03",
        title: "Store safely",
        description: "Keep sealed in a cool, dry place out of reach of children.",
      },
    ],
    specs: [
      { label: "Category", value: "Wellness · Capsules" },
      { label: "Net Quantity", value: "30 capsules" },
      { label: "Storage", value: "Keep tightly closed in a cool, dry place." },
    ],
    faqs: [
      {
        question: "How many capsules are included?",
        answer: "30 capsules per pack.",
      },
      {
        question: "Should I consult a professional before use?",
        answer:
          "Yes, always review ingredients and suitability with a qualified professional before use.",
      },
    ],
  },
  {
    id: 7,
    slug: "calm-and-restore-balm",
    kind: "skincare",
    name: "Calm & Restore Balm",
    category: "Bodycare",
    type: "Multi-purpose balm · 30 g",
    size: "30 g",
    variants: ["30 g"],
    price: 449,
    rating: 4.6,
    reviews: 38,
    description: "A rich balm for a simple, comforting self-care ritual.",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=900&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=900&q=85",
    ],
    tone: "#e4d8cb",
    benefitHeadline: "Rich, soothing care",
    benefitItalic: "wherever needed.",
    benefits: [
      {
        icon: "heart",
        title: "Multi-Purpose Balm",
        description: "Comforts dry patches, cuticles, elbows, and hands.",
      },
      {
        icon: "leaf",
        title: "Rich Cushion Feel",
        description: "Melts gently on contact for targeted nourishment.",
      },
      {
        icon: "sparkles",
        title: "Travel-Friendly",
        description: "Compact 30 g tin/jar made for bedside or handbag.",
      },
    ],
    spotlightEyebrow: "INGREDIENT SPOTLIGHT",
    spotlightTitle: "Targeted daily comfort.",
    spotlightSubtitle: "A rich, concentrated balm for simple moments of care.",
    spotlightItems: [
      {
        name: "Comforting Balm Base",
        summary: "Softens on skin contact to soothe dry areas.",
        tone: "#F2E7EA",
      },
      {
        name: "Compact 30 g Format",
        summary: "Easy to keep close at your desk, bedside, or on the go.",
        tone: "#EADCD7",
      },
    ],
    howToUseTitle: "3 simple steps.",
    steps: [
      {
        step: "01",
        title: "Warm a dab",
        description: "Take a small amount onto clean fingertips.",
      },
      {
        step: "02",
        title: "Press onto dry spots",
        description: "Apply gently to dry patches, hands, or cuticles.",
      },
      {
        step: "03",
        title: "Reapply anytime",
        description: "Use whenever skin feels dry or in need of extra comfort.",
      },
    ],
    specs: [
      { label: "Category", value: "Bodycare · Multi-purpose Balm" },
      { label: "Net Quantity", value: "30 g" },
      { label: "Storage", value: "Store in a cool, dry place." },
    ],
    faqs: [
      {
        question: "Where can I use Calm & Restore Balm?",
        answer: "It is ideal for dry patches, hands, elbows, and cuticles.",
      },
      {
        question: "What is the pack size?",
        answer: "30 g.",
      },
    ],
  },
];

export function findProductByParam(param: string): Product | undefined {
  const numericId = Number(param);
  if (Number.isFinite(numericId)) {
    const byId = products.find((p) => p.id === numericId);
    if (byId) return byId;
  }
  return products.find((p) => p.slug === param);
}
