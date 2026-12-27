/** @format */

const makeEditorialMock = ({ index, tag, title, bgA, bgB, accent, stat }) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="900" viewBox="0 0 720 900">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bgA}"/>
        <stop offset="100%" stop-color="${bgB}"/>
      </linearGradient>
    </defs>
    <rect width="720" height="900" rx="44" fill="url(#g)"/>
    <circle cx="570" cy="180" r="170" fill="${accent}" fill-opacity="0.22"/>
    <rect x="64" y="92" width="380" height="470" rx="34" fill="#ffffff" fill-opacity="0.14" stroke="#ffffff" stroke-opacity="0.32"/>
    <rect x="250" y="210" width="406" height="430" rx="34" fill="#14110f" fill-opacity="0.36" stroke="${accent}" stroke-opacity="0.45"/>
    <rect x="96" y="132" width="160" height="36" rx="18" fill="#ffffff" fill-opacity="0.88"/>
    <text x="122" y="156" fill="#1c1917" font-family="system-ui,sans-serif" font-size="16" font-weight="800">${stat}</text>
    <rect x="64" y="692" width="592" height="144" rx="28" fill="#120f0d" fill-opacity="0.68" stroke="#ffffff" stroke-opacity="0.2"/>
    <text x="98" y="744" fill="${accent}" font-family="system-ui,sans-serif" font-size="18" font-weight="700" letter-spacing="3">${index} · ${tag.toUpperCase()}</text>
    <text x="98" y="798" fill="#ffffff" font-family="Georgia,serif" font-size="40" font-weight="700">${title}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

export const SERVICES_META = {
  eyebrow: "SN1 · Curated by Suraj Saxena",
  heading: "Services built to compound.",
  subheading:
    "Four focused systems—editorial feeds, paid demand, fast web craft, and studio shoots.",
  ctaLabel: "Book a call",
  ctaHref: "/contact",
  closing: {
    title: "Ready when you are.",
    body: "Start with one sprint or a full 90-day rollout.",
    button: "Work with us",
    bookingUrl: "https://calendly.com/socialnix/45min",
  },
};

export const SERVICES_LIST = [
  {
    id: "social-media-management",
    index: "01",
    title: "Social Media Management",
    summary:
      "Daily consistency without burnout—calendars, edits, and community handled end to end.",
    deliverables: [
      "24–32 posts/mo (Reels + carousels)",
      "Bi-weekly content calendar",
      "Audit, highlights & captions",
      "Monthly ROI report",
    ],
    palette: {
      panelBg: "#efe6da",
      cardBg: "#fbf7f1",
      ink: "#231c18",
      accent: "#b85d43",
    },
    image: {
      alt: "Editorial social feed mockup",
      src: makeEditorialMock({
        index: "01",
        tag: "Organic Engine",
        title: "Feeds That Stick",
        stat: "3.4x Saves",
        bgA: "#7c4a3a",
        bgB: "#33201a",
        accent: "#f4c7b4",
      }),
    },
  },
  {
    id: "performance-marketing",
    index: "02",
    title: "Performance Marketing",
    summary:
      "Creative testing and tight funnel targeting so ad spend turns into pipeline.",
    deliverables: [
      "Meta & Google conversion ads",
      "Hook & creative A/B testing",
      "Local search capture",
      "Weekly ROAS tuning",
    ],
    palette: {
      panelBg: "#dce3db",
      cardBg: "#f4f8f3",
      ink: "#18211b",
      accent: "#3f6251",
    },
    image: {
      alt: "Paid acquisition mockup",
      src: makeEditorialMock({
        index: "02",
        tag: "Paid Demand",
        title: "Signal Over Noise",
        stat: "2.8x ROAS",
        bgA: "#2f4d3f",
        bgB: "#15231d",
        accent: "#c5e0c9",
      }),
    },
  },
  {
    id: "website-designing",
    index: "03",
    title: "Website Designing",
    summary:
      "Responsive storefronts and landing pages built for speed, clarity, and checkout.",
    deliverables: [
      "Mobile-first UI & motion",
      "SEO-ready architecture",
      "Storefront & lead flows",
      "Analytics instrumentation",
    ],
    palette: {
      panelBg: "#e6deeb",
      cardBg: "#f9f6fc",
      ink: "#221929",
      accent: "#6e4b7a",
    },
    image: {
      alt: "Responsive web design mockup",
      src: makeEditorialMock({
        index: "03",
        tag: "Web Craft",
        title: "Built to Convert",
        stat: "99 Speed",
        bgA: "#4d3557",
        bgB: "#1f1424",
        accent: "#e5c8f0",
      }),
    },
  },
  {
    id: "content-creation",
    index: "04",
    title: "Content Creation",
    summary:
      "Direction, lighting, and short-form edits that make your brand unmistakable.",
    deliverables: [
      "On-location & studio shoots",
      "Hook scripting & shot lists",
      "Color & sound finishing",
      "Platform-native cutdowns",
    ],
    palette: {
      panelBg: "#eadbc8",
      cardBg: "#fcf8f2",
      ink: "#261c14",
      accent: "#9a6332",
    },
    image: {
      alt: "Studio content production mockup",
      src: makeEditorialMock({
        index: "04",
        tag: "Studio Cuts",
        title: "Frames With Weight",
        stat: "14M+ Views",
        bgA: "#6b4423",
        bgB: "#26180e",
        accent: "#f5d7b0",
      }),
    },
  },
];
