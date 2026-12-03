import Image from "next/image";
import { Text } from "@/components/layout/Text";
import { Heading } from "@/components/layout/Heading";
import { renderHtml } from "@/utils/parseHtml";
import { lines } from "./ui";
import Collapsible from "@/components/common/Collapsible";

// A line carrying a £ fee becomes a row: name + detail on the left, fee in large type on the right.
const FEE = /£\s?\d[\d,]*(?:\.\d{1,2})?/;

function FeeRows({ html }) {
  return (
    <ul className="divide-y divide-[#212121]/10">
      {lines(html).map((l, i) => {
        const m = l.match(FEE);
        if (!m) {
          return (
            <li key={i} className="relative py-[12px] pl-[24px] text-[12px] leading-[1.55] text-[#4B4B4B] before:absolute before:left-0 before:top-[16px] before:h-[10px] before:w-[10px] before:bg-[url('/images/tick.svg')] before:bg-contain before:bg-no-repeat before:content-[''] xl:text-[14px] 2xl:text-[16px]">
              {l}
            </li>
          );
        }
        const name = l.slice(0, m.index).replace(/[\s:–-]+$/, "");
        const detail = l.slice(m.index + m[0].length).replace(/^[\s:–-]+/, "").trim();
        return (
          <li key={i} className="flex items-start justify-between gap-[16px] py-[14px] xl:py-[18px]">
            <div className="min-w-0">
              <span className="block text-[14px] font-medium leading-[1.35] text-[#212121] xl:text-[16px] 2xl:text-[19px]">{name}</span>
              {detail ? <span className="mt-[4px] block max-w-[460px] text-[12px] leading-[1.55] text-[#4B4B4B] xl:text-[13px] 2xl:text-[15px]">{detail}</span> : null}
            </div>
            <span className="flex-none font-unna text-[28px] leading-none text-base1 tabular-nums xl:text-[36px] 2xl:text-[44px]">{m[0].replace(/\s/g, "")}</span>
          </li>
        );
      })}
    </ul>
  );
}

export default function PricingInsuranceSection({ sub_title, title, description, plan_benefit_list, note_label, note_text, image }) {
  return (
    <section className="relative z-0 w-full bg-white py-[24px] lg:py-[32px] 2xl:py-[44px]">
      <div className="container">
        <div className="mb-[16px] max-w-[760px] xl:mb-[24px] 2xl:max-w-[860px]">
          {sub_title ? (
            <Heading as="h6" size="heading6" className="mb-[6px] font-normal uppercase leading-[1] tracking-[3.06px] text-base1 lg:mb-[10px]">
              {sub_title}
            </Heading>
          ) : null}
          <Heading as="h2" size="heading1" className="font-unna text-black">
            {title}
          </Heading>
          <Collapsible maxHeight={200}>
            <Text as="div" size="text1" className="font-normal text-[#1E1E1E]">
              {renderHtml(description)}
            </Text>
          </Collapsible>
        </div>

        <div className={`grid gap-[12px] xl:gap-[20px] ${image ? "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" : ""}`}>
          {image ? (
            <div>
              <div className="relative min-h-[240px] overflow-hidden rounded-[12px] max-lg:rounded-b-none bg-[#e9e9e9] lg:min-h-[420px]">
                <Image src={image} alt="" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-base2/70 via-transparent via-50% to-transparent" />
                {note_text ? (
                  <p className="absolute inset-x-0 bottom-0 !mb-0 hidden max-h-[60%] overflow-y-auto p-[16px] text-[12px] leading-[1.55] text-white xl:p-[24px] xl:text-[14px] 2xl:text-[16px] lg:block">
                    {note_label ? <b className="font-medium">{note_label} </b> : null}
                    {note_text}
                  </p>
                ) : null}
              </div>
              {/* phone/tablet: note sits on a solid dark panel under the photo so it is always readable */}
              {note_text ? (
                <div className="rounded-b-[12px] bg-base2 p-[16px] lg:hidden">
                  <Collapsible maxHeight={140} fade="from-base2" buttonClassName="!text-white hover:!text-white/80">
                    <p className="!mb-0 text-[15px] leading-[1.6] text-white">
                      {note_label ? <b className="font-medium">{note_label} </b> : null}
                      {note_text}
                    </p>
                  </Collapsible>
                </div>
              ) : null}
            </div>
          ) : null}

          <div className={`grid gap-[12px] xl:gap-[20px] ${!image && (plan_benefit_list?.length || 0) > 1 ? "md:grid-cols-2" : ""}`}>
            {plan_benefit_list?.map((item, i) => (
              <div key={i} className="rounded-[12px] bg-[#F6F6F6] p-[18px] xl:p-[26px]">
                <Heading as="h3" size="heading6" className="mb-[4px] border-b border-base1/25 pb-[10px] font-medium leading-[1.2] text-base1">
                  {item?.title}
                </Heading>
                <Collapsible maxHeight={340} fade="from-[#F6F6F6]">
                  <FeeRows html={item?.description} />
                </Collapsible>
              </div>
            ))}
          </div>
        </div>

        {note_text && !image ? (
          <Collapsible maxHeight={150} className="mt-[16px] max-w-[900px] xl:mt-[24px]">
            <p className="!mb-0 text-[12px] leading-[1.6] text-[#4B4B4B] xl:text-[14px] 2xl:text-[16px]">
              {note_label ? <b className="font-medium text-[#212121]">{note_label} </b> : null}
              {note_text}
            </p>
          </Collapsible>
        ) : null}
      </div>
    </section>
  );
}
