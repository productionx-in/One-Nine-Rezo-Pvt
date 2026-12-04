import type {
  DomainMapping,
  GlobalSettings,
  HomepageSection,
  PageData,
  Project,
  ProjectRelationshipType,
} from "@/types/cms";
import { NANDANA } from "@/lib/content/nandana";

export const RELATIONSHIP_META: Record<
  ProjectRelationshipType,
  { label: string; badge: string; description: string }
> = {
  onr_developed: {
    label: "Flagship Community · Executed & Presented by One Nine Rezo",
    badge: "Flagship Community · Executed & Presented by One Nine Rezo",
    description:
      "A development planned and delivered directly by One Nine Rezo Private Limited.",
  },
  onr_promoted: {
    label: "Promoted by One Nine Rezo",
    badge: "Promoted by One Nine Rezo",
    description:
      "A development that One Nine Rezo Private Limited promotes. Promoter details, title documents and approvals are available for review on request.",
  },
  third_party_marketed: {
    label: "Signature Presentation · Presented by One Nine Rezo",
    badge: "Signature Presentation · Presented by One Nine Rezo",
    description:
      "An independent development presented by One Nine Rezo. One Nine Rezo is not the promoter, developer or builder of this project.",
  },
};

const OFFICE =
  "Unit 109, Block-B, Asian Sun City, Behind AMB Mall, Kondapur, Hyderabad 500084";

export const DEFAULT_GLOBAL_SETTINGS: GlobalSettings = {
  site_key: "default",
  company_name: "One Nine Rezo Private Limited",
  brand_motto: "Building Confidence. Delivering Homes.",
  founder_name: "Kranthi Kurapati",
  // Logo slot: leave empty to render the typographic placeholder in <BrandLogo />.
  // Drop the finalised SVG into /public and set the path here (or in /admin → Settings).
  logo_light_url: "/brand/ONR_Logo.png",
  logo_dark_url: "/brand/ONR_White_Logo.png",
  secondary_logo_url: "",
  favicon_url: "/favicon.svg",
  brand_colors: {
    primary_blue: "#78B5E8", // sky
    deep_blue: "#24547A", // primary action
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
    { label: "Vision", href: "/vision" },
    { label: "Nandana", href: "/projects/nandana" },
    { label: "Developments", href: "/projects" },
    { label: "Partnerships", href: "/#partnerships" },
    { label: "Contact", href: "/contact" },
  ],
  header_ctas: {
    primary: { label: "Discuss a Development", href: "/#partnerships" },
    secondary: { label: "", href: "" },
  },
  footer_config: {
    description:
      "One Nine Rezo Private Limited is a Hyderabad developer and promoter of nature-first weekend homes, low-density ecological communities and vetted urban residences.",
    copyright: "© 2026 One Nine Rezo Private Limited. All rights reserved.",
    cin: "U68200TS2024PTC186711",
    founder_title: "Founder & Director",
    founder_legal_name: "Kurapati Kranti Kumar Raju",
    disclaimer:
      "Images, plans and specifications are indicative and subject to approvals. Nothing on this website is an offer or contract. Signature Presentations are independent developments presented by One Nine Rezo; their promoters and registration details are shown on each project page.",
  },
  contact_details: {
    office_label: "Kondapur HQ",
    office_address: OFFICE,
    phone: "+91 95819 19198",
    whatsapp: "919581919198",
    email: "info@oneninerezo.com",
    investor_email: "info@oneninerezo.com",
    landowner_email: "info@oneninerezo.com",
  },
  social_links: {
    linkedin: "",
    instagram: "",
    youtube: "",
  },
  seo_defaults: {
    title_suffix: " | One Nine Rezo",
    default_description:
      "Building Confidence. Delivering Homes. One Nine Rezo develops nature-first farm-villa estates, weekend homes and vetted urban residences in Hyderabad. Flagship: Nandana, A Farm-Villa Estate near Shadnagar.",
    og_image: "/projects/nandana/hero.jpg",
  },
};

