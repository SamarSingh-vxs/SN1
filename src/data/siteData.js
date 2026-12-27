const unsplash = (photoId, { w = 1200, h, fit = "crop", q = 80 } = {}) => {
  const params = new URLSearchParams({
    auto: "format",
    fit,
    w: String(w),
    q: String(q),
  });
  if (h) params.set("h", String(h));
  return `https://images.unsplash.com/${photoId}?${params.toString()}`;
};

export const BRAND = {
  name: "SN1",
  legalName: "SN1",
  year: 2026,
  email: "support@SN1.co",
  topbarNote:
    "Not seeing RESULT on social media? Book a Free 1:1 call here with us.",
  ctaPrimary: "GET IN TOUCH",
  ctaGrowth: "BOOK A FREE GROWTH CALL",
  ctaStart: "START TODAY",
};

export const NAV_LINKS = [
  { label: "HOME", to: "/" },
  { label: "SERVICES", to: "/services" },
  { label: "PORTFOLIO", to: "/portfolio" },
  { label: "ABOUT", to: "/about" },
  { label: "CONTACT", to: "/contact" },
];

export const FOOTER_LINKS = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "About us", to: "/about" },
  { label: "Contact us", to: "/contact" },
  { label: "Work with us", to: "/contact" },
];

/**
 * Stack of every image slot in SN1.
 * Edit any URL or photo ID directly here to update the whole site.
 */
export const SITE_IMAGES = {
  heroBg: unsplash("photo-1611162617474-5b21e879e113", { w: 1600, h: 900 }),
  growthCard: unsplash("photo-1551288049-bebda4e38f71", { w: 1000, h: 750 }),
  founderWhite: unsplash("photo-1573496359142-b8d87734a5a2", {
    w: 900,
    h: 1125,
  }),
  manifestoPortrait: unsplash("photo-1534528741775-53994a69daeb", {
    w: 900,
    h: 1200,
  }),
  strategyCard: unsplash("photo-1557804506-669a67965ba0", { w: 800, h: 1000 }),
  reelsBannerBg: unsplash("photo-1516321318423-f06f85e504b3", {
    w: 1600,
    h: 520,
  }),
  studioGallery: [
    {
      id: "g1",
      alt: "Creator desk and laptop shoot",
      src: unsplash("photo-1522202176988-66273c2fd55f", { w: 800, h: 800 }),
    },
    {
      id: "g2",
      alt: "Studio lighting production setup",
      src: unsplash("photo-1598488035139-bdbb2231ce04", { w: 800, h: 800 }),
    },
    {
      id: "g3",
      alt: "Editorial portrait in studio",
      src: unsplash("photo-1580489944761-15a19d654956", { w: 800, h: 800 }),
    },
  ],
};

// Backwards-compatible alias so existing imports keep working
export const IMAGES = SITE_IMAGES;

export const REEL_STATS = [
  {
    id: "r1",
    metric: "63.1 M",
    tag: "Viral Launch",
    src: unsplash("photo-1494976388531-d1058494cdd8", { w: 540, h: 900 }),
  },
  {
    id: "r2",
    metric: "99.3K",
    tag: "Brand Event",
    src: unsplash("photo-1511795409834-ef04bbd61622", { w: 540, h: 900 }),
  },
  {
    id: "r3",
    metric: "4.3M",
    tag: "Bridal Feature",
    src: unsplash("photo-1519741497674-611481863552", { w: 540, h: 900 }),
  },
  {
    id: "r4",
    metric: "14.6 M",
    tag: "Creator Skit",
    src: unsplash("photo-1521737604893-d14cc237f11d", { w: 540, h: 900 }),
  },
  {
    id: "r5",
    metric: "1.5 M",
    tag: "Beauty Reel",
    src: unsplash("photo-1522335789203-aabd1fc54bc9", { w: 540, h: 900 }),
  },
  {
    id: "r6",
    metric: "30.1 M",
    tag: "Lifestyle Clip",
    src: unsplash("photo-1507525428034-b723cf961d3e", { w: 540, h: 900 }),
  },
];

