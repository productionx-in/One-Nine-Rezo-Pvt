/**
 * Default legal copy for the three system pages. Everything here is editable
 * from the CMS (Pages → Privacy Policy / Terms / Disclaimer). Have counsel
 * review it before relying on it as final.
 */
const CO = "One Nine Rezo Private Limited";
const CONTACT =
  "One Nine Rezo Private Limited (CIN U68200TS2024PTC186711), Unit 109, Block-B, Asian Sun City, Behind AMB Mall, Kondapur, Hyderabad 500084. Email: info@oneninerezo.com. Phone: +91 95819 19198.";

type Block = { id: string; type: "custom_content"; title: string; body: string };
const b = (id: string, title: string, body: string): Block => ({ id, type: "custom_content", title, body });

export const PRIVACY_SECTIONS: Block[] = [
  b("pp-1", "Who we are", `${CO} ("One Nine Rezo", "we", "us") is a Hyderabad-based developer and promoter. This policy explains how we handle personal information collected through oneninerezo.com and our project pages.\n\n${CONTACT}`),
  b("pp-2", "What we collect", "When you submit an enquiry, request a private viewing, or download a brochure, we collect the details you give us: your name, phone number, email address (where asked), the project or inquiry type you selected, and any note or document you choose to add (for example, land details shared for a joint-development discussion).\n\nWe also record the page you submitted from and a one-way hashed form of your IP address, used only to detect spam and abuse. We do not ask for payment card details or government ID numbers on this website."),
  b("pp-3", "How we use it", "We use your details to respond to your request, arrange site visits, share brochures and project information you asked for, and keep a record of our conversation. We may contact you by phone, WhatsApp or email about that request. We do not sell your information, and we do not share it with third parties for their own marketing."),
  b("pp-4", "Who can see it", "Access is limited to One Nine Rezo team members who handle enquiries. Our website and database are run on cloud infrastructure providers who process data on our behalf under their own security commitments. Where a project is presented by us but promoted by another entity, we may share your enquiry with that promoter only to arrange your visit, and only when you have asked about that project. We may disclose information where the law requires it."),
  b("pp-5", "Cookies and analytics", "This website uses only the cookies needed to keep the site and the team login working. If we add analytics or advertising tools in future, we will update this policy and, where required, ask for your consent."),
  b("pp-6", "How long we keep it", "We keep enquiry records for as long as needed to follow up and to meet legal and accounting obligations, and delete or anonymise them when they are no longer required."),
  b("pp-7", "Security", "We use access controls, encrypted connections and role-based permissions to protect the information we hold. No system is perfectly secure, so please avoid sending sensitive documents unless we have asked for them."),
  b("pp-8", "Your choices and rights", "Under India's Digital Personal Data Protection Act, 2023, you may ask us to confirm what personal data we hold about you, correct it, erase it, or stop contacting you. Write to info@oneninerezo.com from the email address or number you used, and we will act on your request within a reasonable time."),
  b("pp-9", "Children", "This website is intended for adults and is not directed at children."),
  b("pp-10", "Changes and contact", `We may update this policy from time to time; the current version is always on this page. Questions or requests: ${CONTACT}`),
];

export const TERMS_SECTIONS: Block[] = [
  b("tc-1", "Using this website", `These terms apply to your use of oneninerezo.com and the project pages operated by ${CO}. By using the website you agree to them. If you do not agree, please do not use the site.`),
  b("tc-2", "Information, not an offer", "Everything on this website, including text, prices, plans, specifications, images, videos and walkthroughs, is provided for general information. It is indicative, may change without notice, and does not constitute an offer, invitation, contract or commitment of any kind. A sale is concluded only through a written agreement signed by both parties after you have reviewed the title documents and approvals."),
  b("tc-3", "Prices and availability", "Prices, launch rates, availability and timelines shown on the website can change. Please confirm current details with our team before making any decision. Taxes, registration charges and other statutory costs are extra unless stated otherwise."),
  b("tc-4", "Roles of One Nine Rezo", "Each project page states our exact role. Where a project is marked as a Signature Presentation, it is an independent development presented by One Nine Rezo; its promoter, registration and approval details are shown on that project's page, and One Nine Rezo is not its promoter, developer or builder."),
  b("tc-5", "Images and visuals", "Architectural renders, illustrations and photographs are artistic impressions. Actual construction, finishes, landscaping and surroundings may differ."),
  b("tc-6", "Your submissions", "You confirm that the details you submit through our forms are accurate and that you are entitled to share them. Please do not submit unlawful, misleading or abusive content. We may decline or remove any submission."),
  b("tc-7", "Intellectual property", `The website's content, name, logos and design belong to ${CO} or its licensors. You may view and share pages for personal, non-commercial use, but may not copy, modify or republish content for commercial purposes without our written permission. Names and marks of other developers belong to their respective owners.`),
  b("tc-8", "Third-party links", "The website may link to third-party sites such as maps or social platforms. We do not control them and are not responsible for their content or policies."),
  b("tc-9", "Limitation of liability", "To the fullest extent permitted by law, we are not liable for any loss arising from your reliance on information on this website, or from interruptions or errors in the site. Nothing in these terms limits liability that cannot be limited by law."),
  b("tc-10", "Governing law", "These terms are governed by the laws of India. Courts at Hyderabad, Telangana, have exclusive jurisdiction over any dispute arising from the use of this website."),
  b("tc-11", "Contact", CONTACT),
];

export const DISCLAIMER_SECTIONS: Block[] = [
  b("disc-1", "General", "The information on this website is for general guidance only. Images, plans, layouts, specifications, amenities and distances are indicative, subject to approvals and revision, and do not form part of any offer or contract. Drive times are approximate and depend on traffic."),
  b("disc-2", "Signature Presentations", "Where we present a development promoted by another entity (for example, Bollineni's MyCasa, promoted by Shangrila Infracon India Pvt. Ltd.), that development is independent of One Nine Rezo. Its promoter, registration number and approvals are stated on its project page, and all binding commitments are those of the promoter."),
  b("disc-3", "Regulatory information", "Registration numbers and approvals, where available, are displayed on the relevant project page. Please verify project registration with the Telangana State Real Estate Regulatory Authority (TG-RERA) and review title documents before booking."),
  b("disc-4", "Third-party institutions", "Names of institutions, landmarks and neighbouring developments are used only to describe location. One Nine Rezo is not affiliated with them unless stated, and their names do not imply endorsement."),
  b("disc-5", "Government and infrastructure projects", "Mentions of existing or proposed roads, transit and public infrastructure belong to the relevant government agencies. Their scope and timelines may change and are outside our control."),
  b("disc-6", "Contact", CONTACT),
];
