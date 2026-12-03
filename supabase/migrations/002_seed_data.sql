-- ==============================================================================
-- One Nine Rezo Private Limited — Seed Data
-- Migration: 002_seed_data.sql
-- ==============================================================================

-- 1. Role Permissions
INSERT INTO public.role_permissions (role, permission) VALUES
  -- Super Admin: full access
  ('super_admin', 'content.edit'),
  ('super_admin', 'content.publish'),
  ('super_admin', 'projects.create'),
  ('super_admin', 'projects.edit'),
  ('super_admin', 'projects.publish'),
  ('super_admin', 'projects.delete'),
  ('super_admin', 'media.upload'),
  ('super_admin', 'media.delete'),
  ('super_admin', 'enquiries.view'),
  ('super_admin', 'enquiries.manage'),
  ('super_admin', 'enquiries.export'),
  ('super_admin', 'domains.manage'),
  ('super_admin', 'seo.manage'),
  ('super_admin', 'settings.manage'),
  ('super_admin', 'users.manage'),
  ('super_admin', 'audit.view'),
  -- Administrator
  ('administrator', 'content.edit'),
  ('administrator', 'content.publish'),
  ('administrator', 'projects.create'),
  ('administrator', 'projects.edit'),
  ('administrator', 'projects.publish'),
  ('administrator', 'projects.delete'),
  ('administrator', 'media.upload'),
  ('administrator', 'media.delete'),
  ('administrator', 'enquiries.view'),
  ('administrator', 'enquiries.manage'),
  ('administrator', 'enquiries.export'),
  ('administrator', 'domains.manage'),
  ('administrator', 'seo.manage'),
  ('administrator', 'settings.manage'),
  ('administrator', 'audit.view'),
  -- Content Editor
  ('content_editor', 'content.edit'),
  ('content_editor', 'content.publish'),
  ('content_editor', 'projects.edit'),
  ('content_editor', 'media.upload'),
  ('content_editor', 'seo.manage'),
  -- Project Manager
  ('project_manager', 'projects.create'),
  ('project_manager', 'projects.edit'),
  ('project_manager', 'projects.publish'),
  ('project_manager', 'media.upload'),
  ('project_manager', 'domains.manage'),
  ('project_manager', 'enquiries.view'),
  ('project_manager', 'seo.manage'),
  -- Lead Manager
  ('lead_manager', 'enquiries.view'),
  ('lead_manager', 'enquiries.manage'),
  ('lead_manager', 'enquiries.export')
ON CONFLICT (role, permission) DO NOTHING;

-- 2. Project Relationships
INSERT INTO public.project_relationships (code, label, badge_text, description) VALUES
  (
    'onr_developed',
    'ONR Developed',
    'Developed by One Nine Rezo',
    'A residential or land development envisioned, planned, and developed directly by One Nine Rezo Private Limited.'
  ),
  (
    'onr_promoted',
    'ONR Promoted / Development Partner',
    'ONR Development Partnership',
    'A project where One Nine Rezo Private Limited holds an officially documented development, promotion, or joint-development role.'
  ),
  (
    'third_party_marketed',
    'Third-Party Project Marketed by ONR',
    'Marketed by One Nine Rezo',
    'An independent third-party development marketed or sold by One Nine Rezo. One Nine Rezo is not the developer or owner of this project.'
  )
ON CONFLICT (code) DO UPDATE SET
  label = EXCLUDED.label,
  badge_text = EXCLUDED.badge_text,
  description = EXCLUDED.description;

-- 3. Global Settings
INSERT INTO public.global_settings (
  site_key,
  company_name,
  brand_motto,
  founder_name,
  logo_light_url,
  logo_dark_url,
  navigation,
  header_ctas,
  footer_config,
  contact_details,
  social_links,
  seo_defaults
) VALUES (
  'default',
  'One Nine Rezo Private Limited',
  'Building Confidence. Delivering Homes.',
  'Kurapati Kranti Kumar Raju',
  '/images/logo-onr-light.svg',
  '/images/logo-onr-dark.svg',
  '[
    {"label": "Home", "href": "/"},
    {"label": "About Us", "href": "/about"},
    {"label": "Our Vision", "href": "/vision"},
    {"label": "Developments", "href": "/projects"},
    {"label": "Weekend Homes", "href": "/weekend-homes"},
    {"label": "Partnerships", "href": "/landowners"},
    {"label": "Contact", "href": "/contact"}
  ]'::jsonb,
  '{
    "primary": {"label": "Discuss a Development", "href": "/landowners"},
    "secondary": {"label": "Explore Projects", "href": "/projects"}
  }'::jsonb,
  '{
    "description": "One Nine Rezo Private Limited is a Hyderabad-based real estate developer and promoter focused on thoughtful residential spaces, greener weekend living, and transparent development partnerships.",
    "copyright": "© 2026 One Nine Rezo Private Limited. All rights reserved."
  }'::jsonb,
  '{
    "office_address": "[Editable in CMS: Registered Office Address, Hyderabad, Telangana]",
    "phone": "[Editable in CMS: +91 XXXXX XXXXX]",
    "email": "[Editable in CMS: enquiries@oneninerezo.com]",
    "investor_email": "[Editable in CMS: investors@oneninerezo.com]",
    "landowner_email": "[Editable in CMS: partnerships@oneninerezo.com]"
  }'::jsonb,
  '{
    "linkedin": "",
    "instagram": "",
    "youtube": ""
  }'::jsonb,
  '{
    "title_suffix": " | One Nine Rezo Private Limited",
    "default_description": "Building Confidence. Delivering Homes. Thoughtfully envisioned residential developments, greener weekend-home communities, and transparent real estate partnerships in Hyderabad.",
    "og_image": "/images/hero-architecture.svg"
  }'::jsonb
) ON CONFLICT (site_key) DO NOTHING;

