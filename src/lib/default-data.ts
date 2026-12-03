import type {
  DomainMapping,
  GlobalSettings,
  HomepageSection,
  PageData,
  Project,
  ProjectRelationshipType,
} from "@/types/cms";

export const RELATIONSHIP_META: Record<
  ProjectRelationshipType,
  { label: string; badge: string; description: string }
> = {
  onr_developed: {
    label: "ONR Developed",
    badge: "Developed by One Nine Rezo",
    description:
      "A residential or land development envisioned, planned, and developed directly by One Nine Rezo Private Limited.",
  },
  onr_promoted: {
    label: "ONR Promoted / Development Partner",
    badge: "ONR Development Partnership",
    description:
      "A project where One Nine Rezo Private Limited holds an officially documented development, promotion, or joint-development role.",
  },
  third_party_marketed: {
    label: "Third-Party Project Marketed by ONR",
    badge: "Marketed by One Nine Rezo",
    description:
      "An independent third-party development marketed or sold by One Nine Rezo. One Nine Rezo is not the developer or owner of this project.",
  },
};

export const DEFAULT_GLOBAL_SETTINGS: GlobalSettings = {
  site_key: "default",
  company_name: "One Nine Rezo Private Limited",
  brand_motto: "Building Confidence. Delivering Homes.",
  founder_name: "Kurapati Kranti Kumar Raju",
  logo_light_url: "/images/logo-onr-light.svg",
  logo_dark_url: "/images/logo-onr-dark.svg",
  secondary_logo_url: "",
  favicon_url: "/favicon.ico",
  brand_colors: {
    primary_blue: "#78B5E8",
    deep_blue: "#24547A",
    light_blue: "#EAF5FC",
    pure_white: "#FFFFFF",
    soft_bg: "#F7FAFC",
    nature_green: "#78966B",
    light_green: "#EEF4EA",
    dark_text: "#263746",
    secondary_text: "#6B7782",
  },
  typography: {
    heading_font: "Plus Jakarta Sans",
    body_font: "Inter",
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Our Vision", href: "/vision" },
    { label: "Developments", href: "/projects" },
    { label: "Weekend Homes", href: "/weekend-homes" },
    { label: "Partnerships", href: "/landowners" },
    { label: "Contact", href: "/contact" },
  ],
  header_ctas: {
    primary: { label: "Discuss a Development", href: "/landowners" },
    secondary: { label: "Explore Projects", href: "/projects" },
  },
  footer_config: {
    description:
      "One Nine Rezo Private Limited is a Hyderabad-based real estate developer and promoter focused on thoughtful residential spaces, greener weekend living, and transparent development partnerships.",
    copyright: "© 2026 One Nine Rezo Private Limited. All rights reserved.",
  },
  contact_details: {
    office_address: "[Editable in CMS: Registered Office Address, Hyderabad, Telangana]",
    phone: "[Editable in CMS: +91 XXXXX XXXXX]",
    email: "[Editable in CMS: enquiries@oneninerezo.com]",
    investor_email: "[Editable in CMS: investors@oneninerezo.com]",
    landowner_email: "[Editable in CMS: partnerships@oneninerezo.com]",
  },
  social_links: {
    linkedin: "",
    instagram: "",
    youtube: "",
  },
  seo_defaults: {
    title_suffix: " | One Nine Rezo Private Limited",
    default_description:
      "Building Confidence. Delivering Homes. Thoughtfully envisioned residential developments, greener weekend-home communities, and transparent real estate partnerships in Hyderabad.",
    og_image: "/images/hero-architecture.svg",
  },
};

