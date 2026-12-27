"use client";

import React, { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { DEFAULT_GLOBAL_SETTINGS } from "@/lib/default-data";
import type { GlobalSettings } from "@/types/cms";

export default function AdminGlobalSettingsPage() {
  const [settings, setSettings] = useState<GlobalSettings>(DEFAULT_GLOBAL_SETTINGS);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch("/api/cms/settings")
      .then((r) => r.json())
      .then((d) => {
        if (d.settings) {
          setSettings(d.settings);
          setLoaded(true);
        } else {
          setMessage(d.error || "Could not load the saved settings.");
        }
      })
      .catch(() => setMessage("Could not load the saved settings."));
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!loaded) return; // never overwrite saved settings with the built-in defaults
    setSaving(true);
    setMessage("");
    const res = await fetch("/api/cms/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    const data = await res.json();
    setSaving(false);
    if (res.ok && data.settings) {
      setSettings(data.settings);
      setMessage("Global brand settings updated.");
    } else {
      setMessage(data.error || "Failed to update settings.");
    }
  }

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-semibold text-[var(--onr-dark-text)]">
            Global Brand Settings
          </h1>
          <p className="mt-1 text-sm text-[var(--onr-secondary-text)]">
            Configure logos, brand colour tokens, contact details, footer copy, and social links.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving || !loaded}
          className="inline-flex items-center gap-2 rounded-lg bg-[var(--onr-deep-blue)] px-5 py-2 text-sm font-medium text-white"
        >
          <Save className="h-4 w-4" /> {saving ? "Saving..." : "Save Settings"}
        </button>
      </div>

      {message && (
        <div className="rounded-lg border border-[#78966B]/40 bg-[#EEF4EA] px-4 py-2.5 text-sm text-[#2f4527]">
          {message}
        </div>
      )}

      {/* Identity & Logos */}
      <div className="rounded-lg border border-slate-200 bg-white p-6 space-y-4">
        <h2 className="font-heading text-base font-semibold text-[var(--onr-dark-text)]">
          Company Identity &amp; Logos
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">Company Name</label>
            <input
              type="text"
              value={settings.company_name}
              onChange={(e) => setSettings({ ...settings, company_name: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">Brand Motto</label>
            <input
              type="text"
              value={settings.brand_motto}
              onChange={(e) => setSettings({ ...settings, brand_motto: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              Light Logo URL (SVG/PNG)
            </label>
            <input
              type="text"
              value={settings.logo_light_url}
              onChange={(e) => setSettings({ ...settings, logo_light_url: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              Dark Logo URL (SVG/PNG)
            </label>
            <input
              type="text"
              value={settings.logo_dark_url}
              onChange={(e) => setSettings({ ...settings, logo_dark_url: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>
      </div>

      {/* Brand Colours */}
      <div className="rounded-lg border border-slate-200 bg-white p-6 space-y-4">
        <h2 className="font-heading text-base font-semibold text-[var(--onr-dark-text)]">
          Editable Colour Tokens
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {Object.entries(settings.brand_colors).map(([key, val]) => (
            <div key={key}>
              <label className="mb-1 block text-xs font-medium capitalize text-slate-600">
                {key.replace("_", " ")}
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={val}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      brand_colors: { ...settings.brand_colors, [key]: e.target.value },
                    })
                  }
                  className="h-9 w-12 rounded-lg border border-slate-300"
                />
                <input
                  type="text"
                  value={val}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      brand_colors: { ...settings.brand_colors, [key]: e.target.value },
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 px-2 py-1.5 text-xs"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact & Footer */}
      <div className="rounded-lg border border-slate-200 bg-white p-6 space-y-4">
        <h2 className="font-heading text-base font-semibold text-[var(--onr-dark-text)]">
          Contact Details &amp; Footer
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">Office Address</label>
            <input
              type="text"
              value={settings.contact_details.office_address}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contact_details: { ...settings.contact_details, office_address: e.target.value },
                })
              }
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">Phone</label>
            <input
              type="text"
              value={settings.contact_details.phone}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contact_details: { ...settings.contact_details, phone: e.target.value },
                })
              }
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">Primary Email</label>
            <input
              type="text"
              value={settings.contact_details.email}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contact_details: { ...settings.contact_details, email: e.target.value },
                })
              }
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">Copyright Notice</label>
            <input
              type="text"
              value={settings.footer_config.copyright}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  footer_config: { ...settings.footer_config, copyright: e.target.value },
                })
              }
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>
      </div>
    </form>
  );
}
