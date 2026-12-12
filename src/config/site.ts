/**
 * ============================================================================
 *  THE ONLY FILE YOU NEED TO EDIT TO CHANGE THE WHOLE WEBSITE.
 *  Business details, every piece of text, services, reviews, FAQs, photos and
 *  video are set here. Colours live in src/app/globals.css (the @theme block).
 *
 *  Photos and video: drop the files into /public and set their paths below.
 *  Leave a path as `undefined` and a labelled placeholder is shown instead.
 * ============================================================================
 */
import type { IconName } from "@/components/Icon";

/** Show the pricing section? Turn on only when the client gives real prices (see `pricing` below). */
const SHOW_PRICING = false;

/** Lowe's Creator link. TODO: replace with JoseeMae's real Lowe's Creator / favorites page when she sends it. */
const LOWES_URL = "https://www.facebook.com/Joseemaecleans/";

export const site = {
  /* ------------------------------ Business ------------------------------ */
  name: "JMP Cleaning and Organizing Ltd. Co.",
  shortName: "JMP Cleaning",
  logoSubtitle: "& Organizing",
  ownerName: "JoseeMae",
  phone: "(706) 870-2152",
  phoneHref: "+17068702152",
  email: "jmp1017@icloud.com" as string | undefined,
  /** Social links shown in the booking section, footer and Google data. Add or remove freely. */
  social: [
    { label: "Facebook", url: "https://www.facebook.com/Joseemaecleans/" },
    {
      label: "BBB Profile",
      url: "https://www.bbb.org/us/ga/jefferson/profile/house-cleaning/jmp-cleaning-and-organizing-ltd-co-0443-91846017",
    },
    {
      label: "Birdeye Reviews",
      url: "https://reviews.birdeye.com/jmp-cleaning-and-organizing-ltd-co-169859937309658",
    },
  ] as { label: string; url: string }[],
  /** Hours were not provided, so none are shown. Add a string here (and `openingHours`) when the client confirms. */
  hours: "Limited monthly slots. Call or text to check availability.",
  openingHours: undefined as
    | { days: string[]; opens: string; closes: string }
    | undefined,
  address: {
    city: "Jefferson",
    region: "GA",
    postalCode: "30549",
    country: "US",
  },
  serviceArea:
    "Jefferson, GA 30549, Commerce, GA 30529, Winder, GA and Jackson County, Georgia",
  areaServed: ["Jefferson", "Commerce", "Winder", "Jackson County"],
  /** Final website address. Set NEXT_PUBLIC_SITE_URL when the site is live. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com",
  announcement:
    "Now booking limited monthly maintenance slots in Jackson County, GA.",
  /** Page title and description for Google and link previews. */
  seo: {
    title: "Luxury House Cleaning & Closet Organizing in Jefferson, GA",
    description:
      "Licensed and insured luxury cleaning and closet organizing in Jefferson, Commerce, Winder and Jackson County, GA. Monthly maintenance, deep cleans, commercial and move-in/move-out cleaning with all-natural, eco-friendly products. Delivering quality, not discounted services.",
  },

  /* ----------------------- Menu (pricing link is automatic) ----------------------- */
  nav: [
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "FAQ", href: "#faq" },
    ...(LOWES_URL
      ? [{ label: "Shop My Lowe's Favorites", href: LOWES_URL }]
      : []),
  ],
  /** Text on the main buttons. */
  cta: {
    quote: "Apply for Monthly Availability",
    callPrefix: "Call or Text",
    menuQuote: "Request a Consultation",
    lowes: "Shop My Lowe's Favorites",
  },
  /** Lowe's Creator section and buttons. Set `url` to undefined to hide them. */
  lowes: {
    url: LOWES_URL as string | undefined,
    eyebrow: "Lowe's Creator",
    heading: "Shop my Lowe's favorites",
    text: "The cleaning products and closet makeover picks I actually use and recommend. Follow @Joseemaecleans for DIY closet makeovers and cleaning tips.",
    button: "Shop My Lowe's Favorites",
    handle: "@Joseemaecleans",
    followers: "46K+ followers on Facebook and Instagram",
  },

  /* -------------------------- Turn sections on or off -------------------------- */
  sections: {
    stats: true,
    why: true,
    services: true,
    about: true,
    addons: false,
    pricing: SHOW_PRICING,
    included: false,
    beforeAfter: false,
    reviews: true,
    howItWorks: true,
    faq: true,
    lowes: true,
  },

  /* -------------------------------- Hero -------------------------------- */
  hero: {
    badge: "Licensed and insured, 5+ years of experience",
    headline: "Delivering quality, not discounted services.",
    subheadline:
      "Luxury cleaning and closet organizing for homes and businesses in Jefferson, Commerce, Winder and Jackson County, GA. All-natural, eco-friendly products and limited monthly slots, so every visit gets full attention.",
    points: [
      "Licensed and insured",
      "All-natural, eco-friendly",
      "Limited monthly slots",
    ],
    /** Add the files below to /public and set the paths. With none set, a labelled placeholder shows. */
    video: {
      mp4: "/video/hero.mp4" as string | undefined,
      webm: undefined as string | undefined,
    },
    poster: "/images/hero-poster.jpg" as string | undefined,
    image: "/images/hero.jpg" as string | undefined,
    /** How dark the layer over the video is (0 to 100). Raise it if text is hard to read. */
    overlay: 40,
  },

  /* ---------------------- Numbers strip (under the hero) ---------------------- */
  /** Use `value` for a number that counts up, or `text` for words. Only put real facts here. */
  stats: [
    {
      value: 46,
      decimals: 0,
      suffix: "K+",
      label: "Followers on Facebook and Instagram",
    },
    { value: 5, decimals: 0, suffix: "+", label: "Years of experience" },
    { text: "Licensed", label: "and insured" },
    { text: "Eco-friendly", label: "all-natural luxury cleaning" },
  ] as {
    value?: number;
    decimals?: number;
    suffix?: string;
    text?: string;
    label: string;
  }[],

  /* ------------------------------ Why choose us ------------------------------ */
  why: {
    eyebrow: "Why JMP",
    heading: "Why Jackson County families choose JMP",
    items: [
      {
        icon: "user",
        title: "Solo, owner-run",
        text: "JoseeMae cleans your space herself, with the detail only the owner gives.",
      },
      {
        icon: "shield",
        title: "Licensed and insured",
        text: "Professional, accountable service you can trust.",
      },
      {
        icon: "leaf",
        title: "All-natural products",
        text: "Eco-friendly luxury cleaning that is gentle on your home and family.",
      },
      {
        icon: "clock",
        title: "Limited monthly slots",
        text: "A small client list means reliable, consistent monthly service.",
      },
    ] as { icon: IconName; title: string; text: string }[],
  },

  /* -------------------------------- Services -------------------------------- */
  /** `id` must match a key in `images.services`. `price` is optional (leave out to hide the price tag). */
  services: {
    eyebrow: "What I do",
    heading: "Cleaning and organizing services",
    intro:
      "Luxury cleaning and organizing, done with care. Apply for monthly availability or request a consultation.",
    cardLink: "Request a consultation",
    items: [
      {
        id: "residential",
        title: "Luxury Residential Cleaning",
        text: "Monthly maintenance and deep cleans that leave your home fresh, detailed and ready to enjoy.",
      },
      {
        id: "closet",
        title: "Home and Closet Organization",
        text: "Closet and home organization makeovers that turn cluttered spaces into calm, usable ones.",
      },
      {
        id: "commercial",
        title: "Commercial Cleaning",
        text: "Doctor and orthodontist offices, salons, mechanic shops and retail or specialty shops.",
      },
      {
        id: "movein",
        title: "Move-In / Move-Out Cleaning",
        text: "A thorough clean for the start or end of a lease or sale, so the space is truly move-in ready.",
      },
    ] as { id: string; title: string; text: string; price?: string }[],
  },

  /* ---------------------------------- About ---------------------------------- */
  about: {
    eyebrow: "Meet your cleaner",
    heading: "Hi, I'm JoseeMae.",
    paragraphs: [
      "I own JMP Cleaning and Organizing Ltd. Co. in Jefferson, Georgia. Being a solo cleaner was never the plan, but it may be the best decision I've made as a business owner.",
      "I work with a limited number of monthly clients so every home and business gets real attention. I also share DIY closet makeovers and cleaning product picks as a Lowe's Creator.",
    ],
    points: [
      "Licensed and insured",
      "5+ years of experience",
      "All-natural, eco-friendly products",
      "Lowe's Creator with 46K+ followers",
    ],
    button: "Request a Consultation",
    ratingChip: "5+ years",
    badge: { title: "Licensed and insured", text: "owner-operated" },
    photoAlt: "JoseeMae Pittman, owner of JMP Cleaning and Organizing Ltd. Co.",
    photoLabel: "Photo: portrait of JoseeMae",
  },

  /* ----------------------------- Add-ons (hidden: no data provided) ----------------------------- */
  addons: {
    eyebrow: "Add-ons",
    heading: "Add extras to any clean",
    intro: "Add any of these to your visit.",
    footnote: "Your consultation confirms the final price for your space.",
    items: [] as { name: string; price: string }[],
  },

  /* ----------------------- What a clean covers (hidden: client gave no checklist) ----------------------- */
  included: {
    eyebrow: "What we cover",
    heading: "What a typical clean includes",
    note: "Your consultation confirms exactly what is included for your space.",
    groups: [
      {
        title: "Kitchen",
        items: [
          "Stovetop and oven front",
          "Sink and faucets",
          "Counters and cabinet fronts",
          "Floors vacuumed and mopped",
        ],
      },
      {
        title: "Bathrooms",
        items: [
          "Toilet, shower and tub",
          "Tile and mirrors",
          "Sinks and faucets",
          "Floors mopped",
        ],
      },
      {
        title: "Living areas",
        items: [
          "Dusting all surfaces",
          "Baseboards and door frames",
          "Vacuuming and mopping",
          "Cushions tidied",
        ],
      },
      {
        title: "Bedrooms",
        items: [
          "Beds made",
          "Surfaces dusted",
          "Mirrors wiped",
          "Floors vacuumed",
        ],
      },
    ] as { title: string; items: string[] }[],
  },

  /* ------------------ Pricing (hidden: no prices were provided) ------------------ */
  /** To show it: set SHOW_PRICING to true at the top and replace these SAMPLE prices with real ones. */
  pricing: {
    eyebrow: "Pricing",
    heading: "Simple, fixed pricing",
    intro:
      "Pick how often you would like a clean. The more regular, the better the price.",
    footnote: "Final quote is confirmed after a free walk-through.",
    popularLabel: "Most popular",
    button: "Get this quote",
    frequencies: [
      {
        key: "oneTime",
        label: "One-time",
        mult: 1,
        note: "Single visit, no commitment",
      },
      {
        key: "fortnightly",
        label: "Every 2 weeks",
        mult: 0.9,
        note: "You save 10%",
      },
      { key: "weekly", label: "Every week", mult: 0.85, note: "You save 15%" },
    ] as { key: string; label: string; mult: number; note: string }[],
    defaultFrequency: "fortnightly",
    plans: [
      {
        name: "Apartment",
        text: "Studio to 1 bedroom",
        base: 150,
        popular: false,
        items: ["1 bathroom", "Kitchen and living area", "About 2 hours"],
      },
      {
        name: "Family home",
        text: "2 to 3 bedrooms",
        base: 210,
        popular: true,
        items: [
          "Up to 2 bathrooms",
          "Kitchen, living and bedrooms",
          "About 3 hours",
        ],
      },
      {
        name: "Large home",
        text: "4 or more bedrooms",
        base: 290,
        popular: false,
        items: [
          "3 or more bathrooms",
          "All rooms and hallways",
          "About 4 hours",
        ],
      },
    ] as {
      name: string;
      text: string;
      base: number;
      popular: boolean;
      items: string[];
    }[],
  },

  /* --------------------------------- Before/after (hidden until real photos exist) --------------------------------- */
  beforeAfter: {
    eyebrow: "Results",
    heading: "See the difference",
    text: "Drag the handle to wipe the mess away.",
  },

  /* ---------------------------------- Reviews ---------------------------------- */
  /** Real Google reviews supplied by the client. `place` is optional. */
  reviews: {
    eyebrow: "Reviews",
    heading: "What my clients say",
    items: [
      {
        text: "JMP does a phenomenal job! I look forward to my monthly message saying it's cleaning week! They pay attention to detail and I can always expect to walk in to a fresh clean house after work! JoseeMae is amazing...",
        name: "Amber Thomas",
        place: "Google review",
      },
      {
        text: "Amazing cleaning service! 10/10 recommend. I know these girls personally and in the work field. They are extremely detailed and truly care about their clients!",
        name: "Jessica Rose",
        place: "Google review",
      },
    ] as { text: string; name: string; place?: string; initial?: string }[],
  },

  /* --------------------------- How it works + FAQ --------------------------- */
  howItWorks: {
    eyebrow: "Simple as 1, 2, 3",
    heading: "How it works",
    steps: [
      {
        title: "Apply or request a consultation",
        text: "Call, text or send the form and tell JoseeMae about your space.",
      },
      {
        title: "Confirm your monthly slot",
        text: "Slots are limited, so you are matched with the right schedule for your home or business.",
      },
      {
        title: "Enjoy a fresh, detailed clean",
        text: "JoseeMae arrives and cleans with care, using all-natural, eco-friendly products.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    heading: "Common questions",
    items: [
      {
        q: "Are you licensed and insured?",
        a: "Yes. JMP Cleaning and Organizing Ltd. Co. is licensed and insured.",
      },
      {
        q: "Why don't you offer the cheapest quote?",
        a: "The focus is quality, not discounts. JMP delivers detailed, luxury-level cleaning with limited monthly slots, and is not the right fit for bargain-only quotes.",
      },
      {
        q: "Do you offer monthly maintenance?",
        a: "Yes. Monthly maintenance is the core of the service. Slots are limited, so apply for availability or request a consultation.",
      },
      {
        q: "Do you clean businesses?",
        a: "Yes. Commercial clients include doctor and orthodontist offices, salons, mechanic shops and retail or specialty shops.",
      },
      {
        q: "Do you do closet and home organizing?",
        a: "Yes. Home and closet organization makeovers are one of the main services.",
      },
      {
        q: "Which areas do you serve?",
        a: "Jefferson, GA 30549, Commerce, GA 30529, Winder, GA and Jackson County, Georgia.",
      },
      {
        q: "Where can I find your Lowe's favorites?",
        a: "Use the Shop My Lowe's Favorites button at the top of the page to see the products JoseeMae recommends as a Lowe's Creator.",
      },
    ] as { q: string; a: string }[],
  },

  /* ------------------------------ Booking section + form ------------------------------ */
  book: {
    eyebrow: "Apply for availability",
    heading: "Ready for a fresh, organized space?",
    text: "Send a few details, or call or text JoseeMae, to apply for monthly availability or request a consultation.",
  },
  form: {
    heroTitle: "Request a consultation",
    heroSub: "Limited monthly slots available.",
    serviceLabel: "Service",
    /** The dropdown lists the services above, plus anything here. */
    extraServiceOptions: ["Monthly maintenance"],
    propertyLabel: "Type of property",
    propertyOptions: [
      "Home",
      "Office or commercial",
      "Salon or retail shop",
      "Other",
    ],
    notesLabel: "Anything JoseeMae should know? (optional)",
    notesPlaceholder: "Your area, space size, preferred timing",
    submit: "Send my request",
    successTitle: "Thank you!",
    successText: "JoseeMae has your request and will be in touch soon.",
    sendAnother: "Send another request",
    networkError: "Network problem. Please try again or call JoseeMae.",
  },

  /* ---------------------------------- Footer ---------------------------------- */
  footer: {
    blurb:
      "Luxury residential and commercial cleaning and closet organizing in Jefferson, Commerce, Winder and Jackson County, GA. Licensed and insured.",
    credit: "",
  },

  /* ------------------------------ Photos and video ------------------------------ */
  images: {
    about: "/images/about.jpg" as string | undefined,
    before: "/images/before.jpg" as string | undefined,
    after: "/images/after.jpg" as string | undefined,
    /** keyed by service id */
    services: {
      residential: "/images/residential.jpg",
      closet: "/images/closet.jpg",
      commercial: "/images/commercial.jpg",
      movein: "/images/movein.jpg",
    } as Record<string, string | undefined>,
  },
};

export type Site = typeof site;
