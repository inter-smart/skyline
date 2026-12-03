import { fetchFromAPI } from "@/lib/api";
import { heroFees } from "@/data/priceList";
import { serviceExtras } from "@/data/serviceExtras";
import { serviceFallbacks, pricingFallback } from "@/data/serviceFallbacks";
import { DefaultOgImage } from "@/data/defaultMeta";
import { notFound } from "next/navigation";
import { BOOK_ONLINE_URL } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
// Sections use the site's own live components. Only the banner wrapper, consultants, clinic map and booking band come from v2.
import { ServiceHero, Consultants, ClinicMap } from "@/components/features/service/v2/sections";
import ConditionSection from "@/components/features/service/v2/ConditionSection";
import MultidisciplinarySection from "@/components/features/service/v2/MultidisciplinarySection";
import PatientJourneySection from "@/components/features/service/v2/PatientJourneySection";
import PricingInsuranceSection from "@/components/features/service/v2/PricingInsuranceSection";
import FaqSection from "@/components/features/service/v2/FaqSection";
import AppointmentSection from "@/components/features/service/v2/AppointmentSection";
import RelatedSection from "@/components/features/service/v2/RelatedSection";

// Render on first visit, then serve from cache and refresh every 5 minutes.
export const revalidate = 300;
export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { data: serviceData, error } = await fetchFromAPI(`service-details?slug=${slug}`);

  if (!serviceData || error) {
    return {
      title: "Service Not Found",
      description: "The requested service could not be found.",
    };
  }

  const { meta_title, meta_description, meta_keywords, title, banner_value } = serviceData;

  // Use service's own banner image or fallback
  const ogImage = banner_value || DefaultOgImage;

  return {
    title: meta_title || title || "Our Service",
    description: meta_description || "Learn more about our service",
    keywords: meta_keywords || "",

    // Enhanced SEO fields
    openGraph: {
      title: meta_title || title || "Our Service",
      description: meta_description || "Learn more about our service",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: meta_title || title || "Service banner image",
        },
      ],
      type: "website",
      url: `${process.env.NEXT_PUBLIC_SITE_URL}/service/${slug}`,
    },

    twitter: {
      card: "summary_large_image",
      title: meta_title || title || "Our Service",
      description: meta_description || "Learn more about our service",
      images: [ogImage],
    },

    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_SITE_URL}/service/${slug}`,
    },
  };
}

// One shared template for every service. CMS controls which sections appear and their order;
// each template key maps to one section design (see components/features/service/v2).
export default async function Service({ params }) {
  const { slug } = await params;
  const { data, error } = await fetchFromAPI(`service-details?slug=${slug}`);

  if (error || !data) {
    notFound();
  }

  let site = null;
  try {
    const res = await fetchFromAPI("site-settings");
    site = res?.data?.site_settings || null;
  } catch {
    site = null;
  }

  const {
    banner_value,
    banner_mobile_value,
    banner_alt_text_value,
    banner_pre_title,
    banner_title,
    banner_description,
    service_sections = [],
    related_services_list,
    consultants,
  } = data;

  // Every service shows the same sections, in the same order, once each (as on the approved Mental Health page):
  // conditions, pricing, care pathway, consultants, multidisciplinary, clinic map, FAQ, related, booking.
  // A section with no content is skipped, so no service ever shows an empty block.
  const all = service_sections || [];
  // a section counts as filled if it has items, or (for the Procedure block) a written paragraph with no items
  const firstWith = (key) =>
    all.find((x) => x?.service_section_template?.key === key && ((x.service_section_items || []).length || (key === "template-6" && x.service_section_cms?.description)));
  const first = (key) => all.find((x) => x?.service_section_template?.key === key);
  const pick = (key, as) => {
    const sec = key === "template-8" ? first(key) : firstWith(key);
    return sec ? { ...sec, service_section_template: { ...sec.service_section_template, key: as || key } } : null;
  };
  const booking = first("template-12");
  // CMS content wins; where a service has none for a block, use the reviewed fallback so every service shows the Mental Health structure.
  const fb = serviceFallbacks[slug] || {};
  const make = (id, key, title, cms, items) => ({ id, title, service_section_template: { key }, service_section_cms: cms, service_section_items: items });
  const noPlaceholder = (sec) => (sec && !JSON.stringify(sec.service_section_items).includes("[Insert]") ? sec : null);
  const pricing = noPlaceholder(pick("template-9")) || make("pricing-fb", "template-9", pricingFallback.title, pricingFallback.cms, pricingFallback.items);
  const journey = pick("template-7") || (fb.journey ? make("journey-fb", "template-7", fb.journey.title, fb.journey.cms, fb.journey.items) : null);
  const multi =
    pick("template-6") ||
    (fb.multi
      ? make("multi-fb", "template-6", "Procedure", { title: fb.multi.title, description: fb.multi.description, image_value: banner_value, image_alt_text_value: banner_alt_text_value }, fb.multi.items.map((t) => ({ title: t })))
      : null);
  const faq = pick("template-10") || (fb.faq ? make("faq-fb", "template-10", "Useful information", { title: "Frequently asked questions" }, fb.faq) : null);
  // related: this service's own list, else the other services from the services list
  let related = related_services_list;
  if (!related?.length) {
    const all = await fetchFromAPI("services");
    related = (all?.data?.services || []).filter((x) => x.slug !== slug).slice(0, 5);
  }
  const sections = [
    pick("template-3") || pick("template-4", "template-3"),
    pricing,
    journey,
    consultants?.length ? first("template-8") || { id: "consultants", title: "Consultants", service_section_template: { key: "template-8" } } : null,
    multi,
    booking ? { id: "clinic-map", service_section_template: { key: "clinic-map" } } : null,
    faq,
    related?.length ? first("template-11") || { id: "related", service_section_template: { key: "template-11" } } : null,
    booking,
  ].filter(Boolean);
  const lastBookingId = booking ? booking.id : null;

  const imgOf = (key) => service_sections.find((x) => x?.service_section_template?.key === key)?.service_section_cms?.image_value;
  const ctaImg = imgOf("template-12") || imgOf("template-6") || banner_value;
  const priceImg = imgOf("template-6") || banner_value || imgOf("template-12");
  const faqImg = banner_value || imgOf("template-12") || imgOf("template-6");

  return (
    <div className="service-page">
      <ServiceHero
        fees={heroFees[slug]}
        sub_title={banner_pre_title}
        title={banner_title}
        description={banner_description}
        image={banner_value}
        image_mobile={banner_mobile_value}
        alt={banner_alt_text_value}
        bookingHref={lastBookingId ? "#booking" : "/contact"}
        phone={site?.main_phone_number}
      />

      {sections.map((section) => {
        const key = section.service_section_template.key;
        const k = section.id;
        const cms = section?.service_section_cms;
        switch (key) {
          case "template-3":
            return (
              <div key={k} id="conditions" className="scroll-mt-24">
                <ConditionSection sub_title={section?.title} title={cms?.title} description={cms?.description} conditionData={section?.service_section_items} slug={slug}>
                  {cms?.note_title ? (
                    <div className="relative mt-[16px] grid overflow-hidden rounded-[12px] bg-base1 text-white md:grid-cols-[minmax(0,1fr)_minmax(0,40%)] xl:mt-[24px]">
                      <div className="relative z-[1] flex flex-col items-start justify-center gap-[16px] p-[22px] sm:p-[30px] xl:p-[44px] 2xl:p-[56px]">
                        <h3 className="font-unna text-[24px] leading-[1.1] sm:text-[30px] xl:text-[38px] 2xl:text-[46px]">{cms.note_title}</h3>
                        <p className="!mb-0 max-w-[560px] text-[13px] leading-[1.6] text-white/85 xl:text-[15px] 2xl:text-[17px]">{cms.note_text}</p>
                        <Link href={cms.note_button_link || "#booking"} className="inline-flex h-[40px] items-center gap-[8px] rounded-[3px] bg-white px-[20px] text-[12px] font-medium uppercase text-base1 transition-colors hover:bg-[#f6e9f0] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#f2b705] xl:h-[46px] xl:text-[14px]">
                          {cms.note_button_text || "Ask our team"}
                          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[14px] w-[14px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h15m-6-6 6 6-6 6" /></svg>
                        </Link>
                      </div>
                      {ctaImg ? (
                        <div className="relative min-h-[180px] md:min-h-full">
                          <Image src={ctaImg} alt="" fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover" />
                          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-base1 via-base1/10 to-transparent md:bg-gradient-to-r" />
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                </ConditionSection>
              </div>
            );
          case "template-6":
            return (
              <MultidisciplinarySection key={k} path={cms?.image_value} alt={cms?.image_alt_text_value} sub_title={section?.title} title={cms?.title} description={cms?.description} procedure_list={section?.service_section_items} />
            );
          case "template-7":
            return <PatientJourneySection key={k} sub_title={section?.title} title={cms?.title} description={cms?.description} Disciplinary_list={section?.service_section_items} />;
          case "template-8":
            return <Consultants key={k} section={section} consultants={consultants} />;
          case "template-9":
            return (
              <div key={k} id="pricing" className="scroll-mt-24">
                <PricingInsuranceSection image={priceImg} sub_title={section?.title} title={cms?.title} description={cms?.description} plan_benefit_list={section?.service_section_items} note_label={cms?.note_label} note_text={cms?.note_text} />
              </div>
            );
          case "template-10":
            return (
              <div key={k} id="faq" className="scroll-mt-24">
                <FaqSection image={faqImg} sub_title={section?.title} title={cms?.title} description={cms?.description} faqData={section?.service_section_items} />
              </div>
            );
          case "template-11":
            return <RelatedSection key={k} sub_title={section?.title} title={cms?.title} description={cms?.description} services={related} />;
          case "clinic-map":
            return <ClinicMap key={k} alt={false} intro={serviceExtras[slug]?.clinicIntro} />;
          case "template-12":
            return k === lastBookingId ? (
              <div key={k} id="booking" className="scroll-mt-24">
                <AppointmentSection
                  isHome={true}
                  contacts={[
                    site?.main_phone_number && {
                      label: "Call",
                      text: site.main_phone_number.replace(/\s/g, "").replace(/^(02\d)(\d{4})(\d{4})$/, "$1 $2 $3"),
                      href: `tel:${site.main_phone_number.replace(/\s/g, "")}`,
                      icon: "call",
                    },
                    { label: "Book Online", text: "Book Online", href: BOOK_ONLINE_URL, icon: "book" },
                    site?.email && {
                      label: "Email",
                      text: "Email our team",
                      href: `mailto:${site.email}${serviceExtras[slug]?.bookingSubject ? `?subject=${encodeURIComponent(serviceExtras[slug].bookingSubject)}` : ""}`,
                      icon: "email",
                    },
                    site?.whatsapp_number && { label: "WhatsApp", text: "WhatsApp us", href: `https://wa.me/${String(site.whatsapp_number).replace(/\D/g, "")}`, icon: "whatsapp" },
                  ].filter(Boolean)}
                  sub_title={section?.title}
                  title={cms?.title}
                  description={serviceExtras[slug]?.bookingText ? `<p>${serviceExtras[slug].bookingText}</p>` : cms?.description}
                  path={cms?.image_value || "/images/serviceDetailBg.jpg"}
                  alt={cms?.image_alt_text_value || "Appointment"}
                />
              </div>
            ) : null;
          default:
            return null;
        }
      })}
    </div>
  );
}
