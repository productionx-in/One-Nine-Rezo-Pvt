-- ==============================================================================
-- One Nine Rezo Private Limited — Daylight redesign + Nandana flagship
-- Migration: 004_nandana_daylight.sql
-- Run once in the Supabase SQL Editor AFTER 001-003. Safe to re-run.
--
-- What it does
--   1. Relabels the three project relationship roles (no "marketed by" wording).
--   2. Replaces global settings (palette, nav, footer/statutory data, contact desk).
--   3. Replaces the homepage sections with the new 9-section flow.
--   4. Removes the demo placeholder projects and publishes the real portfolio:
--      Nandana, Bollineni's MyCasa (Signature Presentation), Vajra Residences,
--      Vasavi Enclave.
-- ==============================================================================

-- 1. Relationship roles

UPDATE public.project_relationships SET label = 'Developed by One Nine Rezo', badge_text = 'Developed by One Nine Rezo', description = 'A development planned and delivered directly by One Nine Rezo Private Limited.' WHERE code = 'onr_developed';
UPDATE public.project_relationships SET label = 'Promoted by One Nine Rezo', badge_text = 'Promoted by One Nine Rezo', description = 'A development that One Nine Rezo Private Limited promotes. Promoter details, title documents and approvals are available for review on request.' WHERE code = 'onr_promoted';
UPDATE public.project_relationships SET label = 'Signature Presentation · Presented by One Nine Rezo', badge_text = 'Signature Presentation · Presented by One Nine Rezo', description = 'An independent development presented by One Nine Rezo. One Nine Rezo is not the promoter, developer or builder of this project.' WHERE code = 'third_party_marketed';

-- 2. Global settings
INSERT INTO public.global_settings (site_key, company_name, brand_motto, founder_name, logo_light_url, logo_dark_url, secondary_logo_url, favicon_url, brand_colors, typography, navigation, header_ctas, footer_config, contact_details, social_links, seo_defaults)
VALUES ('default', 'One Nine Rezo Private Limited', 'Building Confidence. Delivering Homes.', 'Kranthi Kurapati', '', '', '', '/favicon.svg',
  '{"primary_blue": "#8A7550", "deep_blue": "#232A22", "light_blue": "#EFEBE1", "pure_white": "#FCFBF7", "soft_bg": "#F5F1E8", "nature_green": "#5A6B4B", "light_green": "#E8ECDD", "dark_text": "#1E231D", "secondary_text": "#5B5F56"}'::jsonb, '{"heading_font": "Cormorant Garamond", "body_font": "Inter"}'::jsonb, '[{"label": "Vision", "href": "/vision"}, {"label": "Nandana", "href": "/projects/nandana"}, {"label": "Developments", "href": "/projects"}, {"label": "Partnerships", "href": "/#partnerships"}, {"label": "Contact", "href": "/contact"}]'::jsonb, '{"primary": {"label": "Discuss a Development", "href": "/#partnerships"}, "secondary": {"label": "", "href": ""}}'::jsonb, '{"description": "One Nine Rezo Private Limited is a Hyderabad developer and promoter of nature-first weekend homes, low-density ecological communities and vetted urban residences.", "copyright": "© 2026 One Nine Rezo Private Limited. All rights reserved.", "cin": "U68200TS2024PTC186711", "founder_title": "Founder & Director", "founder_legal_name": "Kurapati Kranti Kumar Raju", "disclaimer": "Images, plans and specifications are indicative and subject to approvals. Nothing on this website is an offer or contract. Signature Presentations are independent developments presented by One Nine Rezo; their promoters and registration details are shown on each project page."}'::jsonb, '{"office_label": "Kondapur HQ", "office_address": "Unit 109, Block-B, Asian Sun City, Behind AMB Mall, Kondapur, Hyderabad 500084", "phone": "+91 95819 19198", "email": "info@oneninerezo.com", "investor_email": "info@oneninerezo.com", "landowner_email": "info@oneninerezo.com"}'::jsonb, '{"linkedin": "", "instagram": "", "youtube": ""}'::jsonb, '{"title_suffix": " | One Nine Rezo", "default_description": "Building Confidence. Delivering Homes. One Nine Rezo develops nature-first farm-villa estates, weekend homes and vetted urban residences in Hyderabad. Flagship: Nandana, A Farm-Villa Estate near Shadnagar.", "og_image": "/images/hero-landscape.svg"}'::jsonb)
