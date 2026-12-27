import { PRIVACY_SECTIONS, TERMS_SECTIONS, DISCLAIMER_SECTIONS } from "@/lib/content/legal";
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
      "A Hyderabad developer and promoter of weekend cottage estates and residential projects.",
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
      "One Nine Rezo is a Hyderabad developer. Flagship: Nandana, a 60-acre gated cottage estate near Shadnagar.",
    og_image: "/projects/nandana/hero.jpg",
  },
};

const section = (
  key: string,
  type: string,
  order: number,
  data: Partial<HomepageSection>
): HomepageSection => ({
  id: `sec-${key}`,
  section_key: key,
  section_type: type,
  title: "",
  subtitle: "",
  content: {},
  media_url: "",
  mobile_media_url: "",
  video_url: "",
  overlay_opacity: 0,
  cta_primary_label: "",
  cta_primary_href: "",
  cta_secondary_label: "",
  cta_secondary_href: "",
  sort_order: order,
  is_visible: true,
  is_published: true,
  ...data,
});

export const DEFAULT_HOMEPAGE_SECTIONS: HomepageSection[] = [
  section("hero", "hero", 1, {
    title: "Weekend cottages near Shadnagar. Homes in Hyderabad.",
    subtitle:
      "One Nine Rezo is a Hyderabad developer. Our flagship is Nandana, a 60-acre gated cottage estate. Ten of our residential projects are delivered and sold out.",
    content: { eyebrow: "", showcase: { name: "Nandana", line: "Artist's impression of a Nandana cottage", href: "/projects/nandana" } },
    media_url: "/projects/nandana/hero.jpg",
    mobile_media_url: "/projects/nandana/hero.jpg",
    cta_primary_label: "See Nandana",
    cta_primary_href: "/projects/nandana",
    cta_secondary_label: "All developments",
    cta_secondary_href: "/projects",
  }),
  section("pillars", "credibility", 2, {
    title: "What we hold ourselves to",
    is_visible: false,
    content: {
      pillars: [
        { title: "Papers first", description: "Promoter details, title documents and approval status are open to you before you commit money." },
        { title: "Low density", description: "Native planting, water and open ground are drawn into a layout from the start." },
        { title: "Build quality", description: "Specifications are written down, and the work is supervised against them." },
        { title: "Written partnerships", description: "Co-investors and landowners get defined roles and documented terms." },
      ],
    },
  }),
  section("flagship", "flagship", 3, {
    title: "Nandana",
    subtitle:
      "A 60-acre gated cottage estate near Shadnagar. On a standard 1,000 sq. yd plot, about 200 sq. yd is cottage and 800 stays open.",
    content: {
      eyebrow: "Flagship Community · Executed & Presented by One Nine Rezo",
      facts: [
        { label: "Estate", value: "60 acres, 221 plots" },
        { label: "Plot", value: "1,000 sq. yd standard, 100 × 90 ft" },
        { label: "Planting", value: "1,585 avenue trees and a heritage banyan" },
        { label: "Clubhouse", value: "36,000 sq. ft, planned" },
        { label: "Land price", value: "From ₹12,499 per sq. yd (first 30 plots)" },
        { label: "Approvals", value: "TG-RERA and LP in process" },
      ],
    },
    media_url: "/projects/nandana/layout.jpg",
    cta_primary_label: "See Nandana",
    cta_primary_href: "/projects/nandana",
    cta_secondary_label: "Book a site preview",
    cta_secondary_href: "/projects/nandana#visit",
  }),
  section("signature", "signature_presentation", 4, {
    title: "Bollineni's MyCasa",
    subtitle:
      "391 Phase-1 triplex villas on 37.9 acres at Isnapur on NH-65, 8–10 minutes from ORR Exit 3.",
    content: {
      eyebrow: "Signature Presentation · Presented by One Nine Rezo",
      specs: [
        { label: "Villas", value: "391 G+2 triplex (Phase 1)" },
        { label: "Size", value: "2,925–3,420 sft on 167–200 sq. yd" },
        { label: "Clubhouse", value: "50,000 sft" },
        { label: "Construction", value: "Precast / Mivan" },
        { label: "Price", value: "₹2.30 Cr onwards" },
        { label: "Completion", value: "Jan 8, 2028" },
      ],
      rera: "TG-RERA: P01100009381",
      promoter: "Shangrila Infracon India Pvt. Ltd.",
      disclosure:
        "One Nine Rezo presents this development. It is not the promoter, developer or builder of Bollineni's MyCasa.",
    },
    media_url: "/projects/mycasa/street.jpg",
    cta_primary_label: "See MyCasa",
    cta_primary_href: "/projects/bollinenis-mycasa",
  }),
  section("portfolio", "portfolio_grid", 5, {
    title: "Other developments",
    subtitle: "Vajra Residences and Vasavi Enclave, and ten projects already delivered.",
    content: {
      upcoming: {
        title: "In preparation",
        body: "Further developments along the Kollur corridor and two self-developed estates of 30–40 acres. Details are published once they are formally ready.",
        cta: "Ask about these",
        href: "/#partnerships",
      },
    },
    cta_primary_label: "All developments",
    cta_primary_href: "/projects",
  }),
  section("approach", "approach_stages", 6, {
    title: "How we take on land",
    content: {
      stages: [
        { step: "01", title: "Look", description: "Walk the land and understand its setting and what it can carry." },
        { step: "02", title: "Check", description: "Examine title, feasibility and every requirement that applies." },
        { step: "03", title: "Plan", description: "Fix the layout, the approvals route and who does what." },
        { step: "04", title: "Deliver", description: "Build, hand over and stay reachable." },
      ],
    },
    cta_primary_label: "Our approach",
    cta_primary_href: "/approach",
  }),
  section("partnerships", "partnerships", 7, {
    title: "For investors and landowners",
    subtitle: "Two ways to take part in a One Nine Rezo development.",
    content: {
      investors: {
        eyebrow: "Co-investors",
        title: "HNIs and NRIs",
        body: "Project by project, on documented terms, with the title and approval position shared before any discussion of money.",
        points: [
          "A written brief for each project",
          "Defined roles for promoter and co-investor",
          "No assured returns",
        ],
        cta: "Request an investor brief",
      },
      landowners: {
        eyebrow: "Landowners",
        title: "Joint development (JD / JV)",
        body: "If you hold urban land or farmland in a growth corridor, we can review it and propose a joint development on written terms.",
        points: [
          "A preliminary land and title review",
          "Documented joint-development structure",
          "Low-density planning for farmland parcels",
        ],
        cta: "Request a JV brief",
      },
      disclaimer:
        "An enquiry is not an offer or a binding commitment. One Nine Rezo does not promise returns or appreciation.",
    },
    cta_primary_label: "Request an investor brief",
  }),
  section("stories", "client_stories", 8, {
    title: "Client stories",
    subtitle: "In their own words.",
    content: {
      // Add real client films here (or in /admin → Homepage). Each item:
      // { "title": "Name, Development", "video_url": "https://youtu.be/… or /media/clip.mp4", "poster": "/media/poster.jpg" }
      videos: [],
    },
  }),
  section("founder", "founder_message", 9, {
    title: "From the founder",
    subtitle:
      "Every development we put our name to starts the same way: a clear title, an honest plan, and a plain account of what we are and are not responsible for.",
    content: {
      founder_name: "Kranthi Kurapati",
      founder_role: "Founder & Director, One Nine Rezo Private Limited",
    },
    cta_primary_label: "About the company",
    cta_primary_href: "/about",
  }),
];

