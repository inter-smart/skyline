import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heading } from "@/components/layout/Heading";
import InnerHero from "@/components/common/InnerHero";
import ConsultantsBand from "./ConsultantsBand";
import { renderHtml } from "@/utils/parseHtml";
import MoreList from "./MoreList";
import { gbp } from "@/data/priceList";
import { FadeUp, ImageReveal, Item, LineGrow, ParallaxBg, Price, Stagger } from "./motion";
import {
  Arrow,
  Btn,
  btnOutline,
  btnSolid,
  bullet,
  cardHover,
  cardOf,
  cardText,
  focusRing,
  gridOf,
  hasRealImages,
  itemTitle,
  lines,
  plain,
  Section,
  SectionHead,
  textLink,
} from "./ui";

const bodyText = "text-[13px] lg:text-[15px] 2xl:text-[17px] 3xl:text-[18px] text-[#1E1E1E] leading-[1.6]";

/* ── Hero: the site's own InnerHero (same type, spacing, alignment as every inner page) with the booking CTA inside ── */
export function ServiceHero({ sub_title, title, description, image, image_mobile, alt, buttons }) {
  return (
    <InnerHero tall type="image" path={image || "/images/serviceDetailBg.jpg"} path_mob={image_mobile || image || "/images/serviceDetailBg.jpg"} alt={alt} sub_title={sub_title} title={title} description={description}>
      {buttons?.length ? (
        <ul className="mt-[18px] flex flex-wrap justify-center gap-[8px] sm:justify-start xl:mt-[26px] xl:w-[960px] 2xl:w-[1240px] xl:max-w-[calc(100vw-140px)] xl:gap-[12px]">
          {buttons.map((b, i) => (
            <Fragment key={`${b.text}-${i}`}>
              <li className="max-w-full">
                <Link href={b.link} {...(/^https?:/.test(b.link) ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`btn-base1 hover max-w-full whitespace-normal text-center max-sm:h-auto max-sm:min-h-[32px] max-sm:py-[8px] max-sm:!leading-[1.3] sm:whitespace-nowrap ${focusRing}`}>
                  {(() => {
                    // "ADHD Assessment £995": the amount is shown in bold, as on the approved page
                    const m = b.text.match(/^(.*?)\s*(£\s?\d[\d,]*(?:\.\d{1,2})?)\s*$/);
                    return m && m[1] ? (
                      <span>
                        {m[1]}
                        <b className="ml-[8px] whitespace-nowrap font-semibold">{m[2].replace(/\s/g, "")}</b>
                      </span>
                    ) : (
                      b.text
                    );
                  })()}
                </Link>
              </li>
              {/* desktop: start a new row after every 3rd button (rows still wrap further if they run out of space) */}
              {(i + 1) % 3 === 0 && i < buttons.length - 1 ? <li aria-hidden="true" className="hidden h-0 basis-full xl:block" /> : null}
            </Fragment>
          ))}
        </ul>
      ) : null}
    </InnerHero>
  );
}

/* ── t1 featured: copy + revealed image, alternating side ── */
export function Featured({ section, alt, flip }) {
  const c = section?.service_section_cms || {};
  return (
    <Section alt={alt}>
      <div className="grid items-center gap-[20px] md:grid-cols-2 xl:gap-[50px]">
        <div className={flip ? "md:order-2" : ""}>
          <SectionHead sub_title={section?.title} title={c.title} className="!mb-0" />
          {c.description ? <FadeUp delay={0.08}>{renderHtml(c.description)}</FadeUp> : null}
          {c.button_text && c.button_link ? (
            <FadeUp delay={0.14} className="mt-[12px] xl:mt-[16px]">
              <Btn href={c.button_link} className={btnSolid}>
                {c.button_text}
              </Btn>
            </FadeUp>
          ) : null}
        </div>
        {c.image_value ? (
          <ImageReveal className={`relative aspect-[4/3] rounded-[10px] ${flip ? "md:order-1" : ""}`}>
            <Image src={c.image_value} alt={c.image_alt_text_value || ""} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
          </ImageReveal>
        ) : null}
      </div>
    </Section>
  );
}

/* ── t2 why choose / t5 methods ─────────────────────── */
export function ChecklistSplit({ section, alt }) {
  const c = section?.service_section_cms || {};
  const items = section?.service_section_items || [];
  return (
    <Section alt={alt}>
      <div className="grid gap-[20px] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] xl:gap-[50px]">
        <div className="md:sticky md:top-28 md:self-start">
          <SectionHead sub_title={section?.title} title={c.title} desc={c.description ? renderHtml(c.description) : null} className="!mb-0" />
        </div>
        <Stagger as="ul" className="grid content-start gap-[10px] 2xl:gap-[15px]">
          {items.map((it) => {
            const sub = lines(it.description, 3);
            return (
              <Item key={it.id} as="li" className={`${cardOf(alt)} ${cardHover}`}>
                <h3 className={`${itemTitle} ${bullet}`}>{it.title}</h3>
                {sub.length ? (
                  <ul className={`mt-[8px] grid gap-[4px] pl-[22px] 2xl:pl-[26px] ${cardText}`}>
                    {sub.map((l) => (
                      <li key={l}>{plain(l, 140)}</li>
                    ))}
                  </ul>
                ) : null}
              </Item>
            );
          })}
        </Stagger>
      </div>
    </Section>
  );
}

/* ── t3 conditions ──────────────────────────────────── */
export function Conditions({ section, alt, slug }) {
  const c = section?.service_section_cms || {};
  const items = section?.service_section_items || [];
  const g = gridOf(items.length, 3);
  return (
    <Section alt={alt} id="conditions">
      <SectionHead sub_title={section?.title} title={c.title} desc={c.description ? renderHtml(c.description) : null} />
      <Stagger as="ul" className={g.wrap}>
        {items.map((it) => {
          const href = it?.sub_service?.slug ? `/service/${slug}/${it.sub_service.slug}` : null;
          const all = lines(it.description);
          const body = (
            <>
              <div className="flex items-start justify-between gap-[10px]">
                <h3 className={`${itemTitle} ${href ? "text-base1" : ""}`}>{it.title}</h3>
                {href ? <Arrow className="mt-[4px] text-base1 transition-transform duration-200 group-hover:translate-x-[4px]" /> : null}
              </div>
              {all.length ? <MoreList items={all} limit={4} /> : null}
            </>
          );
          return (
            <Item key={it.id} as="li" className={g.item}>
              {href ? (
                <Link href={href} className={`group block w-full ${cardOf(alt)} ${cardHover} ${focusRing}`}>
                  {body}
                </Link>
              ) : (
                <div className={`w-full ${cardOf(alt)} ${cardHover}`}>{body}</div>
              )}
            </Item>
          );
        })}
      </Stagger>
    </Section>
  );
}

/* ── t4 treatments ──────────────────────────────────── */
export function Treatments({ section, alt, slug }) {
  const c = section?.service_section_cms || {};
  const items = section?.service_section_items || [];
  const withImages = hasRealImages(items);
  const g = gridOf(items.length, 3);
  return (
    <Section alt={alt}>
      <SectionHead sub_title={section?.title} title={c.title} />
      <Stagger as="ul" className={g.wrap}>
        {items.map((it) => {
          const href = it?.sub_service?.slug ? `/service/${slug}/${it.sub_service.slug}` : null;
          const pts = lines(it.description);
          const inner = (
            <>
              {withImages && it.image_value ? (
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#e9e9e9]">
                  <Image src={it.image_value} alt={it.image_alt_text_value || ""} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.06]" />
                </div>
              ) : null}
              <div className="flex flex-1 flex-col p-[15px] xl:p-[20px] 3xl:p-[25px]">
                <h3 className={itemTitle}>{it.title}</h3>
                {pts.length ? <MoreList items={pts} limit={4} /> : null}
                {href ? (
                  <span className={`${textLink} mt-auto pt-[14px]`}>
                    Learn more <Arrow className="transition-transform duration-200 group-hover:translate-x-[4px]" />
                  </span>
                ) : null}
              </div>
            </>
          );
          const cls = `group flex w-full flex-col overflow-hidden rounded-[8px] ${alt ? "bg-white" : "bg-[#F6F6F6]"} ${cardHover}`;
          return (
            <Item key={it.id} as="li" className={g.item}>
              {href ? (
                <Link href={href} className={`${cls} ${focusRing}`}>
                  {inner}
                </Link>
              ) : (
                <div className={cls}>{inner}</div>
              )}
            </Item>
          );
        })}
      </Stagger>
    </Section>
  );
}