ON CONFLICT (site_key) DO UPDATE SET
  company_name = EXCLUDED.company_name, brand_motto = EXCLUDED.brand_motto, founder_name = EXCLUDED.founder_name,
  logo_light_url = EXCLUDED.logo_light_url, logo_dark_url = EXCLUDED.logo_dark_url, favicon_url = EXCLUDED.favicon_url,
  brand_colors = EXCLUDED.brand_colors, typography = EXCLUDED.typography, navigation = EXCLUDED.navigation,
  header_ctas = EXCLUDED.header_ctas, footer_config = EXCLUDED.footer_config, contact_details = EXCLUDED.contact_details,
  seo_defaults = EXCLUDED.seo_defaults, updated_at = now();

-- 3. Homepage sections (old keys removed; new keys inserted)
DELETE FROM public.homepage_sections;
INSERT INTO public.homepage_sections (section_key, section_type, title, subtitle, content, media_url, mobile_media_url, video_url, overlay_opacity, cta_primary_label, cta_primary_href, cta_secondary_label, cta_secondary_href, sort_order, is_visible, is_published) VALUES ('hero', 'hero', 'Building Confidence. Delivering Homes.', 'One Nine Rezo develops nature-first weekend homes and low-density ecological communities, alongside vetted urban residences, with clear title and plain disclosure at every step.', '{"eyebrow": "One Nine Rezo Private Limited · Hyderabad", "showcase": {"eyebrow": "Now presenting", "name": "Nandana", "descriptor": "A Farm-Villa Estate", "line": "Eadulapally, near Shadnagar · Every home, a garden.", "href": "/projects/nandana", "cta": "View Nandana", "facts": [{"value": "60", "label": "Acres"}, {"value": "218", "label": "Plots"}, {"value": "1,000", "label": "Sq. yd plots"}, {"value": "₹12,499", "label": "Per sq. yd"}]}}'::jsonb, '/images/hero-landscape.svg', '/images/hero-landscape.svg', '', 0, 'Explore Developments', '/projects', 'Partner With Us', '/#partnerships', 1, true, true);
INSERT INTO public.homepage_sections (section_key, section_type, title, subtitle, content, media_url, mobile_media_url, video_url, overlay_opacity, cta_primary_label, cta_primary_href, cta_secondary_label, cta_secondary_href, sort_order, is_visible, is_published) VALUES ('pillars', 'credibility', 'How we work', 'Four commitments behind every development we put our name to.', '{"pillars": [{"title": "Clear-Title Governance", "description": "Promoter details, title documents and approvals are open to review before any commitment is made."}, {"title": "Nature-First Planning", "description": "Low density, native planting, water and biodiversity designed into the layout from the first sketch."}, {"title": "Engineering Precision", "description": "Considered specifications and disciplined execution, from site works to the last finish."}, {"title": "Investor & JD/JV Ready", "description": "Structured, documented routes for co-investors and landowners to take part in a development."}]}'::jsonb, '', '', '', 0, '', '', '', '', 2, true, true);
INSERT INTO public.homepage_sections (section_key, section_type, title, subtitle, content, media_url, mobile_media_url, video_url, overlay_opacity, cta_primary_label, cta_primary_href, cta_secondary_label, cta_secondary_href, sort_order, is_visible, is_published) VALUES ('flagship', 'flagship', 'Every home, a garden.', 'Nandana is a 60-acre gated farm-villa estate near Shadnagar, planned around one idea: 200 sq. yd for the house and 800 sq. yd for everything else.', '{"eyebrow": "Flagship Development", "name": "Nandana", "descriptor": "A Farm-Villa Estate", "tagline": "Stay Rooted in Nature. Relive the G(olden) Days.", "facts": [{"label": "Location", "value": "Eadulapally, Nandigama Mandal, 7 km from Shadnagar off NH-44"}, {"label": "Estate", "value": "60 acres · 218 plots · about four to the acre"}, {"label": "Plots", "value": "1,000 sq. yd · 100 × 90 ft · East & West facing"}, {"label": "Landscape", "value": "Sumanjali Landscape Architects (est. 1991)"}, {"label": "Clubhouse", "value": "Planned 10,000 sq. ft with bio-swimming pool"}, {"label": "Pricing", "value": "From ₹12,499 per sq. yd · plot + villa from ~₹1.85 Cr"}], "house": 200, "garden": 800}'::jsonb, '/images/nandana-plan.svg', '', '', 0, 'Explore Nandana', '/projects/nandana', 'Request a Private Viewing', '/projects/nandana#enquire', 3, true, true);
INSERT INTO public.homepage_sections (section_key, section_type, title, subtitle, content, media_url, mobile_media_url, video_url, overlay_opacity, cta_primary_label, cta_primary_href, cta_secondary_label, cta_secondary_href, sort_order, is_visible, is_published) VALUES ('signature', 'signature_presentation', 'Bollineni''s MyCasa', '391 Phase-1 G+2 triplex villas on 37.9 acres at Isnapur, on NH-65, within 8–10 minutes of ORR Exit 3.', '{"eyebrow": "Signature Presentation · Presented by One Nine Rezo", "specs": [{"label": "Location", "value": "Isnapur, NH-65 · 8–10 mins from ORR Exit 3"}, {"label": "Land", "value": "37.9 acres"}, {"label": "Villas", "value": "391 G+2 triplex villas (Phase 1)"}, {"label": "Size", "value": "2,925–3,420 sft on 167–200 sq. yd plots"}, {"label": "Clubhouse", "value": "50,000 sft"}, {"label": "Construction", "value": "Precast / Mivan"}, {"label": "Pricing", "value": "₹2.30 Cr onwards"}, {"label": "Completion", "value": "Jan 8, 2028"}], "rera": "TG-RERA: P01100009381", "promoter": "Shangrila Infracon India Pvt. Ltd.", "disclosure": "One Nine Rezo presents this development. It is not the promoter, developer or builder of Bollineni''s MyCasa."}'::jsonb, '/images/mycasa-elevation.svg', '', '', 0, 'View the Presentation', '/projects/bollinenis-mycasa', '', '', 4, true, true);
INSERT INTO public.homepage_sections (section_key, section_type, title, subtitle, content, media_url, mobile_media_url, video_url, overlay_opacity, cta_primary_label, cta_primary_href, cta_secondary_label, cta_secondary_href, sort_order, is_visible, is_published) VALUES ('portfolio', 'portfolio_grid', 'Spaces Built to Endure.', 'Selected developments, each with our exact role stated plainly.', '{"upcoming": {"title": "Upcoming Developments", "body": "We are preparing further developments along the Kollur corridor and two self-developed 30–40 acre nature-first estates. Details are published only once formally ready.", "cta": "Discuss a Development", "href": "/#partnerships"}}'::jsonb, '', '', '', 0, 'All Developments', '/projects', '', '', 5, true, true);
INSERT INTO public.homepage_sections (section_key, section_type, title, subtitle, content, media_url, mobile_media_url, video_url, overlay_opacity, cta_primary_label, cta_primary_href, cta_secondary_label, cta_secondary_href, sort_order, is_visible, is_published) VALUES ('approach', 'approach_stages', 'Clarity in Every Step.', 'A disciplined method, from first look at the land to handover.', '{"stages": [{"step": "01", "title": "Identify", "description": "Understand the land, its setting and its development potential."}, {"step": "02", "title": "Evaluate", "description": "Examine title, feasibility and every relevant requirement."}, {"step": "03", "title": "Plan", "description": "Set a clear development approach and execution framework."}, {"step": "04", "title": "Deliver", "description": "Execute responsibly, with confidence for every buyer."}]}'::jsonb, '', '', '', 0, 'Our Approach', '/approach', '', '', 6, true, true);
INSERT INTO public.homepage_sections (section_key, section_type, title, subtitle, content, media_url, mobile_media_url, video_url, overlay_opacity, cta_primary_label, cta_primary_href, cta_secondary_label, cta_secondary_href, sort_order, is_visible, is_published) VALUES ('partnerships', 'partnerships', 'Capital & Land Partnerships', 'Two structured routes to take part in a One Nine Rezo development: as a private co-investor, or as a landowner.', '{"investors": {"eyebrow": "Private Co-Investors", "title": "HNIs & NRIs", "body": "Take part in carefully evaluated developments through documented structures, with project roles, title position and approvals shared openly.", "points": ["Project-level briefs with title and approvals position", "Defined roles for promoter and co-investor", "No assured returns; every discussion is subject to formal documentation"], "cta": "Request Investor / JV Brief"}, "landowners": {"eyebrow": "Landowners", "title": "Joint Development (JD / JV)", "body": "Bring land with development potential, whether urban parcels or farmland in growth corridors, and explore a joint development on clear, written terms.", "points": ["Preliminary land and title review", "Joint-development structures with documented terms", "Nature-first planning for farmland and weekend-home parcels"], "cta": "Request Investor / JV Brief"}, "disclaimer": "Submitting an enquiry is not an offer or a binding commitment. One Nine Rezo does not promise returns or appreciation."}'::jsonb, '', '', '', 0, 'Request Investor / JV Brief', '', '', '', 7, true, true);
INSERT INTO public.homepage_sections (section_key, section_type, title, subtitle, content, media_url, mobile_media_url, video_url, overlay_opacity, cta_primary_label, cta_primary_href, cta_secondary_label, cta_secondary_href, sort_order, is_visible, is_published) VALUES ('stories', 'client_stories', 'Client Stories', 'In their own words, on their own land.', '{"videos": [], "empty_note": "Films from our homebuyers will be published here."}'::jsonb, '', '', '', 0, '', '', '', '', 8, true, true);
INSERT INTO public.homepage_sections (section_key, section_type, title, subtitle, content, media_url, mobile_media_url, video_url, overlay_opacity, cta_primary_label, cta_primary_href, cta_secondary_label, cta_secondary_href, sort_order, is_visible, is_published) VALUES ('founder', 'founder_message', 'Confidence, delivered.', 'Every development we put our name to begins the same way: clear title, honest planning, and a plain account of what we are, and are not, responsible for.', '{"founder_name": "Kranthi Kurapati", "founder_role": "Founder & Director, One Nine Rezo Private Limited"}'::jsonb, '', '', '', 0, 'About One Nine Rezo', '/about', '', '', 9, true, true);

