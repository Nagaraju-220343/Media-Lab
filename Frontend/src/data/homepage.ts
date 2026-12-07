/**
 * Homepage content schema & auditable data module.
 *
 * Per design.md Section 10 (Homepage content integrity):
 * - Preserve all original website text verbatim.
 * - Do not rewrite, paraphrase, silently correct, or invent copy.
 * - Audited directly from https://paris-media-lab.vercel.app/.
 */

export interface NavItem {
  label: string;
  href: string;
}

export interface HomepageMeta {
  brandName: string;
  tagline: string;
  sourceUrl: string;
}

export interface HeroContent {
  headlineLead: string;
  headlineHighlightPrefix: string;
  headlineHighlightAccent: string;
  supportingPrimary: string;
  supportingSecondary: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
}

export interface PhilosophyItem {
  number: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition: string;
}

export interface PhilosophyContent {
  essenceEyebrow: string;
  mainHeadingLead: string;
  mainHeadingAccent: string;
  expertiseEyebrow: string;
  supportingHeadingLead: string;
  supportingHeadingAccent: string;
  principles: readonly PhilosophyItem[];
  capabilities: readonly PhilosophyItem[];
}

export interface PlatformItem {
  id: "erp" | "lms" | "hosting";
  number: string;
  title: string;
  description: string;
}

