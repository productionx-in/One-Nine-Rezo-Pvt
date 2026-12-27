/**
 * Nandana: the flagship landing page.
 * Figures come from the promoter's Phase 4 launch kit (December 2026).
 * Edit here (or move to the CMS) rather than inside components.
 */

export interface Figure {
  value: string;
  label: string;
}

export const NANDANA = {
  slug: "nandana",
  name: "Nandana",
  descriptor: "Weekend cottages near Shadnagar",
  tagline: "An extended home for the weekend.",
  secondaryTagline: "Stay Rooted in Nature. Relive the G(olden) Days.",
  locationLine: "Near Shadnagar, Hyderabad",
  operationsNote: "Executed and presented by One Nine Rezo Private Limited.",
  approvalsDisclosure:
    "TG-RERA and layout (LP) approvals are in process. We are taking expressions of interest and private previews.",
  independenceNote:
    "Nandana is an independent project. It is not affiliated with Heartfulness or Kanha Shanti Vanam, which are named only as neighbouring landmarks.",

  summary:
    "A 60-acre estate inside a compound wall, divided into 221 plots. A standard plot is 1,000 sq. yd. The cottage takes about a fifth of it and the rest stays open.",

  keyFigures: [
    { value: "60", label: "acres, walled" },
    { value: "221", label: "plots" },
    { value: "1,000", label: "sq. yd standard plot" },
    { value: "₹12,499", label: "per sq. yd, first 30 plots" },
  ] as Figure[],

  ratio: {
    headline: "Eighty per cent earth, twenty per cent cottage.",
    body: "On a 1,000 sq. yd plot the cottage takes about 200 sq. yd. The other 800 is yours for lawn, fruit trees, a plunge pool or a kitchen garden. About four cottages to the acre.",
    cottage: 200,
    open: 800,
    plotSizes: "Standard plots are 1,000 sq. yd (100 × 90 ft). Plots of 666.66 sq. yd and corner plots of 888 to 1,111 sq. yd are available on request.",
  },

  cottages: {
    headline: "The cottage",
    body: "The cottage is optional and priced separately from the land. Build it to our design now, or later with your own architect. Plans and costs are shared at the preview.",
    images: [
      { src: "/projects/nandana/west-villa.jpg", alt: "Two-storey cottage with stone cladding and a single sloping roof" },
      { src: "/projects/nandana/east-villa.jpg", alt: "Two-storey cottage with a deep veranda and timber screen" },
      { src: "/projects/nandana/facade.jpg", alt: "Cottage front with a planted upper terrace" },
    ],
  },

  landscape: {
    headline: "1,585 trees before the first cottage.",
    body: "Avenue and median trees are planted at 6 to 10 ft. An existing heritage banyan is kept where it stands, and rainwater harvesting pits are built into the layout.",
    studio: "Landscape by Sumanjali Landscape Architects (est. 1991), led by Ar. Sandhya Sree and Ar. Mrudula Reddy, whose work includes Lotus Pond, Krishna Kanth Park and Organo Antharam.",
    rows: [
      { value: "110", label: "Kadamba trees along the entry boulevard" },
      { value: "100", label: "tropical trees on the median" },
      { value: "1,375", label: "trees across seven themed lanes" },
      { value: "2,487", label: "shrubs at the entry" },
      { value: "50 ft", label: "tree-lined central avenue" },
      { value: "30 ft", label: "internal roads" },
    ] as Figure[],
  },

  clubhouse: {
    headline: "A 36,000 sq. ft clubhouse, planned as two cottages.",
    note: "Planned. The footprint is 200 × 180 ft.",
    items: [
      "Bio-swimming pool and a children's pool",
      "Garden Kitchen and open dining",
      "Open-air theatre",
      "Two pickleball courts",
      "Box cricket ground, 78 × 138 ft",
      "Basketball court",
      "Skating rink",
      "Indoor games room",
      "Guest stay rooms and a lounge",
    ],
  },

  pricing: {
    headline: "Price of the land",
    body: "The rate per square yard rises at each stage. All four stages are listed so you can see where you stand.",
    steps: [
      { stage: "First 30 plots", rate: "₹12,499", plot: "about ₹1.25 Cr" },
      { stage: "Standard launch", rate: "₹12,999", plot: "about ₹1.30 Cr" },
      { stage: "When clubhouse construction starts", rate: "₹14,000", plot: "₹1.40 Cr" },
      { stage: "When the clubhouse is ready", rate: "₹15,000", plot: "₹1.50 Cr" },
    ],
    note: "Plot cost only. The cottage, registration and taxes are extra. No rental income or appreciation is promised.",
  },

  visit: {
    headline: "Come and walk it.",
    body: "A preview takes about 90 minutes on site. You leave with a written quote, held for seven days. If you live abroad, we can walk you through on video over WhatsApp or Zoom.",
    slots: [
      "Saturday, 9:30 am",
      "Saturday, 4:00 pm",
      "Sunday, 9:30 am",
      "Live video walkthrough (NRI)",
    ],
  },

  location: {
    headline: "Getting there, and what is nearby",
    today: [
      { place: "Symbiosis University, Hyderabad", time: "10 min" },
      { place: "Shadnagar Government Hospital", time: "13 min" },
      { place: "Shadnagar town and home delivery", time: "13–20 min" },
      { place: "Kanha Shanti Vanam", time: "19 min" },
      { place: "Shadnagar railway station", time: "20 min" },
      { place: "Heartfulness International School", time: "22 min" },
      { place: "National Remote Sensing Centre (ISRO)", time: "29 min" },
      { place: "Kothur–Penjerla industrial area", time: "33 min" },
      { place: "Rajiv Gandhi International Airport", time: "51 min" },
    ],
    proposed: [
      { place: "Regional Ring Road", status: "Proposed" },
      { place: "Hyderabad–Bengaluru high-speed rail", status: "Planning stage" },
      { place: "Shamshabad bus terminal", status: "Under study" },
      { place: "Isha Yoga Center, Shabad", status: "Reported" },
    ],
    note: "Drive times are approximate and depend on traffic. Proposed and reported projects belong to other agencies and may change or not happen.",
  },
};
