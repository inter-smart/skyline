"use client";

import { motion } from "framer-motion";
import { Heading } from "@/components/layout/Heading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Image from "next/image";
import { renderHtml } from "@/utils/parseHtml";
import Collapsible from "@/components/common/Collapsible";

const data = [
  {
    title: "What should I bring to my first oncology appointment?",
    description: `<p>Please bring all relevant medical documents such as biopsy reports, imaging scans, blood test results, pathology reports, and a 
    list of your current medications. Having these details helps the oncologist make a complete assessment and develop a personalized treatment plan.</p>`,
  },
  {
    title: "Do I need a referral to see a specialist?",
    description: `<p>Please bring all relevant medical documents...</p>`,
  },
  {
    title: "What payment options are available?",
    description: `<p>Please bring all relevant medical documents...</p>`,
  },
  {
    title: "Will I get my test results on the same day?",
    description: `<p>Please bring all relevant medical documents...</p>`,
  },
  {
    title: "Do you accept my insurance plan?",
    description: `<p>Please bring all relevant medical documents...</p>`,
  },
  {
    title: "Is cancer treatment painful?",
    description: `<p>Please bring all relevant medical documents...</p>`,
  },
];

export default function FaqSection({ sub_title, title, description, faqData = data, image }) {
  if (image) {
    return (
      <section className="py-[24px] lg:py-[32px] 2xl:py-[44px]">
        <div className="container grid items-start gap-[20px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] xl:gap-[40px]">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-[#e9e9e9] lg:sticky lg:top-28 lg:aspect-[4/5]">
            <Image src={image} alt="" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-base2/50 via-transparent via-45% to-transparent" />
          </div>
          <div>
            <div className="mb-[16px] xl:mb-[24px]">
              {sub_title ? (
                <Heading as="h6" size="heading6" className="mb-[6px] font-normal uppercase leading-[1] tracking-[3.06px] text-base1 lg:mb-[10px]">
                  {sub_title}
                </Heading>
              ) : null}
              <Heading size="heading1" as="h2" className="leading-none">
                {title}
              </Heading>
              <div>{renderHtml(description)}</div>
            </div>
            <Accordion type="single" collapsible defaultValue="item-1" className="flex flex-col gap-[8px] xl:gap-[10px]">
              {faqData?.map((item, index) => (
                <AccordionItem key={index} value={`item-${index + 1}`} className="rounded-[10px] border-0 bg-[#F6F6F6] px-[16px] transition-colors data-[state=open]:bg-white data-[state=open]:shadow-[inset_0_0_0_1px_rgba(103,20,72,0.25)] xl:px-[22px]">
                  <AccordionTrigger className="cursor-pointer items-center py-[14px] text-[14px] font-medium !no-underline xl:py-[18px] xl:text-[16px] 2xl:text-[18px] [&>svg]:hidden [&[data-state=open]_.faq-plus]:rotate-45 [&[data-state=open]_.faq-plus]:bg-base1 [&[data-state=open]_.faq-plus]:text-white">
                    <span>{item?.title}</span>
                    <span aria-hidden="true" className="faq-plus flex h-[26px] w-[26px] flex-none items-center justify-center rounded-full bg-white text-[18px] leading-none text-base1 transition-all duration-300">+</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-[13px] text-[#4B4B4B] xl:text-[15px] 2xl:text-[16px]">
                    <Collapsible maxHeight={220} fade="from-white">{renderHtml(item?.description)}</Collapsible>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="py-[30px_60px]">
      <div className="container">
        <div className="lg:w-1/2 max-w-[405px] xl:max-w-[540px] 2xl:max-w-[540px] 3xl:max-w-[685px]">
          <motion.div className="relative" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
            <Heading size="heading1" as="div" className="leading-none">
              {title}
            </Heading>
          </motion.div>
          <motion.div>{renderHtml(description)}</motion.div>
        </div>
        <div className="w-full">
          <Accordion type="single" collapsible className="lg:columns-2 gap-[30px] xl:gap-[40px] 2xl:gap-[50px] 3xl:gap-[80px]" defaultValue="item-1">
            {faqData?.map((item, index) => (
              <AccordionItem key={index} value={`item-${index + 1}`} className="break-inside-avoid">
                <AccordionTrigger className="text-[11px] xl:text-[13px] 2xl:text-[15px] 3xl:text-[20px] font-medium !no-underline cursor-pointer [&>svg]:!opacity-100 [&>svg]:!text-black [&>svg]:rotate-275 [&[data-state=open]>svg]:rotate-0 ">
                  {item?.title}
                </AccordionTrigger>
                <AccordionContent>
                  <Collapsible maxHeight={220}>{renderHtml(item?.description)}</Collapsible>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