-- 4. Projects: remove demo placeholders, publish the real portfolio
DELETE FROM public.projects WHERE slug IN ('onr-urban-residences-concept','green-meadows-partnership','veranda-greens');
INSERT INTO public.projects (id, slug, name, category, status_label, relationship_type, relationship_disclosure, developer_name, developer_details, location, short_description, full_description, hero_config, sections, highlights, amenities, specifications, location_advantages, floor_plans, brochures, gallery, videos, contact_details, is_featured, is_published, is_microsite_enabled, microsite_branding) VALUES (
  '11111111-1111-4111-8111-111111111101', 'nandana', 'Nandana — A Farm-Villa Estate', 'Weekend Homes', 'Flagship', 'onr_promoted', 'End-to-end operations, execution and marketing by One Nine Rezo. Promoter details, title documents, and approvals available for review at the site office and on request.', 'One Nine Rezo Private Limited', '{"approvals_disclosure": "Promoter details, title documents, and approvals available for review at the site office and on request.", "rera_number": ""}'::jsonb, 'Eadulapally, Nandigama Mandal, Ranga Reddy · 7 km from Shadnagar', 'A 60-acre gated farm-villa estate of 218 plots, each 1,000 sq. yd: 200 for the house, 800 for everything else.', 'Nandana is a 60-acre gated community near Shadnagar with 218 standard 1,000 sq. yd plots, landscaped by Sumanjali Landscape Architects. Every home, a garden.', '{"headline": "Every home, a garden.", "subheadline": "Stay Rooted in Nature. Relive the G(olden) Days.", "image": "/images/hero-landscape.svg", "video_url": ""}'::jsonb, '[{"id": "n-enq", "type": "enquiry_form", "title": "Request a Private Viewing", "subtitle": "Write to One Nine Rezo''s desk for plots, villa plans and site visits.", "enquiryCategory": "project"}]'::jsonb, '["60 acres · 218 plots · perimeter wall complete", "1,000 sq. yd plots (100 × 90 ft), East & West facing", "From ₹12,499 per sq. yd · plot + villa from ~₹1.85 Cr"]'::jsonb, '["10,000 sq. ft clubhouse (planned)", "Bio-swimming pool", "Open-air theatre", "Tennis & pickleball", "Skating rink", "Celebration lawn"]'::jsonb, '[{"label": "Estate", "value": "60 acres, gated"}, {"label": "Plots", "value": "218 · standard 1,000 sq. yd"}, {"label": "Landscape", "value": "Sumanjali Landscape Architects"}]'::jsonb, '["Symbiosis University · 10 min", "Kanha Shanti Vanam · 19 min", "Heartfulness International School · 22 min", "NRSC · ISRO · 29 min", "Statue of Equality · 40 min", "RGIA Airport · 51 min", "Financial District / Gachibowli · 63 min"]'::jsonb, '[]'::jsonb, '[]'::jsonb, '[{"url": "/images/hero-landscape.svg", "alt": "Nandana farm-villa estate, daylight view"}]'::jsonb, '[]'::jsonb, '{"phone": "+91 95819 19198", "email": "info@oneninerezo.com"}'::jsonb, true, true, false, '{"logo_url": "", "primary_color": "#232A22", "accent_color": "#5A6B4B", "background_color": "#FCFBF7", "text_color": "#1E231D", "show_onr_attribution": true, "attribution_text": "Promoted by One Nine Rezo"}'::jsonb
)
ON CONFLICT (slug) DO UPDATE SET
  slug = EXCLUDED.slug,
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  status_label = EXCLUDED.status_label,
  relationship_type = EXCLUDED.relationship_type,
  relationship_disclosure = EXCLUDED.relationship_disclosure,
  developer_name = EXCLUDED.developer_name,
  developer_details = EXCLUDED.developer_details,
  location = EXCLUDED.location,
  short_description = EXCLUDED.short_description,
  full_description = EXCLUDED.full_description,
  hero_config = EXCLUDED.hero_config,
  sections = EXCLUDED.sections,
  highlights = EXCLUDED.highlights,
  amenities = EXCLUDED.amenities,
  specifications = EXCLUDED.specifications,
  location_advantages = EXCLUDED.location_advantages,
  floor_plans = EXCLUDED.floor_plans,
  brochures = EXCLUDED.brochures,
  gallery = EXCLUDED.gallery,
  videos = EXCLUDED.videos,
  contact_details = EXCLUDED.contact_details,
  is_featured = EXCLUDED.is_featured,
  is_published = EXCLUDED.is_published,
  is_microsite_enabled = EXCLUDED.is_microsite_enabled,
  microsite_branding = EXCLUDED.microsite_branding,
  updated_at = now();