export interface PlatformsContent {
  eyebrow: string;
  headingLead: string;
  headingAccent: string;
  intro: string;
  items: readonly PlatformItem[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  objectPosition?: string;
}

export interface ServicesContent {
  eyebrow: string;
  heading: string;
  supportingHeading: string;
  supportingCopy: string;
  ctaLabel: string;
  ctaHref: string;
  items: readonly ServiceItem[];
}

export interface ImpactMetric {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

export interface ImpactContent {
  headingLead: string;
  headingAccent: string;
  intro: string;
  closingStatement: string;
  metrics: readonly ImpactMetric[];
}

export interface AdvantageItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface AdvantagesContent {
  eyebrow: string;
  headingLead: string;
  headingAccent: string;
  intro: string;
  items: readonly AdvantageItem[];
}

export interface SectorItem {
  id: string;
  number: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition: string;
}

export interface SectorsContent {
  eyebrow: string;
  headingLead: string;
  headingAccent: string;
  subtitle: string;
  items: readonly SectorItem[];
}

export interface FooterContent {
  eyebrow: string;
  closingStatement: string;
  navigationHeading: string;
  navigationLinks: readonly NavItem[];
  contactHeading: string;
  location: string;
  phoneLabel: string;
  phoneHref: string;
  emailLabel: string;
  emailHref: string;
  copyrightOwner: string;
  backToTopLabel: string;
}

export const HOMEPAGE_META: HomepageMeta = {
  brandName: "Paris Media Lab",
  tagline: "Innovating Experiences with purpose",
  sourceUrl: "https://paris-media-lab.vercel.app/",
};

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Products", href: "#products" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const HEADER_CTA: NavItem = {
  label: "Sign Up",
  href: "#contact",
};

export const HERO_CONTENT: HeroContent = {
  headlineLead: "You bring the ambition.",
  headlineHighlightPrefix: "We bring the strategy to",
  headlineHighlightAccent: "scale it.",
  supportingPrimary:
    "Paris Media Lab blends bold technology with creative media to build experiences that spark change and forge genuine connections.",
  supportingSecondary:
    "We partner with visionary brands to turn ideas into lasting impact—transforming stories into strategies that lead and inspire in the digital era.",
  primaryCta: {
    label: "Explore Services",
    href: "#services",
  },
  secondaryCta: {
    label: "Get Started Today",
    href: "#contact",
  },
};

export const PHILOSOPHY_CONTENT: PhilosophyContent = {
  essenceEyebrow: "OUR ESSENCE",
  mainHeadingLead: "Where Intention Meets",
  mainHeadingAccent: "Innovation",
  expertiseEyebrow: "SOLUTION EXPERTISE",
  supportingHeadingLead: "Solution That Scale.",
  supportingHeadingAccent: "Strategies That Stick",
  principles: [
    {
      number: "01",
      title: "Timeless Approach",
      description:
        "We combine cutting-edge innovation with proven methodologies to deliver solutions that stand the test of time.",
      imageSrc: "/images/image copy 5.png",
      imageAlt:
        "Stacked architectural stone slabs topped by a luminous lime prism beside hand-drawn sketches and a 3D terrain workstation",
      objectPosition: "50% 50%",
    },
    {
      number: "02",
      title: "Excellence Standard",
      description:
        "Every project undergoes our rigorous quality assurance process to ensure flawless execution.",
      imageSrc: "/images/image copy 6.png",
      imageAlt:
        "Specialist reviewing a precision golden-ratio geometric composition on a studio monitor beside Strategy, Design, Build, and Scale notes",
      objectPosition: "55% 45%",
    },
    {
      number: "03",
      title: "Collaborative Spirit",
      description:
        "Your vision becomes our mission through transparent communication and partnership at every stage.",
      imageSrc: "/images/image copy 4.png",
      imageAlt:
        "Three Paris Media Lab teammates collaborating closely around a studio worktable under circular lighting",
      objectPosition: "50% 38%",
    },
  ],
  capabilities: [
    {
      number: "04",
      title: "Brand & Media Consulting",
      description:
        "Strategic insights that align your message with your market—across formats and platforms.",
      imageSrc: "/images/image copy 7.png",
      imageAlt:
        "Strategists mapping Brand, Media, Content, and Growth across a glass strategy wall",
      objectPosition: "50% 35%",
    },
    {
      number: "05",
      title: "Content Transformation",
      description:
        "From concept to campaign, we evolve your brand’s presence with media that performs and tech that delivers",
      imageSrc: "/images/image.png",
      imageAlt:
        "Creative media team reviewing visual layouts and campaign production frames on a large studio display",
      objectPosition: "50% 35%",
    },
    {
      number: "06",
      title: "Innovation Labs",
      description:
        "We prototype ideas, test formats, and build the tools that turn creativity into measurable impact.",
      imageSrc: "/images/image copy 2.png",
      imageAlt:
        "Studio prototyping desk with architectural sketches, Strategy, Design, Technology, and Brand volumes, and a generative waveform model on screen",
      objectPosition: "50% 50%",
    },
  ],
};

export const PLATFORMS_CONTENT: PlatformsContent = {
  eyebrow: "From strategy to execution, our platforms are built to perform.",
  headingLead: "Integrated Platforms for",
  headingAccent: "Operational Excellence",
  intro:
    "In today's digital landscape, the right tods transform how businesses operate. Our integrated suite of solutions empowers modern enterprises to work smarter, accelerate growth, and  maintain a competitive advanage.",
  items: [
    {
      id: "erp",
      number: "01",
      title: "ERP Solutions",
      description:
        "Unify your business operations with our comprehensive ERP platform. Streamline finance, HR, supply chain, and procurement in real-time insights.",
    },
    {
      id: "lms",
      number: "02",
      title: "LMS Platform",
      description:
        "Revolutionize organizational learning with our intuitive LMS. Create dynamic courses, tailor learning paths by role, and troggrs through advanced analytics.",
    },
    {
      id: "hosting",
      number: "03",
      title: "Hosting Services",
      description:
        "Secure, high-performance nosting that keeps your digital assets aralable. We manage the infrastructure with enterprise-grade security and scalable resources.",
    },
  ],
};

export const SERVICES_CONTENT: ServicesContent = {
  eyebrow: "[ OUR SERVICES INCLUDE ]",
  heading: "Services",
  supportingHeading: "Comprehensive solutions tailored to your business goals",
  supportingCopy:
    "We deliver end-to-end services that make your digital transformation seamless, strategic, and impactful.",
  ctaLabel: "Explore More Services",
  ctaHref: "#contact",
  items: [
    {
      id: "creative-design-media",
      number: "01",
      title: "Creative Design & Media Production",
      description:
        "Craft compelling visuals, videos, and animations that amplify your brand story and spark emotional connection across platforms.",
      imageSrc: "/images/image copy 3.png",
      imageAlt:
        "Creative studio desk featuring Strategy, Design, Technology, and Media volumes beside a 3D motion production workstation",
      objectPosition: "50% 50%",
    },
    {
      id: "web-development",
      number: "02",
      title: "Web Development",
      description:
        "Design and deploy responsive, high-performing websites and web apps that blend sleek aesthetics with seamless functionality.",
    },
    {
      id: "seo-digital-marketing",
      number: "03",
      title: "SEO & Digital Marketing Strategies",
      description:
        "Drive visibility, engagement, and growth through data-driven SEO, targeted campaigns, and content strategies that convert.",
      imageSrc: "/images/image copy.png",
      imageAlt:
        "Marketing and strategy team planning Brand, Content, Media, and Growth campaigns on a glass strategy board",
      objectPosition: "50% 38%",
    },
    {
      id: "mobile-app-development",
      number: "04",
      title: "Mobile App Development",
      description:
        "Build intuitive, scalable mobile apps for iOS, Android, and hybrid platforms—engineered for speed, UX excellence, and business impact.",
    },
    {
      id: "it-support-services",
      number: "05",
      title: "IT Support & Services",
      description:
        "Deliver reliable, secure IT solutions and ongoing support to keep your systems optimized, protected, and future-ready.",
    },
  ],
};

export const IMPACT_CONTENT: ImpactContent = {
  headingLead: "Impact",
  headingAccent: "Snapshot",
  intro: "A snapshot of the numbers that drive our momentum and impact.",
  closingStatement:
    "—These aren’t just numbers—they’re milestones. Each one reflects our commitment to excellence, trust, and long-term partnership with every client we serve.",
  metrics: [
    {
      id: "deployments",
      value: 60,
      suffix: "+",
      label: "Successful Deployments",
    },
    {
      id: "markets",
      value: 10,
      suffix: "+",
      label: "Global Markets",
    },
    {
      id: "secured",
      value: 100,
      suffix: "%",
      label: "Secured Deployments",
    },
    {
      id: "retention",
      value: 98,
      suffix: "%",
      label: "Client Retention Rate",
    },
  ],
};

export const ADVANTAGES_CONTENT: AdvantagesContent = {
  eyebrow: "OUR ADVANTAGES",
  headingLead: "Why Industry Leaders",
  headingAccent: "Choose Paris Media Lab",
  intro:
    "We don’t just deliver solutions—we build relationships that last and results that resonate.",
  items: [
    {
      id: "creative-led-engineering",
      number: "01",
      title: "Creative-Led Engineering",
      description:
        "We design with intention—merging technical precision with visual storytelling to ensure every solution reflects your brand and drives your goals.",
    },
    {
      id: "end-to-end-ownership",
      number: "02",
      title: "End-to-End Ownership",
      description:
        "From first spark to final launch, we guide the full journey—combining media production and software development for seamless execution and total accountability.",
    },
    {
      id: "agile-transparent",
      number: "03",
      title: "Agile & Transparent",
      description:
        "Our process is adaptive and open, balancing creative iteration with technical clarity. You’ll always know what’s happening—and why it matters.",
    },
    {
      id: "built-to-scale",
      number: "04",
      title: "Built to Scale",
      description: "Architectures designed to grow with your business needs.",
    },
  ],
};

export const SECTORS_CONTENT: SectorsContent = {
  eyebrow: "Industry Expertise",
  headingLead: "Sectors We",
  headingAccent: "Elevate",
  subtitle:
    "Creative media meets strategic technology—tailored for every industry.",
  items: [
    {
      id: "financial-services",
      number: "01",
      title: "Financial Services",
      description:
        "Strategic media and digital tools for banking, investment, and insurance.",
      imageSrc: "/images/sectors/financial-services.jpg",
      imageAlt: "Financial analytics dashboard display with hand gesture",
      objectPosition: "40% 42%",
    },
    {
      id: "healthcare",
      number: "02",
      title: "Healthcare",
      description:
        "Engaging content and smart tech for care, research, and education.",
      imageSrc: "/images/sectors/healthcare.jpg",
      imageAlt:
        "Healthcare professional in scrubs examining a medical anatomy interface",
      objectPosition: "50% 22%",
    },
    {
      id: "technology",
      number: "03",
      title: "Technology",
      description:
        "Story-driven innovation and scalable digital experiences.",
      imageSrc: "/images/sectors/technology.jpg",
      imageAlt: "Person wearing a VR headset in a geometric studio space",
      objectPosition: "50% 25%",
    },
    {
      id: "education",
      number: "04",
      title: "Education",
      description:
        "Media-rich platforms for modern learning and knowledge delivery.",
      imageSrc: "/images/sectors/education.jpg",
      imageAlt: "Student holding a tablet and cup in a modern library",
      objectPosition: "50% 28%",
    },
    {
      id: "manufacturing",
      number: "05",
      title: "Manufacturing",
      description:
        "Visual storytelling and automation support for industrial growth.",
      imageSrc: "/images/sectors/manufacturing.png",
      imageAlt:
        "Industrial control room with global automation telemetry displays",
      objectPosition: "50% 38%",
    },
    {
      id: "government",
      number: "06",
      title: "Government",
      description:
        "Citizen-focused media and secure systems for public transformation.",
      imageSrc: "/images/sectors/government.jpg",
      imageAlt:
        "Public sector professionals reviewing data on a laptop in a meeting",
      objectPosition: "50% 45%",
    },
  ],
};

/**
 * Verified footer data.
 * Note: Original site's Lorem Ipsum blurb, unlinked `Portfolio` / `Blog` items (`href="#"`),
 * and 3 unlinked social icons (`href="#"`) are intentionally omitted until client-confirmed.
 */
export const FOOTER_CONTENT: FooterContent = {
  eyebrow: "PARIS MEDIA LAB — LA DÉFENSE",
  closingStatement: "PARIS MEDIA LAB",
  navigationHeading: "Explore",
  navigationLinks: [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Platforms", href: "#products" },
    { label: "Services", href: "#services" },
    { label: "Sectors", href: "#sectors" },
  ],
  contactHeading: "Contact",
  location: "La Défense, France",
  phoneLabel: "+33 760 343415",
  phoneHref: "tel:+33760343415",
  emailLabel: "hello@parismedialab.com",
  emailHref: "mailto:hello@parismedialab.com",
  copyrightOwner: "Paris Media Lab",
  backToTopLabel: "Back to top",
};
