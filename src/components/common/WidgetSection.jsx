"use client";

import { useBookingFormContext } from "@/context/BookingFormContext";
import { ICONS } from "@/components/features/service/v2/AppointmentSection";
import { BOOK_ONLINE_URL } from "@/lib/utils";

// Fixed side widget: same actions as the service-page booking banner. The label slides out on hover/focus.
export default function WidgetSection({ site_settings }) {
  const { openDialog } = useBookingFormContext();
  const phone = String(site_settings?.main_phone_number || "").replace(/\s/g, "");
  const wa = String(site_settings?.whatsapp_number || "").replace(/\D/g, "");

  const items = [
    phone && { label: "Call", icon: "call", href: `tel:${phone}`, bg: "bg-base2" },
    { label: "Book Online", icon: "book", href: site_settings?.online_link || BOOK_ONLINE_URL, bg: "bg-base1" },
    site_settings?.email && { label: "Email", icon: "email", href: `mailto:${site_settings.email}`, bg: "bg-base2" },
    wa && { label: "WhatsApp", icon: "whatsapp", href: `https://wa.me/${wa}`, bg: "bg-[#25D366]" },
    { label: "Make an Enquiry", icon: "enquiry", onClick: () => openDialog(), bg: "bg-base1" },
  ].filter(Boolean);

  const box =
    "group relative flex items-center justify-center w-[30px] 2xl:w-[35px] 3xl:w-[45px] h-[30px] 2xl:h-[35px] 3xl:h-[45px] rounded-[2px] border border-white/10 text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2b705]";

  return (
    <aside aria-label="Quick contact" className="fixed right-[2px] sm:right-[10px] 2xl:right-[12px] 3xl:right-[15px] top-0 bottom-0 m-auto h-fit z-40">
      <ul className="flex flex-col items-center gap-[6px]">
        {items.map((t) => {
          const filled = t.icon === "whatsapp";
          const inner = (
            <>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="w-[15px] 2xl:w-[18px] 3xl:w-[22px] h-[15px] 2xl:h-[18px] 3xl:h-[22px]"
                {...(filled ? { fill: "currentColor" } : { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" })}
              >
                {ICONS[t.icon]}
              </svg>
              <span
                className={`${t.bg} pointer-events-none absolute right-[calc(100%+6px)] top-1/2 -translate-y-1/2 translate-x-[6px] whitespace-nowrap rounded-[2px] px-[10px] py-[6px] text-[11px] 2xl:text-[13px] font-medium uppercase tracking-wide opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100`}
              >
                {t.label}
              </span>
            </>
          );
          return (
            <li key={t.label}>
              {t.href ? (
                <a href={t.href} aria-label={t.label} className={`${box} ${t.bg}`} {...(/^https?:/.test(t.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {inner}
                </a>
              ) : (
                <button type="button" onClick={t.onClick} aria-label={t.label} className={`${box} ${t.bg}`}>
                  {inner}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
