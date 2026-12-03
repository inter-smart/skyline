// Adapter for the new `service-details` API (used by the service page).
// Response: { data: { service: { ...banner/meta, consultants, related_services_list, service_detail }, siteSettings } }.
// `service_detail` is flat: each block has `<block>_status` plus its own fields. Nothing here is hardcoded content:
// a block that is switched off or has no content is simply returned as null and the page skips it.
// The API used to return the old shape (`data.service_sections`); getServiceDetail tells the two apart so the page can
// render either one.
import { cache } from "react";
import { fetchFromAPI } from "@/lib/api";
import { BOOK_ONLINE_URL } from "@/lib/utils";

// One fetch per request (shared by generateMetadata and the page).
// -> { shape: "new", service, site } | { shape: "legacy", data } | null (not found / API error)
export const getServiceDetail = cache(async (slug) => {
  const { data, error } = await fetchFromAPI(`service-details?slug=${encodeURIComponent(slug)}`, { next: { revalidate: 300 } });
  if (error || !data) return null;
  if (data.service) return { shape: "new", service: data.service, site: data.siteSettings || null };
  if (Array.isArray(data.service_sections)) return { shape: "legacy", data };
  return null;
});

// Slugs of the sub-service (inner) pages a service links to, for the sitemap. Works with both response shapes.
export function collectSubServiceSlugs(detail) {
  const slugs = new Set();
  if (!detail) return slugs;
  const add = (it) => it?.sub_service?.slug && slugs.add(it.sub_service.slug);
  const sd = detail.service?.service_detail;
  if (sd) {
    for (const g of Array.isArray(sd.offerings_groups) ? sd.offerings_groups : []) {
      for (const it of Array.isArray(g?.items) ? g.items : []) add(it);
      add(g);
    }
  }
  for (const sec of Array.isArray(detail.service_sections) ? detail.service_sections : []) {
    const key = sec?.service_section_template?.key;
    if (key !== "template-3" && key !== "template-4") continue;
    for (const it of sec?.service_section_items || []) add(it);
  }
  return slugs;
}

/* ── small helpers ── */
// The API team has not filled the item lists yet, so key names are accepted loosely. Add a name here if a real one differs.
const TITLE = ["title", "name", "heading", "question", "label"];
const TEXT = ["description", "text", "content", "answer", "body", "details"];
const CHILDREN = ["items", "list", "children", "conditions", "services", "rows", "entries"];
const PRICE = ["price", "amount", "fee", "cost"];
const NOTE = ["detail", "details", "note", "notes", "description", "text"];

const str = (v) => (v == null ? "" : String(v).trim());
const arr = (v) => (Array.isArray(v) ? v : []);
const first = (o, keys) => {
  if (!o || typeof o !== "object") return undefined;
  for (const k of keys) {
    const v = o[k];
    if (v !== undefined && v !== null && v !== "" && !(Array.isArray(v) && !v.length)) return v;
  }
  return undefined;
};
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const isHtml = (s) => /<[a-z][\s\S]*>/i.test(s);
const html = (v) => {
  if (Array.isArray(v)) return v.length ? `<ul>${v.map((x) => `<li>${esc(str(x))}</li>`).join("")}</ul>` : "";
  const s = str(v);
  return !s ? "" : isHtml(s) ? s : `<p>${esc(s)}</p>`;
};
// Only an explicit "off" hides a block. A missing flag counts as on, but a block still needs real content to show.
const isOn = (d, key) => {
  const v = d?.[`${key}_status`];
  return !(v === false || v === 0 || v === "0" || v === "false");
};

// one list item -> { title, description (html), image_value, image_alt_text_value, sub_service }
function item(x) {
  if (x == null) return null;
  if (typeof x !== "object") return str(x) ? { title: str(x) } : null;
  const title = str(first(x, TITLE));
  const description = html(first(x, TEXT));
  if (!title && !description) return null;
  return {
    title,
    description,
    image_value: first(x, ["image_value", "image", "icon_value", "icon"]),
    image_alt_text_value: first(x, ["image_alt_text_value", "image_alt_text", "alt"]),
    sub_service: x.sub_service || undefined,
  };
}
const items = (list) => arr(list).map(item).filter(Boolean);

// a fee row as one line ("Name £650 detail"), which the pricing section turns into a row
function feeLine(c) {
  if (typeof c !== "object" || c === null) return str(c);
  const name = str(first(c, TITLE));
  const raw = first(c, PRICE);
  let price = "";
  if (raw !== undefined) {
    const s = str(raw);
    const n = Number(s.replace(/[^\d.]/g, ""));
    price = /£/.test(s) || Number.isNaN(n) || !/\d/.test(s) ? s : `£${n.toLocaleString("en-GB")}`;
  }
  const detail = str(first(c, NOTE.filter((k) => !TITLE.includes(k))));
  return [name, price, detail.replace(/<[^>]+>/g, " ").trim()].filter(Boolean).join(" ");
}

const section = (d, key) => ({
  sub_title: str(d?.[`${key}_pre_title`]) || undefined,
  title: str(d?.[`${key}_title`]) || undefined,
  description: html(d?.[`${key}_description`]) || undefined,
});

// "<iframe src='...'>" or a plain URL -> the URL. Only real embed URLs count: share links such as maps.app.goo.gl
// cannot be shown in an iframe (Google blocks them), so those are ignored and the next option is used.
const embedSrc = (v) => {
  const s = str(v);
  const m = s.match(/src=["']([^"']+)["']/i);
  const url = m ? m[1] : /^https?:/i.test(s) ? s : "";
  return /output=embed|\/maps\/embed|[?&]pb=/i.test(url) ? url : "";
};