-- 4. Homepage Sections (11 core editable content sections; Nav & Footer live in Global Settings)
INSERT INTO public.homepage_sections (
  section_key, section_type, title, subtitle, content, media_url, mobile_media_url,
  cta_primary_label, cta_primary_href, cta_secondary_label, cta_secondary_href, sort_order, is_visible, is_published
) VALUES
(
  'hero', 'hero',
  'Building Confidence. Delivering Homes.',
  'Thoughtfully envisioned developments, greener living environments and spaces designed around the way people want to live.',
  '{"eyebrow": "One Nine Rezo Private Limited • Hyderabad", "alignment": "left"}'::jsonb,
  '/images/hero-architecture.svg',
  '/images/hero-architecture.svg',
  'Explore Our Developments', '/projects',
  'Partner With Us', '/landowners',
  1, true, true
),
(
  'intro', 'text_image',
  'A Thoughtful Approach to Real Estate Development',
  'At One Nine Rezo, we believe that the quality of a development goes beyond the structures we create. It begins with the land, the vision behind it and the responsibility to deliver spaces people can trust.',
  '{
    "body_secondary": "Our focus is on identifying meaningful opportunities, approaching development with clarity and creating residential environments that offer lasting value.",
    "principles": [
      {"title": "Thoughtful Planning", "description": "Every parcel of land is studied for orientation, natural light, drainage, and long-term livability."},
      {"title": "Responsible Development", "description": "Balanced density, preserved greenery, and practical architectural execution."},
      {"title": "Confidence Through Transparency", "description": "Clear communication of project roles, documentation, and realistic timelines."}
    ]
  }'::jsonb,
  '/images/intro-courtyard.svg', '',
  'Discover One Nine Rezo', '/about',
  '', '',
  2, true, true
),
(
  'portfolio', 'portfolio_grid',
  'Spaces. Communities. Possibilities.',
  'Explore the different development concepts and residential opportunities associated with One Nine Rezo.',
  '{"categories": ["All", "Residential Developments", "Weekend Homes", "Farmland Communities", "Other Projects"]}'::jsonb,
  '', '',
  'Explore All Developments', '/projects',
  '', '',
  3, true, true
),
(
  'vision', 'vision_banner',
  'Building Beyond Today.',
  'We envision developments that bring together thoughtful architecture, responsible land use and a deeper connection with the natural environment.',
  '{
    "body_secondary": "Our ambition is to contribute to Hyderabad''s evolving residential landscape through spaces that are planned with purpose and built with a long-term perspective."
  }'::jsonb,
  '/images/vision-landscape.svg', '',
  'Explore Our Vision', '/vision',
  '', '',
  4, true, true
),
(
  'weekend_homes', 'weekend_homes',
  'A Different Way to Experience Home.',
  'An evolving vision of weekend living, where open landscapes, thoughtful spaces and a closer connection with nature create room to slow down and reconnect.',
  '{
    "badge": "Upcoming Concept",
    "note": "Concept details, location, and launch timelines are currently under evaluation and will be shared upon formal readiness."
  }'::jsonb,
  '/images/weekend-homes.svg', '',
  'Discover Weekend Homes', '/weekend-homes',
  'Register Your Interest', '/weekend-homes#register-interest',
  5, true, true
),
(
  'approach', 'approach_stages',
  'Clarity in Every Step.',
  'A structured, disciplined development methodology from initial land evaluation to final handover.',
  '{
    "stages": [
      {"step": "01", "title": "Identify", "description": "Understand the land, opportunity and development potential."},
      {"step": "02", "title": "Evaluate", "description": "Examine project fundamentals, feasibility and relevant requirements."},
      {"step": "03", "title": "Plan", "description": "Establish a clear development approach and execution framework."},
      {"step": "04", "title": "Deliver", "description": "Work towards responsible execution and customer confidence."}
    ]
  }'::jsonb,
  '', '',
  'Learn About Our Approach', '/approach',
  '', '',
  6, true, true
),
(
  'investors', 'investors_section',
  'Building Partnerships Around Opportunity.',
  'We welcome conversations with investors and strategic capital partners interested in exploring carefully evaluated real estate development opportunities across Hyderabad and its growth corridors.',
  '{
    "points": [
      {"title": "Opportunity Assessment", "description": "Structured evaluation of land fundamentals, corridor growth, and project viability."},
      {"title": "Transparent Discussions", "description": "Open sharing of project structure, roles, and execution frameworks."},
      {"title": "Long-Term Partnerships", "description": "Aligned capital relationships built on clarity rather than short-term speculation."}
    ],
    "disclaimer": "All discussions are exploratory and subject to formal documentation. One Nine Rezo does not make claims of guaranteed returns or assured appreciation."
  }'::jsonb,
  '', '',
  'Discuss Investment Opportunities', '/investors',
  '', '',
  7, true, true
),
(
  'landowners', 'landowners_section',
  'Have Land With Development Potential?',
  'We are open to engaging with landowners and strategic partners to explore residential development opportunities through structured and transparent discussions.',
  '{
    "disclaimer": "Submitting an enquiry does not constitute a binding agreement, offer, or development commitment."
  }'::jsonb,
  '', '',
  'Discuss a Development Partnership', '/landowners',
  '', '',
  8, true, true
),
(
  'why_onr', 'credibility',
  'Why One Nine Rezo',
  'Principles that guide every land assessment, design decision, and partnership conversation.',
  '{
    "pillars": [
      {"title": "Thoughtful Opportunity Assessment", "description": "Every project begins with a grounded study of location, connectivity, and end-user utility."},
      {"title": "Clear Communication", "description": "Straightforward disclosure of our role — whether developer, partner, or marketing representative."},
      {"title": "Structured Development Approach", "description": "Disciplined planning across feasibility, architecture, and execution milestones."},
      {"title": "Long-Term Perspective", "description": "Designing spaces and communities intended to age gracefully and retain enduring value."}
    ]
  }'::jsonb,
  '', '',
  '', '',
  '', '',
  9, true, true
),
(
  'founder', 'founder_message',
  'A Vision for What Comes Next.',
  'Real estate should inspire confidence long before construction begins — through honesty, thoughtful land stewardship, and spaces built for real human life.',
  '{
    "founder_name": "Kurapati Kranti Kumar Raju",
    "founder_role": "Founder & Managing Director",
    "bio": "[Editable in CMS: Founder biography placeholder — update with management-approved profile.]",
    "message": "[Editable in CMS: Personal message from Kurapati Kranti Kumar Raju on building One Nine Rezo Private Limited with integrity, architectural clarity, and a connection to greener living.]"
  }'::jsonb,
  '/images/founder-placeholder.svg', '',
  'Read About One Nine Rezo', '/about',
  '', '',
  10, true, true
),
(
  'final_cta', 'final_cta',
  'Let''s Build Something Meaningful.',
  'Whether you are exploring a residential opportunity, considering a development partnership or looking to invest in future possibilities, we welcome the conversation.',
  '{}'::jsonb,
  '/images/cta-greenery.svg', '',
  'Discuss a Project', '/landowners',
  'Contact One Nine Rezo', '/contact',
  11, true, true
)
ON CONFLICT (section_key) DO NOTHING;