INSERT INTO public.projects (id, slug, name, category, status_label, relationship_type, relationship_disclosure, developer_name, developer_details, location, short_description, full_description, hero_config, sections, highlights, amenities, specifications, location_advantages, floor_plans, brochures, gallery, videos, contact_details, is_featured, is_published, is_microsite_enabled, microsite_branding) VALUES (
  '11111111-1111-4111-8111-111111111102', 'bollinenis-mycasa', 'Bollineni''s MyCasa', 'Residential Developments', 'Signature Presentation', 'third_party_marketed', 'Signature Presentation · Presented by One Nine Rezo. Promoter: Shangrila Infracon India Pvt. Ltd. TG-RERA: P01100009381. One Nine Rezo is not the promoter, developer or builder of this project.', 'Shangrila Infracon India Pvt. Ltd.', '{"promoter": "Shangrila Infracon India Pvt. Ltd.", "rera_number": "P01100009381", "completion": "Jan 8, 2028"}'::jsonb, 'Isnapur, NH-65 · 8–10 mins from ORR Exit 3', '391 Phase-1 G+2 triplex villas on 37.9 acres, with a 50,000 sft clubhouse. From ₹2.30 Cr.', 'A gated villa community of 391 Phase-1 G+2 triplex villas (2,925–3,420 sft on 167–200 sq. yd plots) across 37.9 acres at Isnapur on NH-65, built with precast / Mivan technology and a 50,000 sft clubhouse.', '{"headline": "Bollineni''s MyCasa", "subheadline": "Signature Presentation · Presented by One Nine Rezo", "image": "/images/mycasa-elevation.svg"}'::jsonb, '[{"id": "m-stats", "type": "statistics", "title": "At a glance", "stats": [{"label": "Land", "value": "37.9 Acres"}, {"label": "Phase-1 Villas", "value": "391"}, {"label": "Clubhouse", "value": "50,000 sft"}, {"label": "From", "value": "₹2.30 Cr"}]}, {"id": "m-spec", "type": "specifications", "title": "Development details", "specs": [{"label": "Promoter", "value": "Shangrila Infracon India Pvt. Ltd."}, {"label": "TG-RERA", "value": "P01100009381"}, {"label": "Completion", "value": "Jan 8, 2028"}, {"label": "Villas", "value": "G+2 triplex villas"}, {"label": "Built-up", "value": "2,925–3,420 sft"}, {"label": "Plot sizes", "value": "167–200 sq. yd"}, {"label": "Construction", "value": "Precast / Mivan"}, {"label": "Location", "value": "Isnapur, NH-65 · 8–10 mins from ORR Exit 3"}]}, {"id": "m-enq", "type": "enquiry_form", "title": "Request a Private Viewing", "subtitle": "Presented by One Nine Rezo. Write to our desk to arrange a visit.", "enquiryCategory": "project"}]'::jsonb, '["37.9 acres · 391 G+2 triplex villas (Phase 1)", "2,925–3,420 sft on 167–200 sq. yd plots", "50,000 sft clubhouse · Precast / Mivan", "₹2.30 Cr onwards · TG-RERA P01100009381"]'::jsonb, '["50,000 sft clubhouse"]'::jsonb, '[{"label": "Promoter", "value": "Shangrila Infracon India Pvt. Ltd."}, {"label": "TG-RERA", "value": "P01100009381"}, {"label": "Completion", "value": "Jan 8, 2028"}]'::jsonb, '["Isnapur, on NH-65", "8–10 mins from ORR Exit 3"]'::jsonb, '[]'::jsonb, '[]'::jsonb, '[{"url": "/images/mycasa-elevation.svg", "alt": "Bollineni''s MyCasa villa elevation"}]'::jsonb, '[]'::jsonb, '{"phone": "+91 95819 19198", "email": "info@oneninerezo.com"}'::jsonb, true, true, false, '{"logo_url": "", "primary_color": "#232A22", "accent_color": "#5A6B4B", "background_color": "#FCFBF7", "text_color": "#1E231D", "show_onr_attribution": true, "attribution_text": "Signature Presentation · Presented by One Nine Rezo"}'::jsonb
)
ON CONFLICT (slug) DO UPDATE SET
  slug = EXCLUDED.slug,
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  status_label = EXCLUDED.status_label,
  relationship_type = EXCLUDED.relationship_type,
  relationship_disclosure = EXCLUDED.relationship_disclosure,
  developer_name = EXCLUDED.developer_name,
  developer_details = EXCLUDED.developer_details,
  location = EXCLUDED.location,
  short_description = EXCLUDED.short_description,
  full_description = EXCLUDED.full_description,
  hero_config = EXCLUDED.hero_config,
  sections = EXCLUDED.sections,
  highlights = EXCLUDED.highlights,
  amenities = EXCLUDED.amenities,
  specifications = EXCLUDED.specifications,
  location_advantages = EXCLUDED.location_advantages,
  floor_plans = EXCLUDED.floor_plans,
  brochures = EXCLUDED.brochures,
  gallery = EXCLUDED.gallery,
  videos = EXCLUDED.videos,
  contact_details = EXCLUDED.contact_details,
  is_featured = EXCLUDED.is_featured,
  is_published = EXCLUDED.is_published,
  is_microsite_enabled = EXCLUDED.is_microsite_enabled,
  microsite_branding = EXCLUDED.microsite_branding,
  updated_at = now();