export function buildSections(service, site) {
  const d = service?.service_detail && typeof service.service_detail === "object" ? service.service_detail : {};
  const out = {};

  // hero buttons
  const heroButtons = isOn(d, "banner_buttons") ? arr(d.banner_buttons).map((b) => ({ text: str(b?.text), link: str(b?.link) })).filter((b) => b.text) : [];

  // conditions / offerings: groups with children render as titled groups, otherwise a flat list
  if (isOn(d, "offerings")) {
    const raw = arr(d.offerings_groups);
    const grouped = raw.filter((g) => g && typeof g === "object" && first(g, CHILDREN));
    const flat = items(raw.filter((g) => !(g && typeof g === "object" && first(g, CHILDREN))));
    let groups = null;
    let list = [];
    if (grouped.length) {
      groups = grouped.map((g) => ({ title: str(first(g, TITLE)), items: items(first(g, CHILDREN)) })).filter((g) => g.items.length);
      if (flat.length) groups.push({ title: "", items: flat });
      list = groups.flatMap((g) => g.items);
    } else {
      list = flat;
    }
    out.offerings = list.length ? { ...section(d, "offerings"), items: list, groups } : null;
  } else out.offerings = null;

  // call-to-action note under the conditions
  out.cta =
    isOn(d, "cta") && str(d.cta_title)
      ? { title: str(d.cta_title), text: html(d.cta_description), button_text: str(d.cta_button_text), button_link: str(d.cta_button_link), image: d.cta_image_value || null, alt: str(d.cta_image_alt_text) }
      : null;

  // pricing: each group becomes a card; its rows become one fee line each
  if (isOn(d, "pricing")) {
    const list = arr(d.pricing_groups)
      .map((g) => {
        const rows = arr(first(g, CHILDREN));
        const description = rows.length ? `<ul>${rows.map((r) => `<li>${esc(feeLine(r))}</li>`).join("")}</ul>` : html(first(g, TEXT));
        const title = str(first(g, TITLE));
        return title || description ? { title, description } : null;
      })
      .filter(Boolean);
    out.pricing = list.length
      ? { ...section(d, "pricing"), items: list, image: d.pricing_image_value || null, image_alt: str(d.pricing_image_alt_text), note: str(d.pricing_image_caption) }
      : null;
  } else out.pricing = null;

  // patient pathway
  if (isOn(d, "pathway")) {
    const list = items(d.pathway_steps);
    out.pathway = list.length ? { ...section(d, "pathway"), items: list } : null;
  } else out.pathway = null;

  // consultants (the people come from service.consultants; only the headings are here)
  out.consultants = isOn(d, "consultants") && arr(service?.consultants).length ? section(d, "consultants") : null;

  // procedure: description + image, no list
  out.procedure =
    isOn(d, "procedure") && (html(d.procedure_description) || str(d.procedure_title))
      ? { ...section(d, "procedure"), image: d.procedure_image_value || null, image_alt: str(d.procedure_image_alt_text) }
      : null;

  // clinic / map. Map: the clinic's own embed URL, else one built from the clinic address, else from the site address.
  // "Open in Maps" link: the clinic's own link, else the site settings map link, else a search on the address.
  if (isOn(d, "clinic")) {
    const address = html(d.clinic_address);
    const plain = address.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    const sitePlain = html(site?.address).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    const q = plain || sitePlain;
    const embed = embedSrc(d.clinic_map_embed_url) || (q ? `https://maps.google.com/maps?q=${encodeURIComponent(q)}&t=m&z=16&output=embed` : "");
    const link = str(d.clinic_map_link) || str(site?.map_link) || (q ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}` : "");
    out.clinic = address || embed ? { title: str(d.clinic_title), description: html(d.clinic_description), address, embed, link } : null;
  } else out.clinic = null;

  // faq
  if (isOn(d, "faq")) {
    const list = items(d.faq_items);
    out.faq = list.length ? { ...section(d, "faq"), items: list, image: d.faq_image_value || null } : null;
  } else out.faq = null;

  // related services
  out.related = isOn(d, "related") && arr(service?.related_services_list).length ? { ...section(d, "related"), services: service.related_services_list } : null;

  // booking band: contacts come from the site settings
  if (isOn(d, "booking")) {
    const phone = str(site?.main_phone_number).replace(/\s/g, "");
    const wa = str(site?.whatsapp_number).replace(/\D/g, "");
    const online = str(site?.online_link) || BOOK_ONLINE_URL;
    const contacts = [
      phone && { label: "Call", text: phone.replace(/^(02\d)(\d{4})(\d{4})$/, "$1 $2 $3"), href: `tel:${phone}`, icon: "call" },
      d.booking_book_online !== false && online && { label: "Book Online", text: "Book Online", href: online, icon: "book" },
      site?.email && { label: "Email", text: "Email our team", href: `mailto:${site.email}`, icon: "email" },
      wa && { label: "WhatsApp", text: "WhatsApp us", href: `https://wa.me/${wa}`, icon: "whatsapp" },
    ].filter(Boolean);
    out.booking = contacts.length && (str(d.booking_title) || html(d.booking_description)) ? { ...section(d, "booking"), contacts, image: d.booking_image_value || null, alt: str(d.booking_image_alt_text) } : null;
  } else out.booking = null;

  // A button without a link jumps to a block on this page: fee buttons to the pricing section, the CTA to the booking band.
  out.heroButtons = heroButtons.map((x) => ({ ...x, link: x.link || (out.pricing ? "#pricing" : "") })).filter((x) => x.link);
  if (out.cta && !out.cta.button_link && out.booking) out.cta.button_link = "#booking";

  return out;
}
