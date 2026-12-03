"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { renderHtml } from "@/utils/parseHtml";
import { useBookingFormContext } from "@/context/BookingFormContext";
import { useRouter } from "next/navigation";

export const ICONS = {
  enquiry: <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12ZM8.5 10.5h7M8.5 13.5h4.5" />,
  call: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
  email: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  whatsapp: <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45c6.55 0 11.89-5.34 11.89-11.9 0-3.17-1.23-6.15-3.48-8.41Z" />,
  book: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M8 3v4M16 3v4M3 10h18" />
    </>
  ),
};

export default function AppointmentSection({ sub_title, title, description, path, alt, button_text, button_link, variant, isHome = false, book_label = "Book an Appointment", showEnquiry = true, contacts }) {
  const { openDialog } = useBookingFormContext();
  const router = useRouter();

  const handleClick = (text, link) => {
    if (text) {
      router.push(link || "/contact#connect-us");
    } else {
      openDialog();
    }
  };

  // Fade-up animation
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section
      className="relative w-full h-full py-[90px] xl:py-[110px] 2xl:py-[130px] 3xl:py-[165px]
              after:absolute after:top-0 after:left-0 after:w-full after:h-full after:content-[''] 
              after:bg-gradient-to-r after:from-[rgba(0,0,0,0.5)] after:to-[rgba(0,0,0,0.2)] after:z-[1]"
    >
      {/* Background image */}

      <Image src={path} className="object-cover absolute top-0 left-0 w-full h-full" priority width={1920} height={460} alt={alt} />

      <div className="container w-full h-full flex items-center relative z-20">
        <motion.div
          className={`max-w-[470px] 2xl:max-w-[600px] 3xl:max-w-[700px] relative ${variant === "service-detail" && "!max-w-full md:w-[50%]"} `}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.p
            className="text-[11px] lg:text-[12px] xl:text-[14px] 2xl:text-[16px] 3xl:text-[18px] leading-[1] text-white uppercase font-normal tracking-[3.06px] mb-[10px] 2xl:mb-[14px]"
            variants={fadeUp}
          >
            {sub_title}
          </motion.p>

          <motion.h2
            className="text-[30px] lg:text-[35px] xl:text-[44px] 2xl:text-[53px] 3xl:text-[66px] text-white font-normal font-unna capitalize leading-[30px] lg:leading-[35px] xl:leading-[44px] 2xl:leading-[53px] 3xl:leading-[66px] tracking-wider mb-[20px] xl:mb-[25px]"
            variants={fadeUp}
          >
            {title}
          </motion.h2>

          <motion.div
            className="text-[12px] 2xl:text-[14px] 3xl:text-[18px] text-white font-normal max-w-[75%] mb-[25px] 2xl:mb-[30px] 3xl:mb-[40px]"
            variants={fadeUp}
          >
            {renderHtml(description, "[&>p]:text-white")}
          </motion.div>
          <div className={`flex flex-wrap gap-[15px] ${contacts?.length ? "items-center gap-x-[28px] lg:w-max lg:max-w-[calc(100vw-60px)]" : ""}`}>
            {!contacts?.length && <motion.button
              className="btn-base1 hover min-w-[135px] xl:min-w-[170px] 2xl:min-w-[200px] 3xl:min-w-[250px] tracking-wide"
              aria-label="appointment"
              onClick={() => handleClick(null, button_link)}
              variants={fadeUp}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {book_label}
            </motion.button>}
            {!isHome && showEnquiry && (
              <motion.button
                className="btn-base1 hover min-w-[135px] xl:min-w-[170px] 2xl:min-w-[200px] 3xl:min-w-[250px] bg-transparent border-1 border-[#671448] text-[#671448] tracking-wide hover:text-white"
                aria-label="appointment"
                onClick={() => handleClick("make", button_link)}
                variants={fadeUp}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {button_text || "MAKE AN ENQUIRY"}
              </motion.button>
            )}
          {contacts?.length ? (
            <motion.ul className="flex max-sm:w-full max-sm:flex-col max-sm:items-stretch flex-wrap items-center gap-[10px] xl:gap-[15px] lg:flex-nowrap" variants={fadeUp}>
              {contacts.map((c) => {
                const wa = c.icon === "whatsapp";
                return (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      aria-label={`${c.label}: ${c.text}`}
                      {...(/^https?:/.test(c.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className={`btn-base1 max-sm:!w-full gap-[8px] whitespace-nowrap ${wa ? "!bg-[#25D366] hover:!bg-[#1ebe5a]" : "hover"}`}
                    >
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[14px] w-[14px] flex-none xl:h-[16px] xl:w-[16px] 3xl:h-[18px] 3xl:w-[18px]" {...(wa ? { fill: "currentColor" } : { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" })}>
                        {ICONS[c.icon]}
                      </svg>
                      {c.text}
                    </a>
                  </li>
                );
              })}
              <li>
                <button type="button" onClick={() => openDialog()} className="btn-base1 hover max-sm:!w-full gap-[8px] whitespace-nowrap">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[14px] w-[14px] flex-none xl:h-[16px] xl:w-[16px] 3xl:h-[18px] 3xl:w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    {ICONS.enquiry}
                  </svg>
                  Make an Enquiry
                </button>
              </li>
            </motion.ul>
          ) : null}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