INSERT INTO public.projects (id, slug, name, category, status_label, relationship_type, relationship_disclosure, developer_name, developer_details, location, short_description, full_description, hero_config, sections, highlights, amenities, specifications, location_advantages, floor_plans, brochures, gallery, videos, contact_details, is_featured, is_published, is_microsite_enabled, microsite_branding) VALUES (
  '11111111-1111-4111-8111-111111111103', 'vajra-residences', 'Vajra Residences', 'Residential Developments', 'Residences & Villas', 'onr_promoted', 'Promoter details, title documents, and approvals available for review on request.', 'One Nine Rezo Private Limited', '{"approvals_disclosure": "Promoter details, title documents, and approvals available for review on request."}'::jsonb, 'Near Mallampet ORR Exit, Hyderabad', '60–70 apartments near the Mallampet ORR Exit, with villas alongside.', 'Vajra Residences is a residential development of 60–70 apartments with villas, near the Mallampet ORR Exit. Plans, specifications and availability are shared on request.', '{"headline": "Vajra Residences", "subheadline": "Apartments and villas near Mallampet ORR Exit.", "image": "/images/residences-elevation.svg"}'::jsonb, '[{"id": "v-enq", "type": "enquiry_form", "title": "Discuss Vajra Residences", "subtitle": "Plans, specifications and availability on request.", "enquiryCategory": "project"}]'::jsonb, '["60–70 apartments", "Villas alongside", "Near Mallampet ORR Exit"]'::jsonb, '[]'::jsonb, '[{"label": "Homes", "value": "60–70 apartments + villas"}]'::jsonb, '["Near Mallampet ORR Exit"]'::jsonb, '[]'::jsonb, '[]'::jsonb, '[{"url": "/images/residences-elevation.svg", "alt": "Vajra Residences elevation"}]'::jsonb, '[]'::jsonb, '{"phone": "+91 95819 19198", "email": "info@oneninerezo.com"}'::jsonb, false, true, false, '{"logo_url": "", "primary_color": "#232A22", "accent_color": "#5A6B4B", "background_color": "#FCFBF7", "text_color": "#1E231D", "show_onr_attribution": true, "attribution_text": "Promoted by One Nine Rezo"}'::jsonb
)
ON CONFLICT (slug) DO UPDATE SET
  slug = EXCLUDED.slug,
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  status_label = EXCLUDED.status_label,
  relationship_type = EXCLUDED.relationship_type,
  relationship_disclosure = EXCLUDED.relationship_disclosure,
  developer_name = EXCLUDED.developer_name,
  developer_details = EXCLUDED.developer_details,
  location = EXCLUDED.location,
  short_description = EXCLUDED.short_description,
  full_description = EXCLUDED.full_description,
  hero_config = EXCLUDED.hero_config,
  sections = EXCLUDED.sections,
  highlights = EXCLUDED.highlights,
  amenities = EXCLUDED.amenities,
  specifications = EXCLUDED.specifications,
  location_advantages = EXCLUDED.location_advantages,
  floor_plans = EXCLUDED.floor_plans,
  brochures = EXCLUDED.brochures,
  gallery = EXCLUDED.gallery,
  videos = EXCLUDED.videos,
  contact_details = EXCLUDED.contact_details,
  is_featured = EXCLUDED.is_featured,
  is_published = EXCLUDED.is_published,
  is_microsite_enabled = EXCLUDED.is_microsite_enabled,
  microsite_branding = EXCLUDED.microsite_branding,
  updated_at = now();