const page = (
  id: string,
  slug: string,
  title: string,
  headline: string,
  description: string,
  sections: PageData["sections"] = [],
  page_type: PageData["page_type"] = "corporate"
): PageData => ({
  id,
  slug,
  title,
  page_type,
  hero_config: { eyebrow: "", headline, description },
  sections,
  is_published: true,
  is_system_page: true,
});

export const DEFAULT_PAGES: PageData[] = [
  page(
    "page-about",
    "about",
    "About One Nine Rezo",
    "About One Nine Rezo",
    "A Hyderabad developer and promoter. We build residential projects, develop weekend cottage estates and work with co-investors and landowners.",
    [
      {
        id: "about-1",
        type: "text_image",
        title: "What we do",
        body: "Ten of our residential projects, across Mallampet, Bachupally and Shankarpally, are delivered and sold out.\n\nToday our own flagship is Nandana, a gated cottage estate near Shadnagar. We also present developments by other promoters, and each project page says plainly which of the two it is.",
        image: "/projects/delivered/one-nine-fortune-villas.jpg",
      },
      {
        id: "about-2",
        type: "founder_message",
        title: "Leadership",
        subtitle: "Kranthi Kurapati, Founder & Director",
        body: "Kranthi Kurapati founded One Nine Rezo Private Limited and leads the company as Founder & Director.",
      },
    ]
  ),
  page(
    "page-vision",
    "vision",
    "Our Vision",
    "Homes with ground around them",
    "Where we want our developments to go: fewer homes to the acre, more trees, and water that stays on the land.",
    [
      {
        id: "vision-1",
        type: "text_image",
        title: "What that looks like",
        body: "Tree-lined streets, gardens large enough to use, natural light and rainwater harvesting. Nandana is planned at about four cottages to the acre, with most of each plot left open.",
        image: "/projects/nandana/nature.jpg",
      },
    ]
  ),
  page(
    "page-approach",
    "approach",
    "Our Approach",
    "How we take on land",
    "Four steps, in this order, before and after we build.",
    [
      {
        id: "approach-1",
        type: "features",
        title: "",
        items: [
          "Look: walk the land and understand its setting and what it can carry.",
          "Check: examine title, feasibility and every requirement that applies.",
          "Plan: fix the layout, the approvals route and who does what.",
          "Deliver: build, hand over and stay reachable.",
        ],
      },
    ]
  ),
  page(
    "page-weekend-homes",
    "weekend-homes",
    "Weekend Homes",
    "A weekend cottage, on your own land",
    "Nandana is our cottage estate near Shadnagar: 60 acres, 221 plots, about four cottages to the acre.",
    [
      {
        id: "wh-1",
        type: "text_image",
        title: "Land first, cottage when you like",
        body: "You buy the plot. The cottage is optional, priced separately, and can be built to our design or by your own architect. The clubhouse, planting and roads are shared.",
        image: "/projects/nandana/layout.jpg",
      },
    ],
    "concept"
  ),
  page(
    "page-investors",
    "investors",
    "Investors & Capital Partners",
    "For co-investors",
    "Project-level conversations on documented terms. No assured returns."
  ),
  page(
    "page-landowners",
    "landowners",
    "Landowners & Development Partnerships",
    "For landowners",
    "Tell us where your land is and how large it is. We will review it and say whether a joint development makes sense."
  ),
  page(
    "page-contact",
    "contact",
    "Contact One Nine Rezo",
    "Contact us",
    "Call, write, or visit the Kondapur office."
  ),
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
    sections: PRIVACY_SECTIONS,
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
    sections: TERMS_SECTIONS,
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
    sections: DISCLAIMER_SECTIONS,
    is_published: true,
    is_system_page: true,
  },
];

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: "11111111-1111-4111-8111-111111111101",
    slug: "nandana",
    name: "Nandana",
    category: "Weekend Homes",
    status_label: "Flagship",
    relationship_type: "onr_developed",
    relationship_disclosure: `${NANDANA.operationsNote} ${NANDANA.approvalsDisclosure}`,
    developer_name: "One Nine Rezo Private Limited",
    developer_details: {
      approvals_disclosure: NANDANA.approvalsDisclosure,
      rera_number: "",
      price_line: "Plots from ₹12,499 per sq. yd",
    },
    location: NANDANA.locationLine,
    short_description:
      "A 60-acre gated cottage estate of 221 plots. On a 1,000 sq. yd plot, 200 is cottage and 800 stays open.",
    full_description: NANDANA.summary,
    hero_config: {
      headline: NANDANA.tagline,
      subheadline: NANDANA.secondaryTagline,
      image: "/projects/nandana/hero.jpg",
      video_url: "",
    },
    sections: [],
    highlights: ["60 acres, 221 plots", "1,000 sq. yd standard plot", "From ₹12,499 per sq. yd"],
    amenities: NANDANA.clubhouse.items,
    specifications: [
      { label: "Estate", value: "60 acres, walled" },
      { label: "Plots", value: "221" },
      { label: "Landscape", value: "Sumanjali Landscape Architects" },
    ],
    location_advantages: NANDANA.location.today.map((d) => `${d.place}: ${d.time}`),
    floor_plans: [],
    brochures: [],
    gallery: [
      { url: "/projects/nandana/hero.jpg", alt: "Nandana cottage, artist's impression" },
      { url: "/projects/nandana/layout.jpg", alt: "A 1,000 sq. yd plot seen from above" },
      { url: "/projects/nandana/nature.jpg", alt: "Shade under old trees" },
    ],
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
      primary_color: "#24547A",
      accent_color: "#78966B",
      background_color: "#FFFFFF",
      text_color: "#263746",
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
      primary_color: "#24547A",
      accent_color: "#78966B",
      background_color: "#FFFFFF",
      text_color: "#263746",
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
      image: "",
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
    gallery: [],
    videos: [],
    contact_details: { phone: "+91 95819 19198", email: "info@oneninerezo.com" },
    is_featured: false,
    is_published: true,
    is_microsite_enabled: false,
    microsite_branding: {
      logo_url: "",
      primary_color: "#24547A",
      accent_color: "#78966B",
      background_color: "#FFFFFF",
      text_color: "#263746",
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
      image: "",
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
    gallery: [],
    videos: [],
    contact_details: { phone: "+91 95819 19198", email: "info@oneninerezo.com" },
    is_featured: false,
    is_published: true,
    is_microsite_enabled: false,
    microsite_branding: {
      logo_url: "",
      primary_color: "#24547A",
      accent_color: "#78966B",
      background_color: "#FFFFFF",
      text_color: "#263746",
      show_onr_attribution: true,
      attribution_text: "Promoted by One Nine Rezo",
    },
  },
];

export const DEFAULT_DOMAINS: DomainMapping[] = [];
