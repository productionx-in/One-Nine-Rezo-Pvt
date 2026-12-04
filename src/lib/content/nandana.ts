/**
 * Nandana — A Farm-Villa Estate.
 * Verified facts for the flagship landing page. Pricing, distances and plan
 * areas are published exactly as supplied by the promoter; edit here (or move
 * to the CMS) rather than inside components.
 */

export interface NandanaFact {
  value: string;
  label: string;
}

export interface VillaPlan {
  id: string;
  tab: string;
  name: string;
  tagline: string;
  image: string;
  total: string;
  breakdown?: string;
  highlights: string[];
  note?: string;
}

export interface PriceStep {
  step: string;
  label: string;
  price: string;
  unit: string;
  note: string;
  emphasis?: boolean;
}

export const NANDANA = {
  slug: "nandana",
  name: "Nandana",
  descriptor: "A Farm-Villa Estate",
  tagline: "Every home, a garden.",
  secondaryTagline: "Stay Rooted in Nature. Relive the G(olden) Days.",
  locationLine: "Eadulapally, Nandigama Mandal, Ranga Reddy District",
  locationShort: "Eadulapally · 7 km from Shadnagar, off NH-44",
  independenceNote:
    "Nandana is an independent project. It is not affiliated with Heartfulness or Kanha Shanti Vanam; they are listed only as neighbouring landmarks.",
  operationsNote: "Developed and executed by One Nine Rezo.",
  approvalsDisclosure:
    "Promoter details, title documents, and approvals available for review at the site office and on request.",

  heroFacts: [
    { value: "60", label: "Acres, gated" },
    { value: "218", label: "Plots" },
    { value: "1,000", label: "Sq. yd per plot" },
    { value: "₹12,499", label: "Per sq. yd, inaugural" },
  ] as NandanaFact[],

  scale: [
    { value: "60 Acres", label: "Gated community; perimeter compound wall complete" },
    { value: "218 Plots", label: "Roughly four plots to the acre" },
    { value: "1,000 sq. yd", label: "Standard plot · 100 × 90 ft · East & West facing" },
    { value: "10,000 sq. ft", label: "Planned clubhouse within a 4,000 sq. yd amenities block" },
  ] as NandanaFact[],

  ratio: {
    headline: "200 for the house. 800 for everything else.",
    body: "Each villa occupies about 200 sq. yd of a 1,000 sq. yd plot. The remaining 800 sq. yd stays yours: private lawn, fruit trees, a plunge pool or a working garden. Build now with Nandana's own designs, or build later with your own architect.",
    house: 200,
    garden: 800,
  },

  landscape: {
    studio: "Sumanjali Landscape Architects",
    est: "Est. 1991",
    leads: "Led by Ar. Sandhya Sree & Ar. Mrudula Reddy",
    known: "Known in Hyderabad for Lotus Pond, Krishna Kanth Park, and Organo Antharam / Organo Aloor.",
    features: [
      { value: "60 ft", label: "Approach road" },
      { value: "50 ft", label: "Tree-shaded central boulevard" },
      { value: "30 ft", label: "Internal lanes" },
      { value: "Pond", label: "With pavilion" },
    ] as NandanaFact[],
    biodiversity: "Wildlife-friendly biodiversity pockets are planned into the layout.",
  },

  clubhouse: {
    headline: "A 10,000 sq. ft clubhouse, planned around the garden.",
    note: "Planned. Sits within a 4,000 sq. yd amenities block.",
    items: [
      { title: "Bio-Swimming Pool", body: "Cleaned naturally by plants rather than chemicals." },
      { title: "Open-Air Theatre", body: "Evening screenings under the trees." },
      { title: "Tennis & Pickleball", body: "Dedicated courts within the amenities block." },
      { title: "Skating Rink", body: "A flat, shaded rink for children and adults." },
      { title: "Celebration Lawn", body: "Open lawn for gatherings and festivals." },
    ],
  },

  plans: [
    {
      id: "east",
      tab: "East-Facing 3BHK",
      name: "Facing the Sunrise",
      tagline: "East-facing 3BHK farm villa",
      image: "/projects/nandana/east-villa.jpg",
      total: "2,186.9 sq. ft",
      breakdown: "1,350.3 ground floor + 836.6 first floor",
      highlights: [
        "3 bedrooms",
        "Family lounge",
        "Deep veranda",
        "312 sq. ft terrace",
        "3-car parking",
      ],
    },
    {
      id: "west",
      tab: "West-Facing 3BHK",
      name: "Clean Lines, Stone & Timber",
      tagline: "West-facing 3BHK farm villa",
      image: "/projects/nandana/west-villa.jpg",
      total: "2,194.5 sq. ft",
      breakdown: "1,361.0 ground floor + 833.5 first floor",
      highlights: [
        "Ground-floor guest room",
        "Single sloping roof",
        "Natural stone cladding",
        "Covered carport",
      ],
    },
    {
      id: "canopy",
      tab: "The Canopy House",
      name: "The Canopy House",
      tagline: "Optional upgrade on the same 1,000 sq. yd plot",
      image: "/projects/nandana/canopy-house.jpg",
      total: "~3,000 sq. ft",
      highlights: ["Larger villa on the same plot", "Plan and cost on request"],
      note: "Plan and cost shared on request.",
    },
  ] as VillaPlan[],

  pricing: {
    headline: "Transparent, milestone-linked pricing.",
    body: "The rate per square yard steps up as the estate reaches published milestones. Early steps are priced lower; the schedule is shown in full so every buyer can see where they sit.",
    steps: [
      {
        step: "01",
        label: "Inaugural · first 30 plots",
        price: "₹12,499",
        unit: "per sq. yd",
        note: "About ₹1.25 Cr per 1,000 sq. yd plot",
        emphasis: true,
      },
      {
        step: "02",
        label: "Standard launch",
        price: "₹12,999",
        unit: "per sq. yd",
        note: "Once the inaugural plots are allotted",
      },
      {
        step: "03",
        label: "Clubhouse construction starts",
        price: "₹14,000",
        unit: "per sq. yd",
        note: "Milestone-linked",
      },
      {
        step: "04",
        label: "Clubhouse ready",
        price: "₹15,000",
        unit: "per sq. yd",
        note: "Milestone-linked",
      },
    ] as PriceStep[],
    villa: {
      label: "Plot + 3BHK Villa",
      price: "From ~₹1.85 Cr",
      note: "Construction loans available. Registration and taxes extra.",
    },
  },

  location: {
    headline: "Quiet land, close to everything that matters.",
    body: "Eadulapally sits seven kilometres from Shadnagar, just off NH-44, with the city reachable in about an hour.",
    distances: [
      { place: "Symbiosis University", time: "10 min" },
      { place: "Kanha Shanti Vanam", time: "19 min" },
      { place: "Heartfulness International School", time: "22 min" },
      { place: "NRSC · ISRO", time: "29 min" },
      { place: "Statue of Equality", time: "40 min" },
      { place: "RGIA Airport", time: "51 min" },
      { place: "Financial District / Gachibowli", time: "63 min" },
    ],
  },
};
