// Floating WhatsApp button, bottom-right on every page (replaces the Tawk.to chat widget).
// Number comes from site settings (`whatsapp_number`); nothing renders if it is empty.
// The pulsing ring is CSS only (`.wa-float` in globals.css) and is switched off for reduced-motion users.
const WA_PATH =
  "M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45c6.55 0 11.89-5.34 11.89-11.9 0-3.17-1.23-6.15-3.48-8.41Z";

export default function WhatsAppFloat({ site_settings }) {
  const wa = String(site_settings?.whatsapp_number || "").replace(/\D/g, "");
  if (!wa) return null;
  return (
    <a
      href={`https://wa.me/${wa}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="wa-float fixed bottom-[max(84px,calc(env(safe-area-inset-bottom)+72px))] right-[max(16px,env(safe-area-inset-right))] z-[45] flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_18px_rgba(0,0,0,0.25)] transition-transform duration-200 hover:scale-110 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#f2b705] sm:h-[64px] sm:w-[64px] sm:right-[max(20px,env(safe-area-inset-right))] 2xl:h-[72px] 2xl:w-[72px]"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="relative h-[30px] w-[30px] sm:h-[34px] sm:w-[34px] 2xl:h-[40px] 2xl:w-[40px]" fill="currentColor">
        <path d={WA_PATH} />
      </svg>
    </a>
  );
}