/* ── t6 multidisciplinary: split panel, alternating light / dark and image side ── */
export function Multidisciplinary({ section, alt, n = 0 }) {
  const c = section?.service_section_cms || {};
  const items = section?.service_section_items || [];
  const dark = n % 2 === 1;
  const imageLeft = n % 2 === 1;
  return (
    <Section alt={alt}>
      <div className={`grid overflow-hidden rounded-[10px] md:grid-cols-2 ${dark ? "bg-base2" : alt ? "bg-white" : "bg-[#F6F6F6]"}`}>
        <div className={`flex flex-col justify-center p-[20px] sm:p-[28px] xl:p-[44px] 2xl:p-[56px] ${imageLeft ? "md:order-2" : ""}`}>
          <SectionHead sub_title={section?.title} title={c.title} desc={c.description ? renderHtml(c.description) : null} light={dark} className="!mb-[14px]" />
          <Stagger as="ul" className="grid gap-[10px] 2xl:gap-[14px]">
            {items.map((it) => {
              const first = lines(it.description, 1)[0];
              return (
                <Item
                  key={it.id}
                  as="li"
                  className={`${cardText} ${dark ? "relative pl-[18px] !text-white before:absolute before:left-0 before:top-[0.65em] before:h-[7px] before:w-[7px] before:rounded-full before:bg-white/80 before:content-['']" : `${bullet} !text-[#212121]`}`}
                >
                  <b className="font-medium">{it.title}</b>
                  {first ? <span className={dark ? "text-white/75" : "text-[#4B4B4B]"}> – {plain(first, 110)}</span> : null}
                </Item>
              );
            })}
          </Stagger>
        </div>
        {c.image_value ? (
          <ImageReveal className={`relative min-h-[240px] sm:min-h-[300px] md:min-h-[360px] ${imageLeft ? "md:order-1" : ""}`}>
            <Image src={c.image_value} alt={c.image_alt_text_value || ""} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
          </ImageReveal>
        ) : null}
      </div>
    </Section>
  );
}

/* ── t7 patient journey: steps joined by a line that draws in ── */
export function Journey({ section, alt }) {
  const c = section?.service_section_cms || {};
  const items = section?.service_section_items || [];
  const g = gridOf(items.length, 4);
  return (
    <Section alt={alt}>
      <SectionHead sub_title={section?.title} title={c.title} desc={c.description ? renderHtml(c.description) : null} />
      <Stagger as="ol" className={g.wrap}>
        {items.map((it, i) => (
          <Item key={it.id} as="li" className={`${g.item} flex-col`}>
            <div className="mb-[10px] flex items-center gap-[10px]">
              <span aria-hidden="true" className="grid h-[28px] w-[28px] flex-none place-items-center rounded-full bg-base2 text-[12px] font-medium text-white 2xl:h-[34px] 2xl:w-[34px] 2xl:text-[14px]">
                {i + 1}
              </span>
              {i < items.length - 1 ? <LineGrow className="h-px flex-1 bg-base1/30 max-sm:hidden" /> : null}
            </div>
            <div className={`flex-1 ${cardOf(alt)} ${cardHover}`}>
              <h3 className={itemTitle}>{it.title}</h3>
              {it.description ? <p className={`mt-[6px] !mb-0 ${cardText}`}>{plain(it.description, 240)}</p> : null}
            </div>
          </Item>
        ))}
      </Stagger>
    </Section>
  );
}

/* ── t8 consultants: the site's own section, spacing trimmed ── */
export function Consultants({ section, consultants }) {
  if (!consultants?.length) return null;
  const c = section?.service_section_cms || {};
  return <ConsultantsBand pre_title={section?.title} title={c.title} description={c.description} consultants={consultants} />;
}

/* ── t9 pricing: CMS lines parsed into fee rows, prices count up ── */
const PRICE = /£\s?\d[\d,]*(?:\.\d{1,2})?/;

function parsePricing(html) {
  const rows = [];
  const notes = [];
  for (const l of lines(html)) {
    const m = l.match(PRICE);
    if (!m) {
      if (l.length > 2) notes.push(l);
      continue;
    }
    const before = l.slice(0, m.index).replace(/[\s:–-]+$/, "");
    const after = l.slice(m.index + m[0].length).replace(/^[\s:–-]+/, "").trim();
    rows.push({ name: before || after, detail: before ? after : "", price: m[0].replace(/\s/g, "") });
  }
  return { rows, notes };
}

export function Pricing({ section, alt }) {
  const c = section?.service_section_cms || {};
  const items = section?.service_section_items || [];
  const g = gridOf(items.length, 2);
  return (
    <Section alt={alt} id="pricing">
      <SectionHead sub_title={section?.title} title={c.title} desc={c.description ? renderHtml(c.description) : null}>
        <Btn href="/price-list" className={btnOutline}>
          Full price list
        </Btn>
      </SectionHead>
      <Stagger as="div" className={g.wrap}>
        {items.map((it) => {
          const { rows, notes } = parsePricing(it.description);
          return (
            <Item key={it.id} as="div" className={g.item}>
              <div className={`w-full ${cardOf(alt)} ${cardHover} xl:!p-[25px]`}>
                {it.title ? <h3 className={`${itemTitle} mb-[6px]`}>{plain(it.title).replace(/[:\s]+$/, "")}</h3> : null}
                {rows.length ? (
                  <ul>
                    {rows.map((r, i) => (
                      <li key={i} className="flex items-baseline justify-between gap-[20px] border-b border-[#ececec] py-[12px] last:border-b-0 2xl:py-[16px]">
                        <span className="text-[13px] leading-snug text-[#212121] xl:text-[15px] 2xl:text-[17px]">
                          {r.name}
                          {r.detail ? <small className={`mt-[2px] block ${cardText}`}>{r.detail}</small> : null}
                        </span>
                        <Price value={r.price} className="flex-none font-unna text-[22px] not-italic leading-none text-base1 tabular-nums xl:text-[26px] 2xl:text-[32px]" />
                      </li>
                    ))}
                  </ul>
                ) : null}
                {notes.length ? (
                  <ul className={`grid gap-[6px] ${rows.length ? "mt-[12px]" : "mt-[6px]"} ${cardText}`}>
                    {notes.slice(0, 8).map((n, i) => (
                      <li key={i} className={bullet}>
                        {n}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </Item>
          );
        })}
      </Stagger>
    </Section>
  );
}

/* ── t10 FAQ: native accordion cards ────────────────── */
export function Faq({ section, alt }) {
  const c = section?.service_section_cms || {};
  const items = section?.service_section_items || [];
  if (!items.length) return null;
  return (
    <Section alt={alt} id="faq">
      <SectionHead sub_title={section?.title} title={c.title} desc={c.description ? renderHtml(c.description) : null} />
      <Stagger as="div" className="lg:columns-2 lg:gap-[30px] xl:gap-[40px]">
        {items.map((it) => (
          <Item key={it.id} as="div" className="mb-[10px] break-inside-avoid 2xl:mb-[15px]">
            <details className={`group rounded-[8px] ${alt ? "bg-white" : "bg-[#F6F6F6]"} transition-shadow duration-200 open:shadow-[0_8px_22px_rgba(0,51,91,0.1)]`}>
              <summary className={`flex cursor-pointer list-none items-center justify-between gap-[15px] px-[15px] py-[14px] text-[12px] font-medium text-[#212121] xl:px-[20px] xl:text-[14px] 2xl:text-[16px] 3xl:px-[25px] 3xl:text-[18px] [&::-webkit-details-marker]:hidden ${focusRing}`}>
                {it.title}
                <span aria-hidden="true" className="relative h-[12px] w-[12px] flex-none text-base1">
                  <span className="absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 bg-current" />
                  <span className="absolute left-1/2 top-0 h-full w-[1.5px] -translate-x-1/2 bg-current transition-transform duration-200 group-open:scale-y-0" />
                </span>
              </summary>
              <div className="px-[15px] pb-[14px] xl:px-[20px] 3xl:px-[25px] [&_p]:!mb-[8px] [&_p]:!text-[12px] [&_p]:xl:!text-[14px] [&_p]:2xl:!text-[16px] [&_p]:!text-[#4B4B4B]">{renderHtml(it.description)}</div>
            </details>
          </Item>
        ))}
      </Stagger>
    </Section>
  );
}

/* ── t11 related services ───────────────────────────── */
export function Related({ section, alt, services }) {
  const list = (services || []).slice(0, 4);
  if (!list.length) return null;
  const c = section?.service_section_cms || {};
  const g = gridOf(list.length, 4);
  return (
    <Section alt={alt}>
      <SectionHead sub_title={section?.title} title={c.title} desc={c.description ? renderHtml(c.description) : null} />
      <Stagger as="ul" className={g.wrap}>
        {list.map((s) => (
          <Item key={s.id} as="li" className={g.item}>
            <Link href={`/service/${s.slug}`} className={`group relative flex aspect-[3/4] w-full items-end overflow-hidden rounded-[8px] bg-base2 text-white ${focusRing}`}>
              {s.image_value ? <Image src={s.image_value} alt={s.image_alt_text_value || ""} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.07]" /> : null}
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent via-55% to-transparent transition-opacity duration-500" />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-base1 via-base1/80 to-base1/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
              <span className="relative flex w-full flex-col p-[15px] xl:p-[20px]">
                <span className="flex items-end justify-between gap-[10px]">
                  <span className="text-[14px] font-medium leading-snug xl:text-[16px] 2xl:text-[20px] 3xl:text-[24px]">{s.name}</span>
                  <Arrow className="mb-[3px] transition-transform duration-200 group-hover:translate-x-[4px]" />
                </span>
                {lines(s.description).length ? (
                  <span className="grid grid-rows-[0fr] transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] opacity-0 group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100 motion-reduce:transition-none">
                    <span className="overflow-hidden">
                      <span className="mt-[10px] grid gap-[6px] border-t border-white/30 pt-[10px] text-[12px] leading-[1.5] text-white/90 xl:text-[13px] 2xl:text-[15px]">
                        {lines(s.description).slice(0, 4).map((l) => (
                          <span key={l} className="flex gap-[8px]">
                            <span aria-hidden="true" className="mt-[0.6em] h-[5px] w-[5px] flex-none rounded-full bg-white/80" />
                            {l}
                          </span>
                        ))}
                      </span>
                    </span>
                  </span>
                ) : null}
              </span>
            </Link>
          </Item>
        ))}
      </Stagger>
    </Section>
  );
}

/* ── clinic map (once per page) ─────────────────────── */
export function ClinicMap({ alt, title, description, address, embed, link }) {
  return (
    <Section alt={alt} id="clinic">
      <div className="grid gap-[20px] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] xl:gap-[40px]">
        <div className="lg:self-center">
          {title ? <SectionHead title={title} className="!mb-[8px]" /> : null}
          <FadeUp delay={0.08}>
            {description ? renderHtml(description) : null}
            {address ? <div className={description ? "font-medium" : ""}>{renderHtml(address)}</div> : null}
            {link ? (
              <a href={link} target="_blank" rel="noopener noreferrer" className={textLink}>
                Open in Maps <Arrow />
              </a>
            ) : null}
          </FadeUp>
        </div>
        {embed ? (
          <FadeUp delay={0.1} className="relative h-[300px] overflow-hidden rounded-[10px] bg-[#e6ede2] md:h-[380px] 2xl:h-[440px]">
            <iframe title="Skyline Hospitals map" src={embed} className="absolute inset-0 h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </FadeUp>
        ) : null}
      </div>
    </Section>
  );
}

/* ── t12 booking band ───────────────────────────────── */
export function Booking({ section, site, text, subject }) {
  const c = section?.service_section_cms || {};
  const phone = site?.main_phone_number;
  const wa = String(site?.whatsapp_number || "").replace(/\D/g, "");
  const tiles = [
    phone && { k: "Call", v: phone.replace(/\s/g, "").replace(/^(02\d)(\d{4})(\d{4})$/, "$1 $2 $3"), href: `tel:${phone.replace(/\s/g, "")}` },
    site?.email && { k: "Email", v: "Email our team", href: `mailto:${site.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}` },
    wa && { k: "WhatsApp", v: "WhatsApp us", href: `https://wa.me/${wa}` },
    { k: "Online", v: "Book Online", href: /^(\/|https?:|#)/.test(c.button_link || "") ? c.button_link : "/contact", on: true },
  ].filter(Boolean);
  // all tiles on one row from tablet up; two per row on phones
  const g = { wrap: "grid grid-cols-2 gap-[10px] md:[grid-template-columns:repeat(var(--n),minmax(0,1fr))] 2xl:gap-[15px]", item: "flex" };
  return (
    <section id="booking" className="relative scroll-mt-24 overflow-hidden bg-[#3d0f2a] py-[32px] lg:py-[50px] 2xl:py-[64px]">
      {c.image_value ? <Image src={c.image_value} alt={c.image_alt_text_value || ""} fill sizes="100vw" className="object-cover object-right" /> : null}
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#3d0f2a] via-[#3d0f2a]/90 to-[#3d0f2a]/40 max-md:bg-[#3d0f2a]/90" />
      <div className="container relative">
        <SectionHead sub_title={section?.title} title={c.title || "Book your appointment"} desc={text ? <p>{text}</p> : c.description ? renderHtml(c.description) : null} light />
        <Stagger as="ul" className={g.wrap} style={{ "--n": tiles.length }}>
          {tiles.map((t) => (
            <Item key={t.k} as="li" className={g.item}>
              <a
                href={t.href}
                {...(/^https?:/.test(t.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`group flex min-h-[100px] w-full flex-col justify-between gap-[12px] rounded-[8px] border p-[15px] transition-all duration-200 hover:-translate-y-[3px] xl:min-h-[120px] xl:p-[20px] ${focusRing} ${
                  t.on ? "border-white bg-white text-base1 hover:bg-[#f6e9f0]" : "border-white/50 text-white hover:bg-white hover:text-base1"
                }`}
              >
                <small className="text-[11px] uppercase tracking-[0.14em] opacity-80 xl:text-[12px] 2xl:text-[13px]">{t.k}</small>
                <strong className="flex items-end justify-between gap-[10px] whitespace-nowrap text-[15px] font-medium leading-snug xl:text-[18px] 2xl:text-[22px]">
                  {t.v}
                  <Arrow className="transition-transform duration-200 group-hover:translate-x-[4px]" />
                </strong>
              </a>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