export const HOME_CONTENT = {
  hero: {
    eyebrow: "TikTok Marketing Partner  •  2024 Top Marketers",
    title: "The results-driven social first agency you've been looking for",
    subtitle:
      "SN1 make sure people love your brand, buy from your brand and share your brand.",
  },
  growthBand: {
    quote:
      "“Our strategies have helped clients achieve 800% growth in reach and increase revenue by 50% within 4 months.”",
    captionTitle: "Results Delivered by SN1",
    captionText:
      "Helping brands grow through data-driven strategies and consistent execution.",
    overlayTitle: "More growth updates!",
    overlayStats: ["407K", "276K", "62.2K"],
  },
  founderQuote: {
    quote:
      "“When done properly, social media has the power to transform businesses overnight. It transformed mine.”",
    author: "— suraj saxena, Founder & CEO, SN1",
    sectionTitle: "Glimpse of success",
  },
  manifesto: {
    title: "THE ART OF SOCIAL MEDIA GROWTH",
    paragraphs: [
      "SN1 is a premier social media marketing agency, founded in 2022 by suraj saxena, a passionate strategist dedicated to helping brands navigate and excel in the digital world.",
      "From the very beginning, we recognized that social media success is about more than just posting content—it's about creating strategies that drive measurable results and deliver a meaningful return on investment.",
      "This philosophy sets us apart and has become the foundation of everything we do.",
      "With a 90-day strategy and proven techniques, we're confident that our packages are unparalleled in the industry.",
      "Using these methods, we help hundreds of clients from around the world to reach multi-millions.",
    ],
  },
  consistency: {
    title: "CONSISTENCY MEETS STRATEGY.",
    subtitle:
      "Why consistency and strategy should be the main priorities for brands:",
    checklist: [
      "You can go viral with the right strategy",
      "Consistency builds trust and loyalty with your audience",
      "A long-term strategy creates the foundation for sustainable growth",
      "You get more opportunities and exposure",
      "Consistency turns your audience into a community",
      "You can maximise your income",
      "You reach a global audience organically",
      "Not just anyone can achieve virality",
      "Massive increase of followers and engagement",
    ],
    cardBrand: "SN1",
    cardHeadline: "Building Brands That Lead",
    cardAuthor: "suraj saxena",
  },
  readyBand: {
    headline:
      "Ready to build your brand with strategy and impact? Let's make it happen.",
  },
  footerBanner: "DON'T BE SHEEPISH, LET'S TALK",
};

/**
 * Optional runtime helper for updating image slots from a CMS/config object.
 */
export function updateSiteImages(patch = {}) {
  Object.assign(SITE_IMAGES, patch);
  return SITE_IMAGES;
}

export const IMPACT_STATS = [
  {
    id: "s1",
    start: 0,
    value: 400,
    suffix: " M+",
    label: "Organic Social Media Reach",
  },
  {
    id: "s2",
    start: 0,
    value: 30,
    suffix: " DAYS",
    label: "Turn views into Paying customers",
  },
  {
    id: "s3",
    start: 0,
    value: 100,
    suffix: " +",
    label: "Client Success Stories",
  },
  {
    id: "s4",
    start: 0,
    value: 90,
    suffix: " DAYS",
    label: "Strategy to bring best growth",
  },
];

export const INSIGHT_PHONES = [
  {
    id: "p1",
    type: "views",
    time: "4:30",
    header: "Views",
    rangeLabel: "Last 30 days",
    dateRange: "1 Jan - 30 Jan",
    mainValue: 16656688,
    mainLabel: "Views",
    followersPct: 11.1,
    nonFollowersPct: 88.9,
    rowLabel: "Accounts reached",
    rowValue: 8722525,
    rowDelta: "+28.9%",
    bars: [
      { label: "Posts", pct: 67.3, followPct: 6 },
      { label: "Reels", pct: 31.2, followPct: 4 },
      { label: "Stories", pct: 1.5, followPct: 1.5 },
    ],
    footerLeft: "By top content",
    footerRight: "See all",
  },
  {
    id: "p2",
    type: "views",
    time: "4:31",
    header: "Interactions",
    rangeLabel: "Custom",
    dateRange: "31 Dec - 29 Jan",
    mainValue: 821499,
    mainLabel: "Interactions",
    followersPct: 18.2,
    nonFollowersPct: 81.8,
    rowLabel: "Accounts engaged",
    rowValue: 401837,
    rowDelta: "",
    bars: [
      { label: "Posts", pct: 69.8, followPct: 12 },
      { label: "Reels", pct: 29.7, followPct: 6 },
      { label: "Stories", pct: 0.5, followPct: 0.5 },
    ],
    footerLeft: "By interaction",
    footerRight: "",
  },
  {
    id: "p3",
    type: "audience",
    time: "4:36",
    header: "Views",
    rangeLabel: "Last 30 days",
    dateRange: "1 Jan - 30 Jan",
    ageRanges: [
      { label: "25-34", pct: 54 },
      { label: "35-44", pct: 19.7 },
      { label: "18-24", pct: 19.2 },
      { label: "45-54", pct: 4.4 },
    ],
    activityTotal: 54285,
    activityDelta: "+43.9%",
    profileVisits: 53721,
    profileVisitsDelta: "+43.7%",
    linkTaps: 564,
    linkTapsDelta: "+65.3%",
  },
  {
    id: "p4",
    type: "views",
    time: "4:31",
    header: "Views",
    rangeLabel: "Custom",
    dateRange: "17 Dec - 16 Jan",
    mainValue: 14091216,
    mainLabel: "Views",
    followersPct: 12.9,
    nonFollowersPct: 87.1,
    rowLabel: "Accounts reached",
    rowValue: 6941560,
    rowDelta: "+11.7%",
    bars: [
      { label: "Posts", pct: 58.6, followPct: 7 },
      { label: "Reels", pct: 40.2, followPct: 5 },
      { label: "Stories", pct: 1.2, followPct: 1.2 },
    ],
    footerLeft: "By top content",
    footerRight: "See all",
  },
];