-- 5. System Pages
INSERT INTO public.pages (slug, title, page_type, hero_config, sections, is_published, is_system_page) VALUES
(
  'about', 'About One Nine Rezo', 'corporate',
  '{"eyebrow": "About Us", "headline": "Building Confidence. Delivering Homes.", "description": "One Nine Rezo Private Limited is an emerging Hyderabad-based real estate developer and promoter focused on boutique urban residences, greener weekend-home communities, and transparent partnerships."}'::jsonb,
  '[{"id": "about-1", "type": "text_image", "title": "Who We Are", "body": "One Nine Rezo Private Limited was founded with a clear purpose: to approach real estate development with architectural thoughtfulness, transparent communication, and respect for the land. Rather than operating as a volume-driven brokerage, we focus on curated residential environments, regenerative farmland concepts, and structured joint-development partnerships.", "image": "/images/intro-courtyard.svg"}]'::jsonb,
  true, true
),
(
  'vision', 'Our Vision', 'corporate',
  '{"eyebrow": "Our Vision", "headline": "Building Beyond Today.", "description": "Thoughtful architecture, responsible land use, and a deeper connection with the natural environment."}'::jsonb,
  '[{"id": "vision-1", "type": "text_image", "title": "Nature-Connected Living", "body": "We believe contemporary residential spaces should not isolate people from nature. Our vision centres on tree-lined streets, breathable layouts, natural light, and serene outdoor living spaces across Hyderabad and its emerging green corridors.", "image": "/images/vision-landscape.svg"}]'::jsonb,
  true, true
),
(
  'approach', 'Our Approach', 'corporate',
  '{"eyebrow": "Our Approach", "headline": "Clarity in Every Step.", "description": "From identifying land potential to delivering spaces people trust, our process is built on diligence."}'::jsonb,
  '[{"id": "approach-1", "type": "approach_stages", "title": "Four-Stage Framework", "body": "1. Identify — Understand the land, opportunity and development potential.\n2. Evaluate — Examine project fundamentals, feasibility and relevant requirements.\n3. Plan — Establish a clear development approach and execution framework.\n4. Deliver — Work towards responsible execution and customer confidence."}]'::jsonb,
  true, true
),
(
  'weekend-homes', 'Weekend Homes', 'concept',
  '{"eyebrow": "Upcoming Concept", "headline": "A Different Way to Experience Home.", "description": "An evolving vision of weekend living, where open landscapes, thoughtful spaces and a closer connection with nature create room to slow down and reconnect."}'::jsonb,
  '[{"id": "wh-1", "type": "text_image", "title": "Greener Living, Unhurried Weekends", "body": "This upcoming concept reflects our interest in regenerative landscapes, contemporary countryside architecture, and quiet outdoor spaces. Specific project names, locations, extents, and launch schedules are not yet announced and remain subject to formal planning.", "image": "/images/weekend-homes.svg"}]'::jsonb,
  true, true
),
(
  'investors', 'Investors & Capital Partners', 'corporate',
  '{"eyebrow": "Capital Partnerships", "headline": "Building Partnerships Around Opportunity.", "description": "Structured real estate development conversations across Hyderabad and its growth corridors."}'::jsonb,
  '[]'::jsonb,
  true, true
),
(
  'landowners', 'Landowners & Development Partnerships', 'corporate',
  '{"eyebrow": "Land & Joint Development", "headline": "Have Land With Development Potential?", "description": "Explore residential development opportunities through structured and transparent discussions."}'::jsonb,
  '[]'::jsonb,
  true, true
),
(
  'contact', 'Contact One Nine Rezo', 'corporate',
  '{"eyebrow": "Get In Touch", "headline": "Start a Conversation.", "description": "Reach out to our team for residential enquiries, partnerships, or general information."}'::jsonb,
  '[]'::jsonb,
  true, true
),
(
  'privacy-policy', 'Privacy Policy', 'legal',
  '{"eyebrow": "Legal", "headline": "Privacy Policy", "description": "How One Nine Rezo Private Limited collects, uses, and safeguards your information."}'::jsonb,
  '[{"id": "pp-1", "type": "custom_content", "title": "Information Collection & Use", "body": "[Editable in CMS: Insert approved Privacy Policy text for One Nine Rezo Private Limited. Information submitted through enquiry forms is used solely to respond to your request and is never sold to third-party brokers.]"}]'::jsonb,
  true, true
),
(
  'terms-and-conditions', 'Terms and Conditions', 'legal',
  '{"eyebrow": "Legal", "headline": "Terms and Conditions", "description": "Terms governing the use of oneninerezo.com and associated project microsites."}'::jsonb,
  '[{"id": "tc-1", "type": "custom_content", "title": "Website Terms", "body": "[Editable in CMS: Insert approved Terms and Conditions for One Nine Rezo Private Limited.]"}]'::jsonb,
  true, true
),
(
  'disclaimer', 'Disclaimer', 'legal',
  '{"eyebrow": "Legal", "headline": "Disclaimer", "description": "Important disclosures regarding project information, visuals, and third-party developments."}'::jsonb,
  '[{"id": "disc-1", "type": "custom_content", "title": "General & Project Disclaimer", "body": "[Editable in CMS: All architectural illustrations, placeholder imagery, and concept descriptions on this website are for informational and illustrative purposes only and do not constitute an offer, contract, or guarantee. Third-party projects marketed by One Nine Rezo are developed by their respective independent developers, whose details are explicitly disclosed on each project page.]"}]'::jsonb,
  true, true
)
ON CONFLICT (slug) DO NOTHING;