export const DEFAULT_HOMEPAGE_SECTIONS: HomepageSection[] = [
  {
    id: "sec-hero",
    section_key: "hero",
    section_type: "hero",
    title: "Building Confidence. Delivering Homes.",
    subtitle:
      "Thoughtfully envisioned developments, greener living environments and spaces designed around the way people want to live.",
    content: { eyebrow: "One Nine Rezo Private Limited • Hyderabad", alignment: "left" },
    media_url: "/images/hero-architecture.svg",
    mobile_media_url: "/images/hero-architecture.svg",
    video_url: "",
    overlay_opacity: 0.35,
    cta_primary_label: "Explore Our Developments",
    cta_primary_href: "/projects",
    cta_secondary_label: "Partner With Us",
    cta_secondary_href: "/landowners",
    sort_order: 1,
    is_visible: true,
    is_published: true,
  },
  {
    id: "sec-intro",
    section_key: "intro",
    section_type: "text_image",
    title: "A Thoughtful Approach to Real Estate Development",
    subtitle:
      "At One Nine Rezo, we believe that the quality of a development goes beyond the structures we create. It begins with the land, the vision behind it and the responsibility to deliver spaces people can trust.",
    content: {
      body_secondary:
        "Our focus is on identifying meaningful opportunities, approaching development with clarity and creating residential environments that offer lasting value.",
      principles: [
        {
          title: "Thoughtful Planning",
          description:
            "Every parcel of land is studied for orientation, natural light, drainage, and long-term livability.",
        },
        {
          title: "Responsible Development",
          description:
            "Balanced density, preserved greenery, and practical architectural execution.",
        },
        {
          title: "Confidence Through Transparency",
          description:
            "Clear communication of project roles, documentation, and realistic timelines.",
        },
      ],
    },
    media_url: "/images/intro-courtyard.svg",
    mobile_media_url: "",
    video_url: "",
    overlay_opacity: 0,
    cta_primary_label: "Discover One Nine Rezo",
    cta_primary_href: "/about",
    cta_secondary_label: "",
    cta_secondary_href: "",
    sort_order: 2,
    is_visible: true,
    is_published: true,
  },
  {
    id: "sec-portfolio",
    section_key: "portfolio",
    section_type: "portfolio_grid",
    title: "Spaces. Communities. Possibilities.",
    subtitle:
      "Explore the different development concepts and residential opportunities associated with One Nine Rezo.",
    content: {
      categories: [
        "All",
        "Residential Developments",
        "Weekend Homes",
        "Farmland Communities",
        "Other Projects",
      ],
    },
    media_url: "",
    mobile_media_url: "",
    video_url: "",
    overlay_opacity: 0,
    cta_primary_label: "Explore All Developments",
    cta_primary_href: "/projects",
    cta_secondary_label: "",
    cta_secondary_href: "",
    sort_order: 3,
    is_visible: true,
    is_published: true,
  },
  {
    id: "sec-vision",
    section_key: "vision",
    section_type: "vision_banner",
    title: "Building Beyond Today.",
    subtitle:
      "We envision developments that bring together thoughtful architecture, responsible land use and a deeper connection with the natural environment.",
    content: {
      body_secondary:
        "Our ambition is to contribute to Hyderabad's evolving residential landscape through spaces that are planned with purpose and built with a long-term perspective.",
    },
    media_url: "/images/vision-landscape.svg",
    mobile_media_url: "",
    video_url: "",
    overlay_opacity: 0.25,
    cta_primary_label: "Explore Our Vision",
    cta_primary_href: "/vision",
    cta_secondary_label: "",
    cta_secondary_href: "",
    sort_order: 4,
    is_visible: true,
    is_published: true,
  },
  {
    id: "sec-weekend",
    section_key: "weekend_homes",
    section_type: "weekend_homes",
    title: "A Different Way to Experience Home.",
    subtitle:
      "An evolving vision of weekend living, where open landscapes, thoughtful spaces and a closer connection with nature create room to slow down and reconnect.",
    content: {
      badge: "Upcoming Concept",
      note: "Concept details, location, and launch timelines are currently under evaluation and will be shared upon formal readiness.",
    },
    media_url: "/images/weekend-homes.svg",
    mobile_media_url: "",
    video_url: "",
    overlay_opacity: 0,
    cta_primary_label: "Discover Weekend Homes",
    cta_primary_href: "/weekend-homes",
    cta_secondary_label: "Register Your Interest",
    cta_secondary_href: "/weekend-homes#register-interest",
    sort_order: 5,
    is_visible: true,
    is_published: true,
  },
  {
    id: "sec-approach",
    section_key: "approach",
    section_type: "approach_stages",
    title: "Clarity in Every Step.",
    subtitle:
      "A structured, disciplined development methodology from initial land evaluation to final handover.",
    content: {
      stages: [
        {
          step: "01",
          title: "Identify",
          description: "Understand the land, opportunity and development potential.",
        },
        {
          step: "02",
          title: "Evaluate",
          description: "Examine project fundamentals, feasibility and relevant requirements.",
        },
        {
          step: "03",
          title: "Plan",
          description: "Establish a clear development approach and execution framework.",
        },
        {
          step: "04",
          title: "Deliver",
          description: "Work towards responsible execution and customer confidence.",
        },
      ],
    },
    media_url: "",
    mobile_media_url: "",
    video_url: "",
    overlay_opacity: 0,
    cta_primary_label: "Learn About Our Approach",
    cta_primary_href: "/approach",
    cta_secondary_label: "",
    cta_secondary_href: "",
    sort_order: 6,
    is_visible: true,
    is_published: true,
  },
  {
    id: "sec-investors",
    section_key: "investors",
    section_type: "investors_section",
    title: "Building Partnerships Around Opportunity.",
    subtitle:
      "We welcome conversations with investors and strategic capital partners interested in exploring carefully evaluated real estate development opportunities across Hyderabad and its growth corridors.",
    content: {
      points: [
        {
          title: "Opportunity Assessment",
          description:
            "Structured evaluation of land fundamentals, corridor growth, and project viability.",
        },
        {
          title: "Transparent Discussions",
          description:
            "Open sharing of project structure, roles, and execution frameworks.",
        },
        {
          title: "Long-Term Partnerships",
          description:
            "Aligned capital relationships built on clarity rather than short-term speculation.",
        },
      ],
      disclaimer:
        "All discussions are exploratory and subject to formal documentation. One Nine Rezo does not make claims of guaranteed returns or assured appreciation.",
    },
    media_url: "",
    mobile_media_url: "",
    video_url: "",
    overlay_opacity: 0,
    cta_primary_label: "Discuss Investment Opportunities",
    cta_primary_href: "/investors",
    cta_secondary_label: "",
    cta_secondary_href: "",
    sort_order: 7,
    is_visible: true,
    is_published: true,
  },
  {
    id: "sec-landowners",
    section_key: "landowners",
    section_type: "landowners_section",
    title: "Have Land With Development Potential?",
    subtitle:
      "We are open to engaging with landowners and strategic partners to explore residential development opportunities through structured and transparent discussions.",
    content: {
      disclaimer:
        "Submitting an enquiry does not constitute a binding agreement, offer, or development commitment.",
    },
    media_url: "",
    mobile_media_url: "",
    video_url: "",
    overlay_opacity: 0,
    cta_primary_label: "Discuss a Development Partnership",
    cta_primary_href: "/landowners",
    cta_secondary_label: "",
    cta_secondary_href: "",
    sort_order: 8,
    is_visible: true,
    is_published: true,
  },
  {
    id: "sec-why",
    section_key: "why_onr",
    section_type: "credibility",
    title: "Why One Nine Rezo",
    subtitle:
      "Principles that guide every land assessment, design decision, and partnership conversation.",
    content: {
      pillars: [
        {
          title: "Thoughtful Opportunity Assessment",
          description:
            "Every project begins with a grounded study of location, connectivity, and end-user utility.",
        },
        {
          title: "Clear Communication",
          description:
            "Straightforward disclosure of our role — whether developer, partner, or marketing representative.",
        },
        {
          title: "Structured Development Approach",
          description:
            "Disciplined planning across feasibility, architecture, and execution milestones.",
        },
        {
          title: "Long-Term Perspective",
          description:
            "Designing spaces and communities intended to age gracefully and retain enduring value.",
        },
      ],
    },
    media_url: "",
    mobile_media_url: "",
    video_url: "",
    overlay_opacity: 0,
    cta_primary_label: "",
    cta_primary_href: "",
    cta_secondary_label: "",
    cta_secondary_href: "",
    sort_order: 9,
    is_visible: true,
    is_published: true,
  },
  {
    id: "sec-founder",
    section_key: "founder",
    section_type: "founder_message",
    title: "A Vision for What Comes Next.",
    subtitle:
      "Real estate should inspire confidence long before construction begins — through honesty, thoughtful land stewardship, and spaces built for real human life.",
    content: {
      founder_name: "Kurapati Kranti Kumar Raju",
      founder_role: "Founder & Managing Director",
      bio: "[Editable in CMS: Founder biography placeholder — update with management-approved profile.]",
      message:
        "[Editable in CMS: Personal message from Kurapati Kranti Kumar Raju on building One Nine Rezo Private Limited with integrity, architectural clarity, and a connection to greener living.]",
    },
    media_url: "/images/founder-placeholder.svg",
    mobile_media_url: "",
    video_url: "",
    overlay_opacity: 0,
    cta_primary_label: "Read About One Nine Rezo",
    cta_primary_href: "/about",
    cta_secondary_label: "",
    cta_secondary_href: "",
    sort_order: 10,
    is_visible: true,
    is_published: true,
  },
  {
    id: "sec-final-cta",
    section_key: "final_cta",
    section_type: "final_cta",
    title: "Let's Build Something Meaningful.",
    subtitle:
      "Whether you are exploring a residential opportunity, considering a development partnership or looking to invest in future possibilities, we welcome the conversation.",
    content: {},
    media_url: "/images/cta-greenery.svg",
    mobile_media_url: "",
    video_url: "",
    overlay_opacity: 0.25,
    cta_primary_label: "Discuss a Project",
    cta_primary_href: "/landowners",
    cta_secondary_label: "Contact One Nine Rezo",
    cta_secondary_href: "/contact",
    sort_order: 11,
    is_visible: true,
    is_published: true,
  },
];

