/** @format */

const makeServiceMock = ({
  tag,
  title,
  bgStart,
  bgEnd,
  accent,
  motif = "editorial",
}) => {
  const shapes =
    motif === "grid" ?
      `<rect x="76" y="130" width="210" height="270" rx="28" fill="${accent}" fill-opacity="0.22"/>
         <rect x="314" y="180" width="210" height="220" rx="28" fill="#ffffff" fill-opacity="0.16"/>
         <rect x="76" y="428" width="448" height="190" rx="28" fill="#0f0c0a" fill-opacity="0.22"/>`
    : motif === "bars" ?
      `<rect x="90" y="210" width="420" height="46" rx="23" fill="#ffffff" fill-opacity="0.24"/>
         <rect x="90" y="295" width="320" height="46" rx="23" fill="${accent}" fill-opacity="0.45"/>
         <rect x="90" y="380" width="375" height="46" rx="23" fill="#ffffff" fill-opacity="0.18"/>
         <circle cx="445" cy="540" r="95" fill="${accent}" fill-opacity="0.25"/>`
    : `<circle cx="450" cy="250" r="145" fill="${accent}" fill-opacity="0.26"/>
         <rect x="92" y="160" width="260" height="360" rx="130" fill="#ffffff" fill-opacity="0.14"/>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="780" viewBox="0 0 600 780">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bgStart}"/>
        <stop offset="100%" stop-color="${bgEnd}"/>
      </linearGradient>
    </defs>
    <rect width="600" height="780" fill="url(#bg)"/>
    ${shapes}
    <rect x="44" y="46" width="512" height="688" rx="34" fill="none" stroke="#ffffff" stroke-opacity="0.28"/>
    <rect x="72" y="608" width="456" height="102" rx="22" fill="#14110f" fill-opacity="0.58"/>
    <text x="98" y="652" fill="#f7f1e8" font-family="Georgia,serif" font-size="18" letter-spacing="3">${tag.toUpperCase()}</text>
    <text x="98" y="688" fill="#ffffff" font-family="system-ui,sans-serif" font-size="27" font-weight="700">${title}</text>
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

export const SERVICES_META = {
  eyebrow: "SN1 Editorial Suite  •  Curated by Suraj Saxena",
  heading: "Our Services",
  subheading:
    "Pinterest-paced brand systems, tactile 3D storytelling, and conversion-first execution—built to stay effortlessly mutable from one store.",
  ctaLabel: "WORK WITH US",
  ctaHref: "/contact",
  closing: {
    title: "Grow your Business",
    body: "Your brand deserves to stand out, and we're here to make it happen. From crafting viral content to building strategies that drive real results, we'll handle it all so you can focus on what you do best.",
    prompt: "Ready to make an impact?",
    button: "WORK WITH US",
    bookingUrl: "https://calendly.com/socialnix/45min",
  },
};

export const SERVICES_LIST = [
  {
    id: "social-media-management",
    index: "01",
    title: "Social Media Management",
    lead: "We handle everything your brand needs to stand out on social media, from strategy to execution, ensuring your platforms are dynamic, engaging, and always on trend.",
    outro:
      "Directed with weekly moodboards and editorial cadence by Suraj Saxena.",
    palette: {
      panelBg: "#efe6da",
      cardBg: "#f9f4ed",
      ink: "#231c18",
      accent: "#b85d43",
      pillBg: "rgba(184, 93, 67, 0.14)",
    },
    image: {
      alt: "Mock phone and editorial print layout for Social Media Management",
      src: makeServiceMock({
        tag: "01 • Social Curation",
        title: "Editorial Feeds",
        bgStart: "#7c4a3a",
        bgEnd: "#3c2620",
        accent: "#f3c6b3",
        motif: "grid",
      }),
    },
    included: [
      "Customized strategy tailored to your goals.",
      "Bi-weekly content calendar for cohesive planning.",
      "24–32 posts per month (static & video content).",
      "Professional video and image editing.",
      "Instagram account audit and story highlight management.",
      "Authentic captions and hashtag strategies.",
      "Community management to boost engagement.",
      "Monthly calls & analytics tracking and reports.",
      "Content shoot at your place (optional)",
    ],
  },
  {
    id: "performance-marketing",
    index: "02",
    title: "Performance Marketing",
    lead: "With strategic ad campaigns and a data-driven approach, we ensure every dollar spent delivers maximum impact and measurable results.",
    outro: "We don't just run ads — we create campaigns that deliver.",
    palette: {
      panelBg: "#dce3db",
      cardBg: "#f2f6f1",
      ink: "#18211b",
      accent: "#3f6251",
      pillBg: "rgba(63, 98, 81, 0.14)",
    },
    image: {
      alt: "Mock strategy board and campaign analytics visual",
      src: makeServiceMock({
        tag: "02 • Paid Growth",
        title: "Signal & ROAS",
        bgStart: "#2f4d3f",
        bgEnd: "#172620",
        accent: "#c6dec9",
        motif: "bars",
      }),
    },
    included: [
      "Strategic Meta Ads (Facebook & Instagram) for sales.",
      "Google Ads to drive conversions and reach new audiences.",
      "Local traffic campaigns via Google My Business Ads.",
      "A/B testing to refine ad creatives and audience targeting.",
      "Comprehensive keyword research and optimization.",
      "Detailed performance tracking and actionable reporting.",
      "Continuous campaign optimization for maximum ROI.",
    ],
  },
  {
    id: "website-designing",
    index: "03",
    title: "Website designing",
    lead: "Your website is the foundation of your business's online presence. We design stunning, user-friendly websites that reflect your story, build trust, and leave a lasting impression on your audience.",
    outro:
      "Let's create a website that drives results and connects with your audience.",
    palette: {
      panelBg: "#e6deeb",
      cardBg: "#f7f3fa",
      ink: "#221929",
      accent: "#6e4b7a",
      pillBg: "rgba(110, 75, 122, 0.14)",
    },
    image: {
      alt: "Mock laptop and mobile interface preview for Website designing",
      src: makeServiceMock({
        tag: "03 • Interactive Web",
        title: "Motion & Craft",
        bgStart: "#4d3557",
        bgEnd: "#221728",
        accent: "#e5c8f0",
        motif: "editorial",
      }),
    },
    included: [
      "Fully responsive, mobile-optimized designs.",
      "SEO-friendly structures to enhance visibility.",
      "E-commerce functionality for seamless online sales.",
      "Fast, secure, and user-focused experiences.",
      "Custom layouts tailored to your unique vision.",
      "Integrated analytics for tracking performance.",
    ],
  },
  {
    id: "content-creation",
    index: "04",
    title: "Content Creation",
    lead: "We bring your vision to life with high-quality content that truly represents your brand.",
    outro: "Let's create content that captivates and converts.",
    palette: {
      panelBg: "#eadbc8",
      cardBg: "#fbf5ec",
      ink: "#261c14",
      accent: "#9a6332",
      pillBg: "rgba(154, 99, 50, 0.15)",
    },
    image: {
      alt: "Mock studio lighting and talent frame for Content Creation",
      src: makeServiceMock({
        tag: "04 • Studio Production",
        title: "Frames That Stick",
        bgStart: "#6b4423",
        bgEnd: "#2a1b10",
        accent: "#f5d7b0",
        motif: "editorial",
      }),
    },
    included: [
      "On-site content shoots at your location.",
      "Professional photography and videography.",
      "Concept development and creative direction.",
      "Short-form videos and reels optimized for social platforms.",
      "Editing and post-production to ensure perfection.",
      "Custom visuals tailored to your brand's identity.",
    ],
  },
];
