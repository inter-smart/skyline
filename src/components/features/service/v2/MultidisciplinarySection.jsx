"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { Text } from "@/components/layout/Text";
import { Heading } from "@/components/layout/Heading";
import { renderHtml } from "@/utils/parseHtml";
// Text taller than this collapses behind "Load more" / "Load less" (client can write any amount).
const COLLAPSED_PX = 300;

export default function ProcedureSection({
    path,
    alt,
    sub_title,
    title,
    description,
    procedure_list,
    className
}) {
    const [open, setOpen] = useState(false);
    const [overflows, setOverflows] = useState(false);
    const boxRef = useRef(null);
    const boxId = useId();

    useEffect(() => {
        const el = boxRef.current;
        if (!el) return;
        const check = () => setOverflows(el.scrollHeight > COLLAPSED_PX + 8);
        check();
        const ro = new ResizeObserver(check);
        ro.observe(el);
        return () => ro.disconnect();
    }, [description, procedure_list]);

    const collapsed = overflows && !open;

    return (
        <section className="w-full py-[24px] lg:py-[32px] 2xl:py-[44px] relative z-0">

            <div className="container container-sm relative flex flex-wrap after:content-[''] after:absolute after:clear-both after:block">

                <div className={`${path ? "w-full md:w-[calc(100%-55%)] xl:w-[calc(100%-52%)]" : "w-full"}  md:pr-[25px] xl:pr-[35px] 2xl:pr-[40px] 3xl:pr-[45px] [&_li]:relative [&_li]:p-[5px] 2xl:[&_li]:p-[10px] [&_li]:pl-[30px] 2xl:[&_li]:pl-[45px]
                                [&_li]:before:absolute [&_li]:before:top-[7px] 2xl:[&_li]:before:top-[14px] [&_li]:before:left-[10px] 2xl:[&_li]:before:left-[15px] [&_li]:before:w-[12px] 2xl:[&_li]:before:w-[15px] [&_li]:before:h-[12px] 2xl:[&_li]:before:h-[15px]
                                [&_li]:before:bg-[url('/images/multiIcon.svg')] [&_li]:before:bg-no-repeat [&_li]:before:bg-contain [&_li]:before:content-[''] pl-0 max-w-full`}>
                    <Heading
                        as="h6"
                        size="heading6"
                        className=" leading-[1] font-normal tracking-[3.06px] text-center xs:text-start uppercase text-base1 mb-[6px] lg:mb-[10px]"
                    >
                        {sub_title}
                    </Heading>
                    <Heading
                        as="h2"
                        size="heading1"
                        className="text-center xs:text-start font-unna text-black !mb-[8px] !xl:mb-[10px] !2xl:mb-[10px] !3xl:mb-[10px]"
                    >
                        {title}
                    </Heading>
                    <div
                        id={boxId}
                        ref={boxRef}
                        style={collapsed ? { maxHeight: COLLAPSED_PX } : undefined}
                        className={`relative mt-[18px] xl:mt-[22px] [&_p]:!mb-[18px] [&_p]:!leading-[1.7] ${collapsed ? "overflow-hidden" : ""}`}
                    >
                        <Text
                            as="div"
                            size="text1"
                            className="text-center xs:text-start font-normal text-[#1E1E1E]">
                            {renderHtml(description)}
                        </Text>
                        {procedure_list?.map((item, index) => (
                            <div key={index} className="text-[#1E1E1E]">
                                {item?.title ? <p>{item?.description ? <strong className="font-medium">{item.title}</strong> : item.title}</p> : null}
                                {item?.description ? renderHtml(item.description) : null}
                            </div>
                        ))}
                        {collapsed ? (
                            <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[70px] bg-gradient-to-t from-white to-transparent" />
                        ) : null}
                    </div>
                    {overflows ? (
                        <button
                            type="button"
                            onClick={() => setOpen((v) => !v)}
                            aria-expanded={open}
                            aria-controls={boxId}
                            className="mt-[8px] inline-flex items-center gap-[6px] text-[14px] font-medium uppercase tracking-[0.5px] text-base1 hover:text-base2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base1 md:text-[13px] 2xl:text-[15px]"
                        >
                            {open ? "Load less" : "Load more"}
                            <svg aria-hidden="true" viewBox="0 0 12 8" className={`h-[8px] w-[12px] transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M1 1.5 6 6.5 11 1.5" /></svg>
                        </button>
                    ) : null}
                </div>

                {path ? <div className="w-full md:sticky md:top-28 md:w-[55%] md:self-start xl:w-[52%]">
                    <div className="aspect-[805/495] w-full overflow-hidden rounded-[4px]">
                        <Image
                            src={path}
                            alt={alt? alt: "Image"}
                            width={805}
                            height={495}
                            className="w-full h-full object-cover hover:scale-105 transition-all duration-400"
                        />
                    </div>
                </div> : null}
            </div>
        </section>
    );
}