INSERT INTO public.projects (id, slug, name, category, status_label, relationship_type, relationship_disclosure, developer_name, developer_details, location, short_description, full_description, hero_config, sections, highlights, amenities, specifications, location_advantages, floor_plans, brochures, gallery, videos, contact_details, is_featured, is_published, is_microsite_enabled, microsite_branding) VALUES (
  '11111111-1111-4111-8111-111111111104', 'vasavi-enclave', 'Vasavi Enclave', 'Residential Developments', 'Exclusive Residences', 'onr_promoted', 'Promoter details, title documents, and approvals available for review on request.', 'One Nine Rezo Private Limited', '{"approvals_disclosure": "Promoter details, title documents, and approvals available for review on request."}'::jsonb, 'Pragathi Nagar, Kukatpally, Hyderabad', 'Ten exclusive 1,250 sft 2 BHK homes in Pragathi Nagar, Kukatpally. ₹80 Lakhs onwards.', 'Vasavi Enclave offers ten exclusive 2 BHK homes of 1,250 sft each in Pragathi Nagar, Kukatpally, from ₹80 Lakhs.', '{"headline": "Vasavi Enclave", "subheadline": "Ten exclusive 2 BHK homes in Pragathi Nagar.", "image": "/images/residences-elevation.svg"}'::jsonb, '[{"id": "va-enq", "type": "enquiry_form", "title": "Discuss Vasavi Enclave", "subtitle": "Availability and plans on request.", "enquiryCategory": "project"}]'::jsonb, '["10 exclusive homes", "1,250 sft 2 BHK", "₹80 Lakhs onwards"]'::jsonb, '[]'::jsonb, '[{"label": "Homes", "value": "10 × 2 BHK"}, {"label": "Size", "value": "1,250 sft"}, {"label": "From", "value": "₹80 Lakhs"}]'::jsonb, '["Pragathi Nagar, Kukatpally"]'::jsonb, '[]'::jsonb, '[]'::jsonb, '[{"url": "/images/residences-elevation.svg", "alt": "Vasavi Enclave elevation"}]'::jsonb, '[]'::jsonb, '{"phone": "+91 95819 19198", "email": "info@oneninerezo.com"}'::jsonb, false, true, false, '{"logo_url": "", "primary_color": "#232A22", "accent_color": "#5A6B4B", "background_color": "#FCFBF7", "text_color": "#1E231D", "show_onr_attribution": true, "attribution_text": "Promoted by One Nine Rezo"}'::jsonb
)
ON CONFLICT (slug) DO UPDATE SET
  slug = EXCLUDED.slug,
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  status_label = EXCLUDED.status_label,
  relationship_type = EXCLUDED.relationship_type,
  relationship_disclosure = EXCLUDED.relationship_disclosure,
  developer_name = EXCLUDED.developer_name,
  developer_details = EXCLUDED.developer_details,
  location = EXCLUDED.location,
  short_description = EXCLUDED.short_description,
  full_description = EXCLUDED.full_description,
  hero_config = EXCLUDED.hero_config,
  sections = EXCLUDED.sections,
  highlights = EXCLUDED.highlights,
  amenities = EXCLUDED.amenities,
  specifications = EXCLUDED.specifications,
  location_advantages = EXCLUDED.location_advantages,
  floor_plans = EXCLUDED.floor_plans,
  brochures = EXCLUDED.brochures,
  gallery = EXCLUDED.gallery,
  videos = EXCLUDED.videos,
  contact_details = EXCLUDED.contact_details,
  is_featured = EXCLUDED.is_featured,
  is_published = EXCLUDED.is_published,
  is_microsite_enabled = EXCLUDED.is_microsite_enabled,
  microsite_branding = EXCLUDED.microsite_branding,
  updated_at = now();
