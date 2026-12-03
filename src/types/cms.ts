export type UserRole =
  | "super_admin"
  | "administrator"
  | "content_editor"
  | "project_manager"
  | "lead_manager";

export type Permission =
  | "content.edit"
  | "content.publish"
  | "projects.create"
  | "projects.edit"
  | "projects.publish"
  | "projects.delete"
  | "media.upload"
  | "media.delete"
  | "enquiries.view"
  | "enquiries.manage"
  | "enquiries.export"
  | "domains.manage"
  | "seo.manage"
  | "settings.manage"
  | "users.manage"
  | "audit.view";

export type ProjectRelationshipType =
  | "onr_developed"
  | "onr_promoted"
  | "third_party_marketed";

export type EnquiryStatus =
  | "New"
  | "Contacted"
  | "Qualified"
  | "In Discussion"
  | "Converted"
  | "Closed"
  | "Not Relevant";

export type BlockType =
  | "hero"
  | "text_image"
  | "full_width_image"
  | "image_gallery"
  | "video"
  | "project_grid"
  | "features"
  | "amenities"
  | "specifications"
  | "location_map"
  | "testimonials"
  | "statistics"
  | "cta"
  | "enquiry_form"
  | "downloads"
  | "founder_message"
  | "custom_content";

export interface PageBlock {
  id: string;
  type: BlockType;
  title?: string;
  subtitle?: string;
  body?: string;
  image?: string;
  mobileImage?: string;
  videoUrl?: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  items?: string[];
  specs?: Array<{ label: string; value: string }>;
  images?: Array<{ url: string; alt: string; caption?: string }>;
  downloads?: Array<{ title: string; url: string; fileType?: string }>;
  stats?: Array<{ label: string; value: string }>;
  testimonials?: Array<{ quote: string; author: string; role?: string }>;
  mapEmbedUrl?: string;
  enquiryCategory?: string;
  isHidden?: boolean;
}

export interface BrandColors {
  primary_blue: string;
  deep_blue: string;
  light_blue: string;
  pure_white: string;
  soft_bg: string;
  nature_green: string;
  light_green: string;
  dark_text: string;
  secondary_text: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface GlobalSettings {
  id?: string;
  site_key: string;
  company_name: string;
  brand_motto: string;
  founder_name: string;
  logo_light_url: string;
  logo_dark_url: string;
  secondary_logo_url?: string;
  favicon_url?: string;
  brand_colors: BrandColors;
  typography: {
    heading_font: string;
    body_font: string;
  };
  navigation: NavItem[];
  header_ctas: {
    primary: NavItem;
    secondary: NavItem;
  };
  footer_config: {
    description: string;
    copyright: string;
    /** Corporate Identity Number shown in the statutory footer. */
    cin?: string;
    /** Founder's title as displayed publicly (e.g. "Founder & Director"). */
    founder_title?: string;
    /** Founder's legal name, shown only in statutory disclosures. */
    founder_legal_name?: string;
    /** Short statutory / project-information disclaimer. */
    disclaimer?: string;
  };
  contact_details: {
    office_address: string;
    office_label?: string;
    whatsapp?: string;
    phone: string;
    email: string;
    investor_email?: string;
    landowner_email?: string;
  };
  social_links: {
    linkedin?: string;
    instagram?: string;
    youtube?: string;
  };
  seo_defaults: {
    title_suffix: string;
    default_description: string;
    og_image: string;
  };
  notification_settings?: {
    email_enabled?: boolean;
    notify_email?: string;
  };
}

export interface HomepageSection {
  id: string;
  section_key: string;
  section_type: string;
  title: string;
  subtitle: string;
  content: Record<string, unknown>;
  media_url: string;
  mobile_media_url: string;
  video_url: string;
  overlay_opacity: number;
  cta_primary_label: string;
  cta_primary_href: string;
  cta_secondary_label: string;
  cta_secondary_href: string;
  sort_order: number;
  is_visible: boolean;
  is_published: boolean;
  draft_data?: Record<string, unknown> | null;
  updated_at?: string;
}

export interface PageData {
  id: string;
  slug: string;
  title: string;
  page_type: string;
  hero_config: {
    eyebrow?: string;
    headline?: string;
    description?: string;
    image?: string;
  };
  sections: PageBlock[];
  is_published: boolean;
  is_system_page: boolean;
  updated_at?: string;
}

export interface MicrositeBranding {
  logo_url: string;
  primary_color: string;
  accent_color: string;
  background_color: string;
  text_color: string;
  show_onr_attribution: boolean;
  attribution_text: string;
}

export interface Project {
  id: string;
  slug: string;
  name: string;
  category: string;
  status_label: string;
  relationship_type: ProjectRelationshipType | null;
  relationship_disclosure: string;
  developer_name: string;
  /**
   * Free-form promoter data. Recognised keys:
   *  - approvals_disclosure: public approvals / title note (editable in /admin)
   *  - rera_number: TG-RERA registration number, once issued
   *  - completion: committed completion date
   *  - promoter: legal name of the promoter entity
   */
  developer_details?: Record<string, unknown>;
  location: string;
  short_description: string;
  full_description: string;
  hero_config: {
    headline?: string;
    subheadline?: string;
    image?: string;
    video_url?: string;
  };
  sections: PageBlock[];
  highlights: string[];
  amenities: string[];
  specifications: Array<{ label: string; value: string }>;
  location_advantages: string[];
  floor_plans: Array<{ title: string; url: string }>;
  brochures: Array<{ title: string; url: string }>;
  gallery: Array<{ url: string; alt: string }>;
  videos: Array<{ title: string; url: string }>;
  contact_details?: {
    phone?: string;
    email?: string;
    address?: string;
  };
  is_featured: boolean;
  is_published: boolean;
  is_microsite_enabled: boolean;
  microsite_branding: MicrositeBranding;
  created_at?: string;
  updated_at?: string;
}

export interface DomainMapping {
  id: string;
  domain: string;
  domain_type: "subdomain" | "custom";
  project_id: string;
  project?: { id: string; name: string; slug: string; is_microsite_enabled: boolean };
  verification_status: "pending" | "verified" | "failed";
  verification_token: string;
  ssl_status: "pending" | "active";
  is_primary: boolean;
  created_at?: string;
}

export interface MediaItem {
  id: string;
  file_name: string;
  storage_path: string;
  public_url: string;
  bucket: string;
  file_type: string;
  mime_type: string;
  size_bytes: number;
  alt_text: string;
  description: string;
  is_private: boolean;
  created_at: string;
}

export interface Enquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  organisation?: string;
  enquiry_category: string;
  project_id?: string | null;
  project_name?: string;
  source_page: string;
  domain: string;
  message: string;
  metadata: Record<string, unknown>;
  status: EnquiryStatus;
  assigned_to?: string | null;
  notes: Array<{ author: string; text: string; created_at: string }>;
  created_at: string;
  updated_at?: string;
}

export interface SeoMetadata {
  id?: string;
  entity_type: "global" | "page" | "project" | "microsite";
  entity_id: string;
  slug: string;
  seo_title: string;
  meta_description: string;
  canonical_url?: string;
  og_title?: string;
  og_description?: string;
  og_image_url?: string;
  no_index: boolean;
}

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  assigned_project_ids: string[];
  is_active: boolean;
  created_at?: string;
}

export interface AuditLog {
  id: string;
  user_id?: string | null;
  user_email: string;
  action: string;
  entity_type: string;
  entity_id: string;
  details: Record<string, unknown>;
  created_at: string;
}
