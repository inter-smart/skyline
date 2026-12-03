"use client";

import Image from "next/image";
import { Heading } from "@/components/layout/Heading";
import { Text } from "@/components/layout/Text";
import { pickCols } from "./ui";
import Collapsible from "@/components/common/Collapsible";
import { parseDescriptionToListItems, renderHtml } from "@/utils/parseHtml";

const Disciplinary_list = [
  {
    media: { path: "/images/chooseIcon01.svg", alt: "choose-link" },
    slNo: "01",
    title: "Initial Consultation",
    procedureList: ["Full history, review of symptoms, and examination", "Arrangement of any urgent tests or scans"],
  },
  {
    media: { path: "/images/chooseIcon02.svg", alt: "choose-link" },
    slNo: "02",
    title: "Diagnosis & Staging",
    procedureList: ["Rapid access to imaging, biopsy, and pathology", "Clarified diagnosis with discussion of next steps"],
  },
  {
    media: { path: "/images/chooseIcon03.svg", alt: "choose-link" },
    slNo: "03",
    title: "Treatment Plan",
    procedureList: ["Explanation of options, risks, and benefits", "Decision-making support with compassionate guidance"],
  },
  {
    media: { path: "/images/chooseIcon04.svg", alt: "choose-link" },
    slNo: "04",
    title: "Ongoing Monitoring",
    procedureList: ["Regular reviews, treatment evaluation, and follow-up scans", "Access to holistic and emotional support resources"],
  },
  {
    media: { path: "/images/chooseIcon04.svg", alt: "choose-link" },
    slNo: "05",
    title: "Follow-Up & Recovery",
    procedureList: ["Full history, review of symptoms, and examination", "Arrangement of any urgent tests or scans"],
  },
];

export default function PatientJourneySection({ sub_title, title, description, Disciplinary_list }) {
  return (
    <section className="w-full py-[24px] lg:py-[32px] 2xl:py-[44px] relative z-0">
      <div className="container container-sm">
        {/* LEFT CONTENT */}
        <div
          className={`w-full [&_p,&_li]:3xl:text-[18px] [&_p,&_li]:2xl:text-[17px] [&_p,&_li]:lg:text-[15px] [&_p,&_li]:text-[13px] [&_li]:relative [&_li]:pl-[25px] [&_li]:inline-block [&_li]:before:absolute [&_li]:before:top-[4px] [&_li]:before:left-0 [&_li]:before:w-[2.667px] [&_li]:before:h-[2.667px] [&_li]:before:bg-[#00335B] [&_li]:before:content-['']
                 pl-0 max-w-full mb-[16px] xl:mb-[24px]`}
        >
          <Heading
            as="h6"
            size="heading6"
            className="leading-[1] font-normal tracking-[3.06px] text-center xs:text-start uppercase text-base1 mb-[6px] lg:mb-[10px]"
          >
            {sub_title}
          </Heading>
          <Heading
            as="h1"
            size="heading1"
            className="text-center xs:text-start font-unna text-black mb-[15px] sm:mb-[15px] xl:mb-[20px] 2xl:mb-[30px] lg:whitespace-nowrap"
          >
            {title}
          </Heading>
          <Collapsible maxHeight={200} className="max-w-[760px]">
            <Text as="div" size="text1" className="text-center xs:text-start font-normal text-[#1E1E1E] !text-[13px] lg:!text-[15px] 2xl:!text-[17px] 3xl:!text-[18px]">
              {renderHtml(description)}
            </Text>
          </Collapsible>
        </div>

        {/* RIGHT CONTENT (SLIDER) */}
        <div className="w-full">
          <div
            className="flex flex-wrap justify-center gap-[var(--g)] [--g:10px] xl:[--g:15px]"
            style={{ "--c": pickCols(Disciplinary_list.length, 4) }}
          >
            {Disciplinary_list.map((item, index) => {
              const menuItem = `
                ${index % 2 === 0 ? "text-white before:bg-white " : "text-[#671448] before:bg-[#671448] "}
                w-full relative text-[12px] 2xl:text-[14px] 3xl:text-[16px]  pl-[15px]
                before:absolute  before:left-0 before:w-[3px] 2xl:before:w-[5px]
                before:top-[8px] before:h-[3px] 2xl:before:h-[5px] before:rounded-full
                before:bg-no-repeat before:bg-contain before:content-[''] block mb-[6px]
                xl:mb-[10px] 3xl:mb-[15px] [&>*]:text-[12px] [&>*]:2xl:text-[14px] [&>*]:3xl:text-[16px]
              `;

              return (
                <div key={index} className="flex basis-full pt-[15px] xl:pt-[25px] 2xl:pt-[30px] 3xl:pt-[35px] sm:basis-[calc((100%-var(--g))/2)] lg:basis-[calc((100%-(var(--c)-1)*var(--g))/var(--c))]">
                  <div
                    className={`w-full h-full group p-[15px_10px_25px] xl:p-[15px_10px_35px] 2xl:p-[20px_15px_45px] 3xl:p-[25px_15px_55px] 
                      overflow-hidden rounded-[4px] relative transition-transform duration-400 hover:-translate-y-[15px] xl:hover:-translate-y-[25px] 2xl:hover:-translate-y-[30px] 3xl:hover:-translate-y-[35px]
                      ${index % 2 === 0 ? "bg-[#671448]" : "bg-[rgba(103,20,72,0.17)]"}`}
                  >
                    <div
                      className={`${
                        index % 2 === 0 ? "border-b border-white/50" : "border-b border-[rgba(103,20,72,0.17)]"
                      } w-full flex items-end pb-[10px] mb-[10px] xl:mb-[14px] 2xl:mb-[20px]`}
                    >
                      <div
                        className={`${
                          index % 2 === 0 ? "text-[rgba(255,255,255,0.66)]" : "text-[rgba(103,20,72,0.36)]"
                        } text-[18px] sm:text-[20px] md:text-[25px] lg:text-[30px] xl:text-[35px] 2xl:text-[40px] 3xl:text-[45px] font-light leading-[1] capitalize`}
                      >
                        {(index + 1).toString().padStart(2, "0")}
                      </div>
                      <div className="pl-[10px]">
                        <Heading
                          as="h5"
                          size="heading5"
                          className={`${index % 2 === 0 ? "text-white" : "text-[#671448]"} text-center xs:text-start font-medium`}
                        >
                          {item?.title}
                        </Heading>
                      </div>
                    </div>

                    {/* Procedure list */}
                    <Collapsible
                      maxHeight={170}
                      fade={index % 2 === 0 ? "from-[#671448]" : "from-[#e5d7e0]"}
                      buttonClassName={index % 2 === 0 ? "!text-white hover:!text-white/80" : ""}
                    >
                      <ul>{parseDescriptionToListItems(item?.description, menuItem)}</ul>
                    </Collapsible>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
