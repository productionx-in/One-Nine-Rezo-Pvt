-- ==============================================================================
-- One Nine Rezo Private Limited — Sample Demonstration Projects
-- Clearly marked as editable placeholders in CMS
-- Migration: 003_sample_projects.sql
-- ==============================================================================

INSERT INTO public.projects (
  id, slug, name, category, status_label, relationship_type, relationship_disclosure,
  developer_name, location, short_description, full_description,
  hero_config, sections, highlights, amenities, specifications, location_advantages,
  gallery, is_featured, is_published, is_microsite_enabled, microsite_branding
) VALUES
(
  '11111111-1111-4111-8111-111111111101',
  'onr-urban-residences-concept',
  'ONR Urban Residences (Concept Placeholder)',
  'Residential Developments',
  'Concept',
  'onr_developed',
  'Developed by One Nine Rezo Private Limited. Placeholder concept entry editable in CMS.',
  'One Nine Rezo Private Limited',
  'Hyderabad Growth Corridor (Placeholder)',
  'A boutique low-density residential concept focused on natural light, cross-ventilation, and calm architectural proportions.',
  'This placeholder entry demonstrates an ONR-developed residential project page. Replace with approved project details, master plans, and photography via the CMS.',
  '{"headline": "Boutique Urban Living, Thoughtfully Framed", "subheadline": "A calm residential concept designed around natural light and open courtyards.", "image": "/images/hero-architecture.svg"}'::jsonb,
  '[
    {"id": "s1", "type": "hero", "title": "Boutique Urban Living", "subtitle": "Placeholder concept — editable in CMS Page Builder", "image": "/images/hero-architecture.svg"},
    {"id": "s2", "type": "features", "title": "Architectural Focus", "items": ["Low-density planning", "Cross-ventilated residences", "Landscaped central courtyard", "Pedestrian-friendly internal pathways"]},
    {"id": "s3", "type": "enquiry_form", "title": "Register Your Interest", "subtitle": "Connect with our team for updates as planning progresses."}
  ]'::jsonb,
  '["Low-density boutique residential concept", "Natural light and cross-ventilation focus", "Editable in CMS Project Builder"]'::jsonb,
  '["Landscaped Courtyard", "Walking Paths", "24/7 Security Provision", "Rainwater Harvesting"]'::jsonb,
  '[{"label": "Role", "value": "ONR Developed"}, {"label": "Status", "value": "Concept / Planning"}]'::jsonb,
  '["Proximity to key Hyderabad employment hubs (placeholder)", "Green buffer surroundings (placeholder)"]'::jsonb,
  '[{"url": "/images/hero-architecture.svg", "alt": "Architectural placeholder"}, {"url": "/images/intro-courtyard.svg", "alt": "Courtyard placeholder"}]'::jsonb,
  true, true, false,
  '{"show_onr_attribution": true, "attribution_text": "Developed by One Nine Rezo Private Limited"}'::jsonb
),
(
  '11111111-1111-4111-8111-111111111102',
  'green-meadows-partnership',
  'Green Meadows (Partnership Placeholder)',
  'Farmland Communities',
  'Evaluation',
  'onr_promoted',
  'One Nine Rezo Private Limited serves as a documented development and promotion partner for this project.',
  'Joint Development Partnership (Placeholder)',
  'Outer Hyderabad Corridor (Placeholder)',
  'A regenerative farmland and green living concept explored in partnership with landowners.',
  'This placeholder demonstrates a project where One Nine Rezo holds an official development or promotion partnership role.',
  '{"headline": "Stewardship of Land & Green Living", "subheadline": "A collaborative development partnership focused on open landscapes.", "image": "/images/vision-landscape.svg"}'::jsonb,
  '[
    {"id": "p1", "type": "hero", "title": "Stewardship of Land", "subtitle": "ONR Development Partnership Placeholder", "image": "/images/vision-landscape.svg"},
    {"id": "p2", "type": "text_image", "title": "Partnership Framework", "body": "Structured collaboration between landowner and One Nine Rezo Private Limited with transparent governance.", "image": "/images/weekend-homes.svg"},
    {"id": "p3", "type": "enquiry_form", "title": "Request Information", "subtitle": "Enquire about this development partnership."}
  ]'::jsonb,
  '["Tree-lined avenues & native plantation", "Structured landowner partnership", "Transparent documentation"]'::jsonb,
  '["Native Tree Groves", "Walking Trails", "Community Pavilion"]'::jsonb,
  '[{"label": "Role", "value": "ONR Promoted / Development Partner"}, {"label": "Category", "value": "Farmland Communities"}]'::jsonb,
  '["Accessible via regional ring corridor (placeholder)"]'::jsonb,
  '[{"url": "/images/vision-landscape.svg", "alt": "Landscape placeholder"}]'::jsonb,
  true, true, false,
  '{"show_onr_attribution": true, "attribution_text": "A One Nine Rezo Development Partnership"}'::jsonb
),
(
  '11111111-1111-4111-8111-111111111103',
  'veranda-greens',
  'Veranda Greens (Third-Party Microsite Demo)',
  'Residential Developments',
  'Open for Enquiries',
  'third_party_marketed',
  'Veranda Greens is developed by an independent third-party developer (Horizon Estates Pvt. Ltd. — Placeholder). One Nine Rezo Private Limited acts solely as an authorised marketing partner and is not the developer or owner.',
  'Horizon Estates Pvt. Ltd. (Placeholder)',
  'West Hyderabad (Placeholder)',
  'An independent third-party residential enclave marketed by One Nine Rezo, featuring its own standalone microsite.',
  'This demonstration project showcases One Nine Rezo''s multi-tenant microsite architecture. When accessed via its mapped subdomain or custom domain, it renders with completely independent branding and explicit developer disclosure.',
  '{"headline": "Veranda Greens — Independent Living", "subheadline": "A standalone third-party residential community marketed through One Nine Rezo.", "image": "/images/weekend-homes.svg"}'::jsonb,
  '[
    {"id": "v1", "type": "hero", "title": "Veranda Greens", "subtitle": "Independent Residential Enclave — Third-Party Developer", "image": "/images/weekend-homes.svg"},
    {"id": "v2", "type": "features", "title": "Project Highlights", "items": ["Independent Developer Branding", "Dedicated Subdomain Microsite", "Direct Lead Attribution", "Clear Developer Disclosure"]},
    {"id": "v3", "type": "enquiry_form", "title": "Enquire About Veranda Greens", "subtitle": "Your enquiry is routed directly with microsite attribution."}
  ]'::jsonb,
  '["Independent branded microsite", "Explicit third-party developer disclosure", "Dedicated enquiry routing"]'::jsonb,
  '["Clubhouse", "Landscaped Park", "Children''s Play Area"]'::jsonb,
  '[{"label": "Developer", "value": "Horizon Estates Pvt. Ltd. (Placeholder)"}, {"label": "ONR Role", "value": "Marketing Partner Only"}]'::jsonb,
  '["West Hyderabad IT & Residential Corridor (placeholder)"]'::jsonb,
  '[{"url": "/images/weekend-homes.svg", "alt": "Veranda Greens placeholder"}]'::jsonb,
  true, true, true,
  '{
    "logo_url": "/images/logo-thirdparty-demo.svg",
    "primary_color": "#2D5A4C",
    "accent_color": "#8AA67A",
    "background_color": "#FAFBF9",
    "text_color": "#1F2D27",
    "show_onr_attribution": true,
    "attribution_text": "Marketing enquiries managed by One Nine Rezo"
  }'::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.domains (domain, domain_type, project_id, verification_status, ssl_status, is_primary)
VALUES (
  'veranda-greens.oneninerezo.com',
  'subdomain',
  '11111111-1111-4111-8111-111111111103',
  'verified',
  'active',
  true
) ON CONFLICT (domain) DO NOTHING;
