"use client";
import { Heading } from "@/components/layout/Heading";
import { Text } from "@/components/layout/Text";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cardHover, focusRing, lines } from "./ui";
import { renderHtml } from "@/utils/parseHtml";
import { serviceExtras } from "@/data/serviceExtras";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Collapsible from "@/components/common/Collapsible";

// Site arrow, shown on items that open an inner page
const ARROW_PATH = "M8.28555 0.119972C8.12709 0.280054 8.12669 0.540068 8.28555 0.70015L11.6143 4.06224L0.406284 4.06224C0.182 4.06224 -2.05418e-07 4.2459 -1.95508e-07 4.47261C-1.85598e-07 4.69933 0.182034 4.88298 0.406284 4.88298L11.6143 4.88298L8.28596 8.24507C8.12709 8.40515 8.12709 8.66517 8.28596 8.82525C8.44483 8.98533 8.702 8.98533 8.86046 8.82525L12.8824 4.76272C13.0392 4.60426 13.0392 4.34059 12.8824 4.18213L8.86046 0.1196C8.7016 -0.0405157 8.44442 -0.0405151 8.28555 0.119972C8.44442 -0.0405151 8.12709 0.280054 8.28555 0.119972Z";
const Arrow = () => (
  <svg aria-hidden="true" width="13" height="9" viewBox="0 0 13 9" className="ml-[10px] inline-block w-[11px] flex-none fill-base1 transition-transform duration-200 group-hover/link:translate-x-[4px] xl:w-[13px] 2xl:w-[15px]">
    <path d={ARROW_PATH} />
  </svg>
);

const cardCls = `group/link relative flex h-full w-full items-start gap-[12px] rounded-[8px] bg-white p-[15px] xl:p-[20px] 3xl:p-[25px] text-[13px] lg:text-[14px] xl:text-[15px] 2xl:text-[17px] 3xl:text-[19px] font-medium leading-[1.4] text-[#212121] ${cardHover}`;
const bulletIcon = <span aria-hidden="true" className="mt-[3px] h-[16px] w-[14px] flex-none bg-[url('/images/expertIcon.svg')] bg-contain bg-no-repeat 2xl:h-[18px] 2xl:w-[16px]" />;

// "Attention, concentration and hyperactivity." -> three boxes. Real <li> lists are used as they are.
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
function boxes(html, fallback) {
  const ls = lines(html);
  const out = ls.length > 1 ? ls : (ls[0] || "").replace(/[.\s]+$/, "").split(/,\s*/).flatMap((x, i, arr) => (i === arr.length - 1 && arr.length > 1 ? x.split(/\s+(?:and|or)\s+/) : [x]));
  const clean = out.map((t) => cap(t.trim())).filter(Boolean);
  return clean.length ? clean : [fallback];
}