export const DEFAULT_PAGES: PageData[] = [
  {
    id: "page-about",
    slug: "about",
    title: "About One Nine Rezo",
    page_type: "corporate",
    hero_config: {
      eyebrow: "About Us",
      headline: "Building Confidence. Delivering Homes.",
      description:
        "One Nine Rezo Private Limited is an emerging Hyderabad-based real estate developer and promoter focused on boutique urban residences, greener weekend-home communities, and transparent partnerships.",
    },
    sections: [
      {
        id: "about-1",
        type: "text_image",
        title: "Who We Are",
        body: "One Nine Rezo Private Limited was founded with a clear purpose: to approach real estate development with architectural thoughtfulness, transparent communication, and respect for the land. Rather than operating as a volume-driven brokerage, we focus on curated residential environments, regenerative farmland concepts, and structured joint-development partnerships.",
        image: "/images/intro-courtyard.svg",
      },
      {
        id: "about-2",
        type: "founder_message",
        title: "Leadership",
        subtitle: "Kurapati Kranti Kumar Raju — Founder & Managing Director",
        body: "[Editable in CMS: Founder biography placeholder — update with management-approved profile.]",
        image: "/images/founder-placeholder.svg",
      },
    ],
    is_published: true,
    is_system_page: true,
  },
  {
    id: "page-vision",
    slug: "vision",
    title: "Our Vision",
    page_type: "corporate",
    hero_config: {
      eyebrow: "Our Vision",
      headline: "Building Beyond Today.",
      description:
        "Thoughtful architecture, responsible land use, and a deeper connection with the natural environment.",
    },
    sections: [
      {
        id: "vision-1",
        type: "text_image",
        title: "Nature-Connected Living",
        body: "We believe contemporary residential spaces should not isolate people from nature. Our vision centres on tree-lined streets, breathable layouts, natural light, and serene outdoor living spaces across Hyderabad and its emerging green corridors.",
        image: "/images/vision-landscape.svg",
      },
    ],
    is_published: true,
    is_system_page: true,
  },
  {
    id: "page-approach",
    slug: "approach",
    title: "Our Approach",
    page_type: "corporate",
    hero_config: {
      eyebrow: "Our Approach",
      headline: "Clarity in Every Step.",
      description:
        "From identifying land potential to delivering spaces people trust, our process is built on diligence.",
    },
    sections: [
      {
        id: "approach-1",
        type: "features",
        title: "Four-Stage Development Framework",
        items: [
          "01. Identify — Understand the land, opportunity and development potential.",
          "02. Evaluate — Examine project fundamentals, feasibility and relevant requirements.",
          "03. Plan — Establish a clear development approach and execution framework.",
          "04. Deliver — Work towards responsible execution and customer confidence.",
        ],
      },
    ],
    is_published: true,
    is_system_page: true,
  },
  {
    id: "page-weekend-homes",
    slug: "weekend-homes",
    title: "Weekend Homes",
    page_type: "concept",
    hero_config: {
      eyebrow: "Upcoming Concept",
      headline: "A Different Way to Experience Home.",
      description:
        "An evolving vision of weekend living, where open landscapes, thoughtful spaces and a closer connection with nature create room to slow down and reconnect.",
      image: "/images/weekend-homes.svg",
    },
    sections: [
      {
        id: "wh-1",
        type: "text_image",
        title: "Greener Living, Unhurried Weekends",
        body: "This upcoming concept reflects our interest in regenerative landscapes, contemporary countryside architecture, and quiet outdoor spaces. Specific project names, locations, land extents, pricing, and launch schedules are not yet announced and remain subject to formal planning.",
        image: "/images/weekend-homes.svg",
      },
    ],
    is_published: true,
    is_system_page: true,
  },
  {
    id: "page-investors",
    slug: "investors",
    title: "Investors & Capital Partners",
    page_type: "corporate",
    hero_config: {
      eyebrow: "Capital Partnerships",
      headline: "Building Partnerships Around Opportunity.",
      description:
        "Structured real estate development conversations across Hyderabad and its growth corridors.",
    },
    sections: [],
    is_published: true,
    is_system_page: true,
  },
  {
    id: "page-landowners",
    slug: "landowners",
    title: "Landowners & Development Partnerships",
    page_type: "corporate",
    hero_config: {
      eyebrow: "Land & Joint Development",
      headline: "Have Land With Development Potential?",
      description:
        "Explore residential development opportunities through structured and transparent discussions.",
    },
    sections: [],
    is_published: true,
    is_system_page: true,
  },
  {
    id: "page-contact",
    slug: "contact",
    title: "Contact One Nine Rezo",
    page_type: "corporate",
    hero_config: {
      eyebrow: "Get In Touch",
      headline: "Start a Conversation.",
      description:
        "Reach out to our team for residential enquiries, partnerships, or general information.",
    },
    sections: [],
    is_published: true,
    is_system_page: true,
  },
  {
    id: "page-privacy",
    slug: "privacy-policy",
    title: "Privacy Policy",
    page_type: "legal",
    hero_config: {
      eyebrow: "Legal",
      headline: "Privacy Policy",
      description:
        "How One Nine Rezo Private Limited collects, uses, and safeguards your information.",
    },
    sections: [
      {
        id: "pp-1",
        type: "custom_content",
        title: "Information Collection & Use",
        body: "[Editable in CMS: Insert approved Privacy Policy text for One Nine Rezo Private Limited. Information submitted through enquiry forms is used solely to respond to your request and is never sold to third-party brokers.]",
      },
    ],
    is_published: true,
    is_system_page: true,
  },
  {
    id: "page-terms",
    slug: "terms-and-conditions",
    title: "Terms and Conditions",
    page_type: "legal",
    hero_config: {
      eyebrow: "Legal",
      headline: "Terms and Conditions",
      description:
        "Terms governing the use of oneninerezo.com and associated project microsites.",
    },
    sections: [
      {
        id: "tc-1",
        type: "custom_content",
        title: "Website Terms",
        body: "[Editable in CMS: Insert approved Terms and Conditions for One Nine Rezo Private Limited.]",
      },
    ],
    is_published: true,
    is_system_page: true,
  },
  {
    id: "page-disclaimer",
    slug: "disclaimer",
    title: "Disclaimer",
    page_type: "legal",
    hero_config: {
      eyebrow: "Legal",
      headline: "Disclaimer",
      description:
        "Important disclosures regarding project information, visuals, and third-party developments.",
    },
    sections: [
      {
        id: "disc-1",
        type: "custom_content",
        title: "General & Project Disclaimer",
        body: "[Editable in CMS: All architectural illustrations, placeholder imagery, and concept descriptions on this website are for informational and illustrative purposes only and do not constitute an offer, contract, or guarantee. Third-party projects marketed by One Nine Rezo are developed by their respective independent developers, whose details are explicitly disclosed on each project page.]",
      },
    ],
    is_published: true,
    is_system_page: true,
  },
];

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: "11111111-1111-4111-8111-111111111101",
    slug: "onr-urban-residences-concept",
    name: "ONR Urban Residences (Concept Placeholder)",
    category: "Residential Developments",
    status_label: "Concept",
    relationship_type: "onr_developed",
    relationship_disclosure:
      "Developed by One Nine Rezo Private Limited. Placeholder concept entry editable in CMS.",
    developer_name: "One Nine Rezo Private Limited",
    location: "Hyderabad Growth Corridor (Placeholder)",
    short_description:
      "A boutique low-density residential concept focused on natural light, cross-ventilation, and calm architectural proportions.",
    full_description:
      "This placeholder entry demonstrates an ONR-developed residential project page. Replace with approved project details, master plans, and photography via the CMS.",
    hero_config: {
      headline: "Boutique Urban Living, Thoughtfully Framed",
      subheadline:
        "A calm residential concept designed around natural light and open courtyards.",
      image: "/images/hero-architecture.svg",
    },
    sections: [
      {
        id: "s1",
        type: "hero",
        title: "Boutique Urban Living",
        subtitle: "Placeholder concept — editable in CMS Page Builder",
        image: "/images/hero-architecture.svg",
      },
      {
        id: "s2",
        type: "features",
        title: "Architectural Focus",
        items: [
          "Low-density planning",
          "Cross-ventilated residences",
          "Landscaped central courtyard",
          "Pedestrian-friendly internal pathways",
        ],
      },
      {
        id: "s3",
        type: "enquiry_form",
        title: "Register Your Interest",
        subtitle: "Connect with our team for updates as planning progresses.",
      },
    ],
    highlights: [
      "Low-density boutique residential concept",
      "Natural light and cross-ventilation focus",
      "Editable in CMS Project Builder",
    ],
    amenities: [
      "Landscaped Courtyard",
      "Walking Paths",
      "24/7 Security Provision",
      "Rainwater Harvesting",
    ],
    specifications: [
      { label: "Role", value: "ONR Developed" },
      { label: "Status", value: "Concept / Planning" },
    ],
    location_advantages: [
      "Proximity to key Hyderabad employment hubs (placeholder)",
      "Green buffer surroundings (placeholder)",
    ],
    floor_plans: [],
    brochures: [],
    gallery: [
      { url: "/images/hero-architecture.svg", alt: "Architectural placeholder" },
      { url: "/images/intro-courtyard.svg", alt: "Courtyard placeholder" },
    ],
    videos: [],
    is_featured: true,
    is_published: true,
    is_microsite_enabled: false,
    microsite_branding: {
      logo_url: "",
      primary_color: "#24547A",
      accent_color: "#78B5E8",
      background_color: "#FFFFFF",
      text_color: "#263746",
      show_onr_attribution: true,
      attribution_text: "Developed by One Nine Rezo Private Limited",
    },
  },
  {
    id: "11111111-1111-4111-8111-111111111102",
    slug: "green-meadows-partnership",
    name: "Green Meadows (Partnership Placeholder)",
    category: "Farmland Communities",
    status_label: "Evaluation",
    relationship_type: "onr_promoted",
    relationship_disclosure:
      "One Nine Rezo Private Limited serves as a documented development and promotion partner for this project.",
    developer_name: "Joint Development Partnership (Placeholder)",
    location: "Outer Hyderabad Corridor (Placeholder)",
    short_description:
      "A regenerative farmland and green living concept explored in partnership with landowners.",
    full_description:
      "This placeholder demonstrates a project where One Nine Rezo holds an official development or promotion partnership role.",
    hero_config: {
      headline: "Stewardship of Land & Green Living",
      subheadline: "A collaborative development partnership focused on open landscapes.",
      image: "/images/vision-landscape.svg",
    },
    sections: [
      {
        id: "p1",
        type: "hero",
        title: "Stewardship of Land",
        subtitle: "ONR Development Partnership Placeholder",
        image: "/images/vision-landscape.svg",
      },
      {
        id: "p2",
        type: "text_image",
        title: "Partnership Framework",
        body: "Structured collaboration between landowner and One Nine Rezo Private Limited with transparent governance.",
        image: "/images/weekend-homes.svg",
      },
      {
        id: "p3",
        type: "enquiry_form",
        title: "Request Information",
        subtitle: "Enquire about this development partnership.",
      },
    ],
    highlights: [
      "Tree-lined avenues & native plantation",
      "Structured landowner partnership",
      "Transparent documentation",
    ],
    amenities: ["Native Tree Groves", "Walking Trails", "Community Pavilion"],
    specifications: [
      { label: "Role", value: "ONR Promoted / Development Partner" },
      { label: "Category", value: "Farmland Communities" },
    ],
    location_advantages: ["Accessible via regional ring corridor (placeholder)"],
    floor_plans: [],
    brochures: [],
    gallery: [{ url: "/images/vision-landscape.svg", alt: "Landscape placeholder" }],
    videos: [],
    is_featured: true,
    is_published: true,
    is_microsite_enabled: false,
    microsite_branding: {
      logo_url: "",
      primary_color: "#24547A",
      accent_color: "#78966B",
      background_color: "#FFFFFF",
      text_color: "#263746",
      show_onr_attribution: true,
      attribution_text: "A One Nine Rezo Development Partnership",
    },
  },
  {
    id: "11111111-1111-4111-8111-111111111103",
    slug: "veranda-greens",
    name: "Veranda Greens (Third-Party Microsite Demo)",
    category: "Residential Developments",
    status_label: "Open for Enquiries",
    relationship_type: "third_party_marketed",
    relationship_disclosure:
      "Veranda Greens is developed by an independent third-party developer (Horizon Estates Pvt. Ltd. — Placeholder). One Nine Rezo Private Limited acts solely as an authorised marketing partner and is not the developer or owner.",
    developer_name: "Horizon Estates Pvt. Ltd. (Placeholder)",
    location: "West Hyderabad (Placeholder)",
    short_description:
      "An independent third-party residential enclave marketed by One Nine Rezo, featuring its own standalone microsite.",
    full_description:
      "This demonstration project showcases One Nine Rezo's multi-tenant microsite architecture. When accessed via its mapped subdomain or custom domain, it renders with completely independent branding and explicit developer disclosure.",
    hero_config: {
      headline: "Veranda Greens — Independent Living",
      subheadline:
        "A standalone third-party residential community marketed through One Nine Rezo.",
      image: "/images/weekend-homes.svg",
    },
    sections: [
      {
        id: "v1",
        type: "hero",
        title: "Veranda Greens",
        subtitle: "Independent Residential Enclave — Third-Party Developer",
        image: "/images/weekend-homes.svg",
      },
      {
        id: "v2",
        type: "features",
        title: "Project Highlights",
        items: [
          "Independent Developer Branding",
          "Dedicated Subdomain Microsite",
          "Direct Lead Attribution",
          "Clear Developer Disclosure",
        ],
      },
      {
        id: "v3",
        type: "enquiry_form",
        title: "Enquire About Veranda Greens",
        subtitle: "Your enquiry is routed directly with microsite attribution.",
      },
    ],
    highlights: [
      "Independent branded microsite",
      "Explicit third-party developer disclosure",
      "Dedicated enquiry routing",
    ],
    amenities: ["Clubhouse", "Landscaped Park", "Children's Play Area"],
    specifications: [
      { label: "Developer", value: "Horizon Estates Pvt. Ltd. (Placeholder)" },
      { label: "ONR Role", value: "Marketing Partner Only" },
    ],
    location_advantages: ["West Hyderabad IT & Residential Corridor (placeholder)"],
    floor_plans: [],
    brochures: [],
    gallery: [{ url: "/images/weekend-homes.svg", alt: "Veranda Greens placeholder" }],
    videos: [],
    is_featured: true,
    is_published: true,
    is_microsite_enabled: true,
    microsite_branding: {
      logo_url: "/images/logo-thirdparty-demo.svg",
      primary_color: "#2D5A4C",
      accent_color: "#8AA67A",
      background_color: "#FAFBF9",
      text_color: "#1F2D27",
      show_onr_attribution: true,
      attribution_text: "Marketing enquiries managed by One Nine Rezo",
    },
  },
];

export const DEFAULT_DOMAINS: DomainMapping[] = [
  {
    id: "dom-1",
    domain: "veranda-greens.oneninerezo.com",
    domain_type: "subdomain",
    project_id: "11111111-1111-4111-8111-111111111103",
    verification_status: "verified",
    verification_token: "demo-token-veranda-greens",
    ssl_status: "active",
    is_primary: true,
  },
];