export const DEFAULT_HOMEPAGE_SECTIONS: HomepageSection[] = [
  {
    id: "sec-hero",
    section_key: "hero",
    section_type: "hero",
    title: "Building Confidence. Delivering Homes.",
    subtitle:
      "One Nine Rezo develops nature-first weekend homes and low-density ecological communities, alongside vetted urban residences, with clear title and plain disclosure at every step.",
    content: {
      eyebrow: "One Nine Rezo Private Limited · Hyderabad",
      showcase: {
        eyebrow: "Flagship Community · Executed & Presented by One Nine Rezo",
        name: "Nandana",
        descriptor: "A Farm-Villa Estate",
        line: "Near Shadnagar · Every home, a garden.",
        href: "/projects/nandana",
        cta: "View Nandana",
        facts: [
          { value: "60", label: "Acres" },
          { value: "218", label: "Plots" },
          { value: "1,000", label: "Sq. yd plots" },
          { value: "₹12,499", label: "Per sq. yd" },
        ],
      },
    },
    media_url: "/projects/nandana/hero.jpg",
    mobile_media_url: "/projects/nandana/hero.jpg",
    video_url: "",
    overlay_opacity: 0,
    cta_primary_label: "Explore Developments",
    cta_primary_href: "/projects",
    cta_secondary_label: "Partner With Us",
    cta_secondary_href: "/#partnerships",
    sort_order: 1,
    is_visible: true,
    is_published: true,
  },
  {
    id: "sec-pillars",
    section_key: "pillars",
    section_type: "credibility",
    title: "How we work",
    subtitle: "Four commitments behind every development we put our name to.",
    content: {
      pillars: [
        {
          title: "Clear-Title Governance",
          description:
            "Promoter details, title documents and approvals are open to review before any commitment is made.",
        },
        {
          title: "Nature-First Planning",
          description:
            "Low density, native planting, water and biodiversity designed into the layout from the first sketch.",
        },
        {
          title: "Engineering Precision",
          description:
            "Considered specifications and disciplined execution, from site works to the last finish.",
        },
        {
          title: "Investor & JD/JV Ready",
          description:
            "Structured, documented routes for co-investors and landowners to take part in a development.",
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
    sort_order: 2,
    is_visible: true,
    is_published: true,
  },
  {
    id: "sec-flagship",
    section_key: "flagship",
    section_type: "flagship",
    title: "Every home, a garden.",
    subtitle:
      "Nandana is a 60-acre gated farm-villa estate near Shadnagar, planned around one idea: 200 sq. yd for the house and 800 sq. yd for everything else.",
    content: {
      eyebrow: "Flagship Community · Executed & Presented by One Nine Rezo",
      name: "Nandana",
      descriptor: "A Farm-Villa Estate",
      tagline: "Stay Rooted in Nature. Relive the G(olden) Days.",
      facts: [
        { label: "Location", value: "Near Shadnagar, Hyderabad" },
        { label: "Estate", value: "60 acres · 218 plots · about four to the acre" },
        { label: "Plots", value: "1,000 sq. yd · 100 × 90 ft · East & West facing" },
        { label: "Landscape", value: "Sumanjali Landscape Architects (est. 1991)" },
        { label: "Clubhouse", value: "Planned 10,000 sq. ft with bio-swimming pool" },
        { label: "Pricing", value: "From ₹12,499 per sq. yd · plot + villa from ~₹1.85 Cr" },
      ],
      landscape_note: "Landscape by Sumanjali Landscape Architects, est. 1991 — Lotus Pond & Organo eco-communities.",
      villa_options: "East 3BHK 2,187 sft · West 3BHK 2,195 sft · Canopy House ~3,000 sft · Plot + Villa from ₹1.85 Cr.",
      house: 200,
      garden: 800,
    },
    media_url: "/projects/nandana/layout.jpg",
    mobile_media_url: "",
    video_url: "",
    overlay_opacity: 0,
    cta_primary_label: "Explore Nandana",
    cta_primary_href: "/projects/nandana",
    cta_secondary_label: "Request a Private Viewing",
    cta_secondary_href: "/projects/nandana#enquire",
    sort_order: 3,
    is_visible: true,
    is_published: true,
  },
  {
    id: "sec-signature",
    section_key: "signature",
    section_type: "signature_presentation",
    title: "Bollineni's MyCasa",
    subtitle:
      "391 Phase-1 G+2 triplex villas on 37.9 acres at Isnapur, on NH-65, within 8–10 minutes of ORR Exit 3.",
    content: {
      eyebrow: "Signature Presentation · Presented by One Nine Rezo",
      specs: [
        { label: "Location", value: "Isnapur, NH-65 · 8–10 mins from ORR Exit 3" },
        { label: "Land", value: "37.9 acres" },
        { label: "Villas", value: "391 G+2 triplex villas (Phase 1)" },
        { label: "Size", value: "2,925–3,420 sft on 167–200 sq. yd plots" },
        { label: "Clubhouse", value: "50,000 sft" },
        { label: "Construction", value: "Precast / Mivan" },
        { label: "Pricing", value: "₹2.30 Cr onwards" },
        { label: "Completion", value: "Jan 8, 2028" },
      ],
      rera: "TG-RERA: P01100009381",
      promoter: "Shangrila Infracon India Pvt. Ltd.",
      disclosure:
        "One Nine Rezo presents this development. It is not the promoter, developer or builder of Bollineni's MyCasa.",
    },
    media_url: "/projects/mycasa/street.jpg",
    mobile_media_url: "",
    video_url: "",
    overlay_opacity: 0,
    cta_primary_label: "View the Presentation",
    cta_primary_href: "/projects/bollinenis-mycasa",
    cta_secondary_label: "",
    cta_secondary_href: "",
    sort_order: 4,
    is_visible: true,
    is_published: true,
  },
  {
    id: "sec-portfolio",
    section_key: "portfolio",
    section_type: "portfolio_grid",
    title: "Spaces Built to Endure.",
    subtitle: "Selected developments, each with our exact role stated plainly.",
    content: {
      upcoming: {
        title: "Upcoming Developments",
        body: "We are preparing further developments along the Kollur corridor and two self-developed 30–40 acre nature-first estates. Details are published only once formally ready.",
        cta: "Discuss a Development",
        href: "/#partnerships",
      },
    },
    media_url: "",
    mobile_media_url: "",
    video_url: "",
    overlay_opacity: 0,
    cta_primary_label: "All Developments",
    cta_primary_href: "/projects",
    cta_secondary_label: "",
    cta_secondary_href: "",
    sort_order: 5,
    is_visible: true,
    is_published: true,
  },
  {
    id: "sec-approach",
    section_key: "approach",
    section_type: "approach_stages",
    title: "Clarity in Every Step.",
    subtitle: "A disciplined method, from first look at the land to handover.",
    content: {
      stages: [
        {
          step: "01",
          title: "Identify",
          description: "Understand the land, its setting and its development potential.",
        },
        {
          step: "02",
          title: "Evaluate",
          description: "Examine title, feasibility and every relevant requirement.",
        },
        {
          step: "03",
          title: "Plan",
          description: "Set a clear development approach and execution framework.",
        },
        {
          step: "04",
          title: "Deliver",
          description: "Execute responsibly, with confidence for every buyer.",
        },
      ],
    },
    media_url: "",
    mobile_media_url: "",
    video_url: "",
    overlay_opacity: 0,
    cta_primary_label: "Our Approach",
    cta_primary_href: "/approach",
    cta_secondary_label: "",
    cta_secondary_href: "",
    sort_order: 6,
    is_visible: true,
    is_published: true,
  },
  {
    id: "sec-partnerships",
    section_key: "partnerships",
    section_type: "partnerships",
    title: "Capital & Land Partnerships",
    subtitle:
      "Two structured routes to take part in a One Nine Rezo development: as a private co-investor, or as a landowner.",
    content: {
      investors: {
        eyebrow: "Private Co-Investors",
        title: "HNIs & NRIs",
        body: "Take part in carefully evaluated developments through documented structures, with project roles, title position and approvals shared openly.",
        points: [
          "Project-level briefs with title and approvals position",
          "Defined roles for promoter and co-investor",
          "No assured returns; every discussion is subject to formal documentation",
        ],
        cta: "Request Investor / JV Brief",
      },
      landowners: {
        eyebrow: "Landowners",
        title: "Joint Development (JD / JV)",
        body: "Bring land with development potential, whether urban parcels or farmland in growth corridors, and explore a joint development on clear, written terms.",
        points: [
          "Preliminary land and title review",
          "Joint-development structures with documented terms",
          "Nature-first planning for farmland and weekend-home parcels",
        ],
        cta: "Request Investor / JV Brief",
      },
      disclaimer:
        "Submitting an enquiry is not an offer or a binding commitment. One Nine Rezo does not promise returns or appreciation.",
    },
    media_url: "",
    mobile_media_url: "",
    video_url: "",
    overlay_opacity: 0,
    cta_primary_label: "Request Investor / JV Brief",
    cta_primary_href: "",
    cta_secondary_label: "",
    cta_secondary_href: "",
    sort_order: 7,
    is_visible: true,
    is_published: true,
  },
  {
    id: "sec-stories",
    section_key: "stories",
    section_type: "client_stories",
    title: "Client Stories",
    subtitle: "In their own words, on their own land.",
    content: {
      // Add real client films here (or in /admin → Homepage). Each item:
      // { "title": "Name, Development", "video_url": "https://youtu.be/… or /media/clip.mp4", "poster": "/media/poster.jpg" }
      videos: [],
      empty_note: "Films from our homebuyers will be published here.",
    },
    media_url: "",
    mobile_media_url: "",
    video_url: "",
    overlay_opacity: 0,
    cta_primary_label: "",
    cta_primary_href: "",
    cta_secondary_label: "",
    cta_secondary_href: "",
    sort_order: 8,
    is_visible: true,
    is_published: true,
  },
  {
    id: "sec-founder",
    section_key: "founder",
    section_type: "founder_message",
    title: "A Vision for What Comes Next.",
    subtitle:
      "Every development we put our name to begins the same way: clear title, honest planning, and a plain account of what we are, and are not, responsible for.",
    content: {
      founder_name: "Kranthi Kurapati",
      founder_role: "Founder & Director, One Nine Rezo Private Limited",
    },
    media_url: "",
    mobile_media_url: "",
    video_url: "",
    overlay_opacity: 0,
    cta_primary_label: "About One Nine Rezo",
    cta_primary_href: "/about",
    cta_secondary_label: "",
    cta_secondary_href: "",
    sort_order: 9,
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
        "One Nine Rezo Private Limited is an Hyderabad-based real estate developer and promoter focused on nature-first farm-villa estates, vetted urban residences, and transparent partnerships with investors and landowners.",
    },
    sections: [
      {
        id: "about-1",
        type: "text_image",
        title: "Who We Are",
        body: "One Nine Rezo Private Limited was founded with a clear purpose: to approach real estate development with architectural thoughtfulness, transparent communication, and respect for the land. We focus on curated residential environments, low-density ecological communities, and structured joint-development partnerships, and we state our exact role on every development.",
        image: "/images/contours.svg",
      },
      {
        id: "about-2",
        type: "founder_message",
        title: "Leadership",
        subtitle: "Kranthi Kurapati — Founder & Director",
        body: "Kranthi Kurapati founded One Nine Rezo Private Limited and leads the company as Founder & Director.",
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
        body: "We believe contemporary residential spaces should not isolate people from nature. Our vision centres on tree-lined streets, generous gardens, natural light, Miyawaki-style native forests and calm outdoor living across Hyderabad and its emerging green corridors.",
        image: "/images/hero-landscape.svg",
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
      eyebrow: "Nature-First Living",
      headline: "Weekend homes, rooted in nature.",
      description:
        "Village-atmosphere weekend homes and low-density ecological communities, planned around greenery, calm and room to slow down. Nandana, our flagship farm-villa estate near Shadnagar, is where this vision takes shape.",
      image: "/images/villa-canopy.svg",
    },
    sections: [
      {
        id: "wh-1",
        type: "text_image",
        title: "Every home, a garden.",
        body: "Our weekend-home developments pair contemporary countryside architecture with large private gardens, native planting and shared amenities. Nandana, A Farm-Villa Estate, is our flagship example. Further 30–40 acre self-developed estates are in planning; details will be published once formally ready.",
        image: "/images/villa-canopy.svg",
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
        "Reach out for a private viewing, a development discussion, or an investor or landowner brief.",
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
        body: "[Editable in CMS: Insert approved Privacy Policy text for One Nine Rezo Private Limited. Information submitted through enquiry forms is used solely to respond to your request and is never sold to third parties.]",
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
        "Terms governing the use of oneninerezo.com and associated project pages.",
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
        "Important disclosures regarding project information, visuals, and Signature Presentations.",
    },
    sections: [
      {
        id: "disc-1",
        type: "custom_content",
        title: "General & Project Disclaimer",
        body: "[Editable in CMS: All architectural illustrations, placeholder imagery, and concept descriptions on this website are for informational and illustrative purposes only and do not constitute an offer, contract, or guarantee. Signature Presentations are independent developments presented by One Nine Rezo; their promoters and registration details are disclosed on each project page.]",
      },
    ],
    is_published: true,
    is_system_page: true,
  },
];

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: "11111111-1111-4111-8111-111111111101",
    slug: "nandana",
    name: "Nandana — A Farm-Villa Estate",
    category: "Weekend Homes",
    status_label: "Flagship",
    relationship_type: "onr_developed",
    relationship_disclosure: `Executed and presented by One Nine Rezo Private Limited. ${NANDANA.approvalsDisclosure}`,
    developer_name: "One Nine Rezo Private Limited",
    developer_details: {
      approvals_disclosure: NANDANA.approvalsDisclosure,
      rera_number: "",
      price_line: "Plots from ₹12,499 / sq. yd",
    },
    location: "Near Shadnagar, Hyderabad",
    short_description:
      "A 60-acre gated farm-villa estate of 218 plots, each 1,000 sq. yd: 200 for the house, 800 for everything else.",
    full_description:
      "Nandana is a 60-acre gated community near Shadnagar with 218 standard 1,000 sq. yd plots, landscaped by Sumanjali Landscape Architects. Every home, a garden.",
    hero_config: {
      headline: "Every home, a garden.",
      subheadline: NANDANA.secondaryTagline,
      image: "/projects/nandana/hero.jpg",
      video_url: "",
    },
    sections: [
      {
        id: "n-enq",
        type: "enquiry_form",
        title: "Request a Private Viewing",
        subtitle: "Write to One Nine Rezo's desk for plots, villa plans and site visits.",
        enquiryCategory: "project",
      },
    ],
    highlights: [
      "60 acres · 218 plots · perimeter wall complete",
      "1,000 sq. yd plots (100 × 90 ft), East & West facing",
      "From ₹12,499 per sq. yd · plot + villa from ~₹1.85 Cr",
    ],
    amenities: [
      "10,000 sq. ft clubhouse (planned)",
      "Bio-swimming pool",
      "Open-air theatre",
      "Tennis & pickleball",
      "Skating rink",
      "Celebration lawn",
    ],
    specifications: [
      { label: "Estate", value: "60 acres, gated" },
      { label: "Plots", value: "218 · standard 1,000 sq. yd" },
      { label: "Landscape", value: "Sumanjali Landscape Architects" },
    ],
    location_advantages: NANDANA.location.distances.map((d) => `${d.place} · ${d.time}`),
    floor_plans: [
      { title: "East-facing 3BHK villa", url: "/projects/nandana/east-plan.jpg" },
      { title: "West-facing 3BHK villa", url: "/projects/nandana/west-plan.jpg" },
    ],
    brochures: [],
    gallery: [{ url: "/projects/nandana/hero.jpg", alt: "Nandana east-facing farm villa" },
      { url: "/projects/nandana/west-villa.jpg", alt: "Nandana west-facing villa in stone and timber" },
      { url: "/projects/nandana/layout.jpg", alt: "Aerial view of a 1,000 sq. yd Nandana plot" },
      { url: "/projects/nandana/facade.jpg", alt: "Nandana villa facade with planted terrace" },
      { url: "/projects/nandana/nature.jpg", alt: "Shaded lawn at golden hour" }],
    videos: [],
    contact_details: {
      phone: "+91 95819 19198",
      email: "info@oneninerezo.com",
    },
    is_featured: true,
    is_published: true,
    is_microsite_enabled: false,
    microsite_branding: {
      logo_url: "",
      primary_color: "#232A22",
      accent_color: "#5A6B4B",
      background_color: "#FCFBF7",
      text_color: "#1E231D",
      show_onr_attribution: true,
      attribution_text: "Executed & Presented by One Nine Rezo",
    },
  },
  {
    id: "11111111-1111-4111-8111-111111111102",
    slug: "bollinenis-mycasa",
    name: "Bollineni's MyCasa",
    category: "Residential Developments",
    status_label: "Available",
    relationship_type: "third_party_marketed",
    relationship_disclosure:
      "Signature Presentation · Presented by One Nine Rezo. Promoter: Shangrila Infracon India Pvt. Ltd. TG-RERA: P01100009381. One Nine Rezo is not the promoter, developer or builder of this project.",
    developer_name: "Shangrila Infracon India Pvt. Ltd.",
    developer_details: {
      promoter: "Shangrila Infracon India Pvt. Ltd.",
      rera_number: "P01100009381",
      completion: "Jan 8, 2028",
      price_line: "Villas from ₹2.30 Cr",
      availability: "Available",
    },
    location: "Isnapur, NH-65 · 8–10 mins from ORR Exit 3",
    short_description:
      "391 Phase-1 G+2 triplex villas on 37.9 acres, with a 50,000 sft clubhouse. From ₹2.30 Cr.",
    full_description:
      "A gated villa community of 391 Phase-1 G+2 triplex villas (2,925–3,420 sft on 167–200 sq. yd plots) across 37.9 acres at Isnapur on NH-65, built with precast / Mivan technology and a 50,000 sft clubhouse.",
    hero_config: {
      headline: "Bollineni's MyCasa",
      subheadline: "Signature Presentation · Presented by One Nine Rezo",
      image: "/projects/mycasa/street.jpg",
    },
    sections: [
      {
        id: "m-stats",
        type: "statistics",
        title: "At a glance",
        stats: [
          { label: "Land", value: "37.9 Acres" },
          { label: "Phase-1 Villas", value: "391" },
          { label: "Clubhouse", value: "50,000 sft" },
          { label: "From", value: "₹2.30 Cr" },
        ],
      },
      {
        id: "m-spec",
        type: "specifications",
        title: "Development details",
        specs: [
          { label: "Promoter", value: "Shangrila Infracon India Pvt. Ltd." },
          { label: "TG-RERA", value: "P01100009381" },
          { label: "Completion", value: "Jan 8, 2028" },
          { label: "Villas", value: "G+2 triplex villas" },
          { label: "Built-up", value: "2,925–3,420 sft" },
          { label: "Plot sizes", value: "167–200 sq. yd" },
          { label: "Construction", value: "Precast / Mivan" },
          { label: "Location", value: "Isnapur, NH-65 · 8–10 mins from ORR Exit 3" },
        ],
      },
      {
        id: "m-enq",
        type: "enquiry_form",
        title: "Request a Private Viewing",
        subtitle: "Presented by One Nine Rezo. Write to our desk to arrange a visit.",
        enquiryCategory: "project",
      },
    ],
    highlights: [
      "37.9 acres · 391 G+2 triplex villas (Phase 1)",
      "2,925–3,420 sft on 167–200 sq. yd plots",
      "50,000 sft clubhouse · Precast / Mivan",
      "₹2.30 Cr onwards · TG-RERA P01100009381",
    ],
    amenities: [
      "50,000 sft clubhouse with infinity pool",
      "Multipurpose halls · outdoor dining · supermarket",
      "Indoor gym · aerobics, yoga & meditation · spa",
      "Creche · guest rooms · pharmacy & clinic",
      "Snooker · indoor games · badminton court · kids pool",
      "Coworking space · preview theatre",
      "4-acre outdoor ecosystem: cycling track, open gym, half basketball court",
      "Children's play area · skating rink · amphitheatre · central park",
      "5 kW solar panels for each villa · rainwater harvesting",
    ],
    specifications: [
      { label: "Promoter", value: "Shangrila Infracon India Pvt. Ltd." },
      { label: "TG-RERA", value: "P01100009381" },
      { label: "Completion", value: "Jan 8, 2028" },
    ],
    location_advantages: ["Isnapur, on NH-65", "8–10 mins from ORR Exit 3"],
    floor_plans: [
      { title: "2,925 sft villa · ground, first & second floor", url: "/projects/mycasa/plan-2925.jpg" },
      { title: "3,420 sft villa · ground, first & second floor", url: "/projects/mycasa/plan-3420.jpg" },
    ],
    brochures: [],
    gallery: [{ url: "/projects/mycasa/street.jpg", alt: "Villa avenue at Bollineni's MyCasa" },
      { url: "/projects/mycasa/clubhouse.jpg", alt: "MyCasa Club, the 50,000 sq. ft clubhouse" },
      { url: "/projects/mycasa/gardens.jpg", alt: "Landscaped garden and pergola" },
      { url: "/projects/mycasa/yoga-deck.jpg", alt: "Open-air yoga deck" }],
    videos: [],
    contact_details: {
      phone: "+91 95819 19198",
      email: "info@oneninerezo.com",
    },
    is_featured: true,
    is_published: true,
    is_microsite_enabled: false,
    microsite_branding: {
      logo_url: "",
      primary_color: "#232A22",
      accent_color: "#5A6B4B",
      background_color: "#FCFBF7",
      text_color: "#1E231D",
      show_onr_attribution: true,
      attribution_text: "Signature Presentation · Presented by One Nine Rezo",
    },
  },
  {
    id: "11111111-1111-4111-8111-111111111103",
    slug: "vajra-residences",
    name: "Vajra Residences",
    category: "Residential Developments",
    status_label: "Available",
    relationship_type: "onr_promoted",
    relationship_disclosure:
      "Promoter details, title documents, and approvals available for review on request.",
    developer_name: "One Nine Rezo Private Limited",
    developer_details: {
      availability: "Apartments & villas",
      price_line: "Enquire for availability",
      approvals_disclosure:
        "Promoter details, title documents, and approvals available for review on request.",
    },
    location: "Near Mallampet ORR Exit, Hyderabad",
    short_description:
      "60–70 apartments near the Mallampet ORR Exit, with villas alongside.",
    full_description:
      "Vajra Residences is a residential development of 60–70 apartments with villas, near the Mallampet ORR Exit. Plans, specifications and availability are shared on request.",
    hero_config: {
      headline: "Vajra Residences",
      subheadline: "Apartments and villas near Mallampet ORR Exit.",
      image: "/images/residences-elevation.svg",
    },
    sections: [
      {
        id: "v-enq",
        type: "enquiry_form",
        title: "Discuss Vajra Residences",
        subtitle: "Plans, specifications and availability on request.",
        enquiryCategory: "project",
      },
    ],
    highlights: ["60–70 apartments", "Villas alongside", "Near Mallampet ORR Exit"],
    amenities: [],
    specifications: [{ label: "Homes", value: "60–70 apartments + villas" }],
    location_advantages: ["Near Mallampet ORR Exit"],
    floor_plans: [],
    brochures: [],
    gallery: [{ url: "/images/residences-elevation.svg", alt: "Vajra Residences elevation" }],
    videos: [],
    contact_details: { phone: "+91 95819 19198", email: "info@oneninerezo.com" },
    is_featured: false,
    is_published: true,
    is_microsite_enabled: false,
    microsite_branding: {
      logo_url: "",
      primary_color: "#232A22",
      accent_color: "#5A6B4B",
      background_color: "#FCFBF7",
      text_color: "#1E231D",
      show_onr_attribution: true,
      attribution_text: "Promoted by One Nine Rezo",
    },
  },
  {
    id: "11111111-1111-4111-8111-111111111104",
    slug: "vasavi-enclave",
    name: "Vasavi Enclave",
    category: "Residential Developments",
    status_label: "4 Homes Available",
    relationship_type: "onr_promoted",
    relationship_disclosure:
      "Promoter details, title documents, and approvals available for review on request.",
    developer_name: "One Nine Rezo Private Limited",
    developer_details: {
      approvals_disclosure:
        "Promoter details, title documents, and approvals available for review on request.",
      price_line: "2 BHK from ₹80 Lakhs",
      availability: "4 homes available",
    },
    location: "Pragathi Nagar, Kukatpally, Hyderabad",
    short_description:
      "Exclusive 1,250 sft 2 BHK homes in Pragathi Nagar, Kukatpally. The final 4 homes are available, from ₹80 Lakhs.",
    full_description:
      "Vasavi Enclave is a boutique development of exclusive 2 BHK homes of 1,250 sft each in Pragathi Nagar, Kukatpally. The final 4 homes are available, from ₹80 Lakhs.",
    hero_config: {
      headline: "Vasavi Enclave",
      subheadline: "The final 4 exclusive 2 BHK homes in Pragathi Nagar.",
      image: "/images/residences-elevation.svg",
    },
    sections: [
      {
        id: "va-enq",
        type: "enquiry_form",
        title: "Discuss Vasavi Enclave",
        subtitle: "Availability and plans on request.",
        enquiryCategory: "project",
      },
    ],
    highlights: ["Final 4 homes available", "1,250 sft 2 BHK", "₹80 Lakhs onwards"],
    amenities: [],
    specifications: [
      { label: "Available", value: "4 homes · 2 BHK" },
      { label: "Size", value: "1,250 sft" },
      { label: "From", value: "₹80 Lakhs" },
    ],
    location_advantages: ["Pragathi Nagar, Kukatpally"],
    floor_plans: [],
    brochures: [],
    gallery: [{ url: "/images/residences-elevation.svg", alt: "Vasavi Enclave elevation" }],
    videos: [],
    contact_details: { phone: "+91 95819 19198", email: "info@oneninerezo.com" },
    is_featured: false,
    is_published: true,
    is_microsite_enabled: false,
    microsite_branding: {
      logo_url: "",
      primary_color: "#232A22",
      accent_color: "#5A6B4B",
      background_color: "#FCFBF7",
      text_color: "#1E231D",
      show_onr_attribution: true,
      attribution_text: "Promoted by One Nine Rezo",
    },
  },
];

export const DEFAULT_DOMAINS: DomainMapping[] = [];
