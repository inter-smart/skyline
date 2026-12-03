import Link from "next/link";
import Image from "next/image";
import { renderHtml } from "@/utils/parseHtml";
import { ServiceHero, Consultants, ClinicMap } from "@/components/features/service/v2/sections";
import ConditionSection from "@/components/features/service/v2/ConditionSection";
import MultidisciplinarySection from "@/components/features/service/v2/MultidisciplinarySection";
import PatientJourneySection from "@/components/features/service/v2/PatientJourneySection";
import PricingInsuranceSection from "@/components/features/service/v2/PricingInsuranceSection";
import FaqSection from "@/components/features/service/v2/FaqSection";
import AppointmentSection from "@/components/features/service/v2/AppointmentSection";
import RelatedSection from "@/components/features/service/v2/RelatedSection";
import { buildSections } from "@/lib/serviceDetailV2";
import PageServiceMarker from "@/components/features/service/v2/PageServiceMarker";

// Call-to-action box. Its own block (`cta_status`): it shows with or without the conditions block next to it.
function CtaBox({ cta, className = "" }) {
  return (
      <div className={`relative grid overflow-hidden rounded-[12px] bg-base1 text-white md:grid-cols-[minmax(0,1fr)_minmax(0,40%)] ${className}`}>
        <div className="relative z-[1] flex flex-col items-start justify-center gap-[16px] p-[22px] sm:p-[30px] xl:p-[44px] 2xl:p-[56px]">
          <h3 className="font-unna text-[24px] leading-[1.1] sm:text-[30px] xl:text-[38px] 2xl:text-[46px]">{cta.title}</h3>
          {cta.text ? <div className="max-w-[560px] text-[13px] leading-[1.6] text-white/85 xl:text-[15px] 2xl:text-[17px] [&_*]:!text-white/85 [&_p]:!mb-0">{renderHtml(cta.text)}</div> : null}
          {cta.button_text && cta.button_link ? (
            <Link href={cta.button_link} className="inline-flex h-[40px] items-center gap-[8px] rounded-[3px] bg-white px-[20px] text-[12px] font-medium uppercase text-base1 transition-colors hover:bg-[#f6e9f0] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#f2b705] xl:h-[46px] xl:text-[14px]">
              {cta.button_text}
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[14px] w-[14px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h15m-6-6 6 6-6 6" /></svg>
            </Link>
          ) : null}
        </div>
        {cta.image ? (
          <div className="relative min-h-[180px] md:min-h-full">
            <Image src={cta.image} alt={cta.alt || ""} fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover" />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-base1 via-base1/10 to-transparent md:bg-gradient-to-r" />
          </div>
        ) : null}
      </div>
  );
}

// Fully API-driven (new `service-details` response). Sections appear in a fixed order; a block that is switched off
// or empty in the CMS is skipped, so no service shows an empty block. Nothing here is hardcoded content.
export default function ServicePageV2({ service, site, slug }) {
  const s = buildSections(service, site);
  const { banner_value, banner_mobile_value, banner_alt_text_value, banner_pre_title, banner_title, banner_description, consultants } = service;

  return (
    <div className="service-page">
      <PageServiceMarker id={service.id} />
      <ServiceHero
        sub_title={banner_pre_title}
        title={banner_title}
        description={banner_description}
        image={banner_value}
        image_mobile={banner_mobile_value}
        alt={banner_alt_text_value}
        buttons={s.heroButtons}
      />

      {s.offerings ? (
        <div id="conditions" className="scroll-mt-24">
          <ConditionSection sub_title={s.offerings.sub_title} title={s.offerings.title} description={s.offerings.description} conditionData={s.offerings.items} groups={s.offerings.groups} slug={slug}>
            {s.cta ? <CtaBox cta={s.cta} className="mt-[16px] xl:mt-[24px]" /> : null}
          </ConditionSection>
        </div>
      ) : null}

      {!s.offerings && s.cta ? (
        <section className="bg-[#F6F6F6] py-[24px] lg:py-[32px] 2xl:py-[44px]">
          <div className="container">
            <CtaBox cta={s.cta} />
          </div>
        </section>
      ) : null}

      {s.pricing ? (
        <div id="pricing" className="scroll-mt-24">
          <PricingInsuranceSection image={s.pricing.image || banner_value} sub_title={s.pricing.sub_title} title={s.pricing.title} description={s.pricing.description} plan_benefit_list={s.pricing.items} note_text={s.pricing.note} />
        </div>
      ) : null}

      {s.pathway ? <PatientJourneySection sub_title={s.pathway.sub_title} title={s.pathway.title} description={s.pathway.description} Disciplinary_list={s.pathway.items} /> : null}

      {s.consultants ? <Consultants section={{ title: s.consultants.sub_title, service_section_cms: { title: s.consultants.title, description: s.consultants.description } }} consultants={consultants} /> : null}

      {s.procedure ? (
        <MultidisciplinarySection path={s.procedure.image} alt={s.procedure.image_alt} sub_title={s.procedure.sub_title} title={s.procedure.title} description={s.procedure.description} />
      ) : null}

      {s.clinic ? <ClinicMap alt={false} title={s.clinic.title} description={s.clinic.description} address={s.clinic.address} embed={s.clinic.embed} link={s.clinic.link} /> : null}

      {s.faq ? (
        <div id="faq" className="scroll-mt-24">
          <FaqSection image={s.faq.image || banner_value} sub_title={s.faq.sub_title} title={s.faq.title} description={s.faq.description} faqData={s.faq.items} />
        </div>
      ) : null}

      {s.related ? <RelatedSection sub_title={s.related.sub_title} title={s.related.title} description={s.related.description} services={s.related.services} /> : null}

      {s.booking ? (
        <div id="booking" className="scroll-mt-24">
          <AppointmentSection
            isHome={true}
            contacts={s.booking.contacts}
            sub_title={s.booking.sub_title}
            title={s.booking.title}
            description={s.booking.description}
            path={s.booking.image || "/images/serviceDetailBg.jpg"}
            alt={s.booking.alt || "Appointment"}
          />
        </div>
      ) : null}
    </div>
  );
}
