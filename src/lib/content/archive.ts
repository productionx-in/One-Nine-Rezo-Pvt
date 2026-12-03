/**
 * Delivered projects (all sold out). Shown only inside the small
 * "More developments" toggle so the page stays focused on what is available.
 * Facts are limited to name, place, type and size; confirm role / approvals
 * wording before adding anything further.
 */
export interface DeliveredProject {
  slug: string;
  name: string;
  area: string;
  type: string;
  size: string;
  image: string;
}

const img = (s: string) => `/projects/delivered/${s}.jpg`;

export const DELIVERED_PROJECTS: DeliveredProject[] = [
  { slug: "one-nine-fortune-villas", name: "One Nine Fortune Villas", area: "Shankarpally", type: "4 BHK triplex villas", size: "3,800 sq. ft", image: img("one-nine-fortune-villas") },
  { slug: "shatayu-heights", name: "Shatayu Heights", area: "Bachupally", type: "3 BHK apartments", size: "2,400 sq. ft", image: img("shatayu-heights") },
  { slug: "jaswik-residency", name: "Jaswik Residency", area: "Mallampet", type: "3 BHK apartments", size: "2,250 sq. ft", image: img("jaswik-residency") },
  { slug: "sahana-enclave", name: "Sahana Enclave", area: "Mallampet", type: "3 BHK apartments", size: "2,100 sq. ft", image: img("sahana-enclave") },
  { slug: "sahana-enclave-2", name: "Sahana Enclave II", area: "Mallampet", type: "3 BHK apartments", size: "1,950 sq. ft", image: img("sahana-enclave-2") },
  { slug: "sai-adhvika-residency", name: "Sai Adhvika Residency", area: "Shankarpally", type: "3 BHK apartments", size: "1,760 sq. ft", image: img("sai-adhvika-residency") },
  { slug: "sahana-residency", name: "Sahana Residency", area: "Mallampet", type: "2.5 BHK apartments", size: "1,680 sq. ft", image: img("sahana-residency") },
  { slug: "sai-residency", name: "Sai Residency", area: "Mallampet", type: "2 BHK apartments", size: "1,620 sq. ft", image: img("sai-residency") },
  { slug: "sai-residency-2", name: "Sai Residency II", area: "Mallampet", type: "2 BHK apartments", size: "1,450 sq. ft", image: img("sai-residency-2") },
  { slug: "navatha-residency", name: "Navatha Residency", area: "Mallampet", type: "2 BHK apartments", size: "1,320 sq. ft", image: img("navatha-residency") },
  { slug: "vajra-residences", name: "Vajra Residences", area: "Mallampet", type: "Apartments & villas", size: "60–70 homes", image: "/images/residences-elevation.svg" },
];