// The arrow sits on the cards (not on the tab names) and links to the inner page when one exists.
function Cards({ list, href }) {
  return (
    <ul className="grid grid-cols-1 gap-[10px] sm:grid-cols-2 lg:grid-cols-3 2xl:gap-[15px]">
      {list.map((t, i) => (
        <li key={i} className="flex">
          {href ? (
            <Link href={href} className={`${cardCls} ${focusRing}`}>
              {bulletIcon}
              <span className="flex-1">{t}</span>
              <Arrow />
            </Link>
          ) : (
            <div className={cardCls}>
              {bulletIcon}
              <span className="flex-1">{t}</span>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function ConditionSection({ sub_title, title, description, conditionData, slug, children }) {
  return (
    <section className="py-[24px] lg:py-[32px] 2xl:py-[44px] bg-[#F6F6F6]">
      <div className="container">
        <div
          className={`w-full [&_p,&_li]:3xl:text-[18px] [&_p,&_li]:2xl:text-[16px] [&_p,&_li]:xl:text-[14px] [&_p,&_li]:text-[12px] [&_li]:relative [&_li]:pl-[25px] [&_li]:inline-block
                                [&_li]:before:absolute [&_li]:before:top-[4px] [&_li]:before:left-0 [&_li]:before:w-[15px] [&_li]:before:h-[17px]
                                [&_li]:before:bg-[url('/images/expertIcon.svg')] [&_li]:before:bg-no-repeat [&_li]:before:bg-contain [&_li]:before:content-[''] pt-[0px]
                                 pl-0 mb-[16px] xl:mb-[24px] max-w-full`}
        >
          <Heading
            as="h6"
            size="heading6"
            className=" leading-[1] font-normal tracking-[3.06px] text-center xs:text-start uppercase text-base1 mb-[6px] lg:mb-[10px]"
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
          {description ? (
            <Collapsible maxHeight={200} fade="from-[#F6F6F6]" className="max-w-[760px]">
              <Text as="div" size="text1" className="text-center xs:text-start font-normal text-[#1E1E1E]">
                {renderHtml(description)}
              </Text>
            </Collapsible>
          ) : null}
        </div>
        <Groups items={conditionData} slug={slug} />
        {children}
      </div>
    </section>
  );
}

// Tab names as a slider: swipe/scroll or use the arrows.
function TabSlider({ items }) {
  const ref = useRef(null);
  const [edge, setEdge] = useState({ prev: false, next: false, over: false });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const sync = () => setEdge({ over: el.scrollWidth > el.clientWidth + 4, prev: el.scrollLeft > 4, next: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      el.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [items.length]);
  const go = (d) => ref.current?.scrollBy({ left: d * ref.current.clientWidth * 0.7, behavior: "smooth" });
  const btn = "flex h-[32px] w-[32px] flex-none cursor-pointer items-center justify-center rounded-full bg-base2 text-white transition-opacity hover:bg-base1 disabled:cursor-default disabled:opacity-30 xl:h-[40px] xl:w-[40px]";
  return (
    <div className="flex items-center gap-[8px] xl:gap-[12px]">
      {edge.over ? <button type="button" aria-label="Previous conditions" disabled={!edge.prev} onClick={() => go(-1)} className={`${btn} ${focusRing}`}>
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[14px] w-[14px]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 6-6 6 6 6" /></svg>
      </button> : null}
      <TabsList ref={ref} className="h-auto min-w-0 flex-1 flex-nowrap justify-start gap-[8px] overflow-x-auto scroll-smooth rounded-none bg-transparent p-[2px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((it, i) => (
          <TabsTrigger
            key={i}
            value={String(i)}
            className={`h-auto flex-none cursor-pointer rounded-full border border-base1/25 bg-white px-[16px] py-[8px] text-[12px] font-medium text-[#212121] transition-colors hover:border-base1 data-[state=active]:border-base1 data-[state=active]:bg-base1 data-[state=active]:text-white data-[state=active]:shadow-none xl:px-[22px] xl:py-[11px] xl:text-[14px] 2xl:text-[16px] ${focusRing}`}
          >
            {it?.title}
          </TabsTrigger>
        ))}
      </TabsList>
      {edge.over ? <button type="button" aria-label="Next conditions" disabled={!edge.next} onClick={() => go(1)} className={`${btn} ${focusRing}`}>
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[14px] w-[14px]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg>
      </button> : null}
    </div>
  );
}

// Flat CMS items (one sentence each): cards, in labelled groups where the service defines them.
function GroupedCards({ items, slug }) {
  const defs = serviceExtras[slug]?.conditionGroups || [{ title: null }];
  const used = new Set();
  const groups = defs.map((g, i) => {
    const list = g.items
      ? items.filter((it) => g.items.includes(it.title))
      : i === defs.length - 1
        ? items.filter((it) => !defs.some((d) => d.items?.includes(it.title)))
        : [];
    list.forEach((it) => used.add(it));
    return { title: g.title, list };
  });
  return (
    <div className="flex flex-col gap-[20px] xl:gap-[32px]">
      {groups.filter((g) => g.list.length).map((g, gi) => (
        <div key={gi}>
          {g.title ? <h3 className="mb-[12px] font-unna text-[20px] leading-[1.15] text-[#212121] lg:text-[24px] xl:mb-[18px] xl:text-[28px] 2xl:text-[34px]">{g.title}</h3> : null}
          <ul className="grid grid-cols-1 gap-[10px] sm:grid-cols-2 lg:grid-cols-3 2xl:gap-[15px]">
            {g.list.map((it, i) => {
              const href = it?.sub_service ? `/service/${slug}/${it.sub_service.slug}` : null;
              const body = (
                <>
                  <span className="flex items-start justify-between gap-[10px] text-[14px] font-medium leading-[1.3] xl:text-[16px] 2xl:text-[20px]">
                    <span className={href ? "text-base1" : ""}>{it.title}</span>
                    {href ? <Arrow /> : null}
                  </span>
                  <Collapsible maxHeight={130} className="mt-[8px]">
                    <span className="block text-[12px] font-normal leading-[1.6] text-[#4B4B4B] xl:text-[14px] 2xl:text-[16px]">{lines(it.description).join(" ")}</span>
                  </Collapsible>
                </>
              );
              const cls = `group/link block h-full w-full rounded-[8px] bg-white p-[15px] xl:p-[20px] 3xl:p-[25px] ${cardHover}`;
              return (
                <li key={i} className="flex">
                  {href ? <Link href={href} className={`${cls} ${focusRing}`}>{body}</Link> : <div className={cls}>{body}</div>}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Groups({ items = [], slug }) {
  if (!items.length) return null;
  if (!items.some((it) => lines(it?.description).length > 1)) return <GroupedCards items={items} slug={slug} />;
  return (
    <Tabs defaultValue="0" className="gap-[20px] xl:gap-[30px]">
      <TabSlider items={items} />
      {items.map((it, i) => (
        <TabsContent key={i} value={String(i)} className="flex flex-col gap-[16px] xl:gap-[24px] data-[state=active]:animate-in data-[state=active]:fade-in-0 data-[state=active]:slide-in-from-bottom-2 motion-reduce:animate-none">
          <h3 className="font-unna text-[20px] leading-[1.15] text-[#212121] lg:text-[24px] xl:text-[28px] 2xl:text-[34px]">{it?.title}</h3>
          <Collapsible maxHeight={380} fade="from-[#F6F6F6]">
            <Cards list={boxes(it?.description, it?.title)} href={it?.sub_service ? `/service/${slug}/${it.sub_service.slug}` : null} />
          </Collapsible>
        </TabsContent>
      ))}
    </Tabs>
  );
}
