import Link from "next/link";
import { Heading } from "@/components/layout/Heading";
import { Text } from "@/components/layout/Text";

/* ── CMS text helpers (server safe) ─────────────────── */
export function plain(html = "", max = 0) {
  const t = String(html || "")
    .replace(/<\/(p|li|div|br)>|<br\s*\/?>/gi, " ")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&rsquo;|&lsquo;/g, "’")
    .replace(/&pound;/g, "£")
    .replace(/&ndash;/g, "–")
    .replace(/&mdash;/g, "—")
    .replace(/&quot;|&ldquo;|&rdquo;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
  return max && t.length > max ? `${t.slice(0, max).trimEnd()}…` : t;
}

// One clean text line per <li>, or per paragraph / line break.
export function lines(html = "", max = 0) {
  const s = String(html || "");
  let arr = [...s.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)].map((m) => plain(m[1]));
  if (!arr.length) arr = s.split(/<br\s*\/?>|<\/p>|\n/i).map((x) => plain(x));
  arr = arr.filter(Boolean);
  return max ? arr.slice(0, max) : arr;
}

// CMS often ships one shared placeholder image for every card; only show images that differ.
export function hasRealImages(items = []) {
  const names = items.map((i) => (i?.image_value || "").split("/").pop()).filter(Boolean);
  return names.length > 0 && new Set(names).size > Math.ceil(names.length / 2);
}

/* ── type scale: identical to the home page (Heading / Text / global p) ── */
export const focusRing = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#f2b705]";

// card / item titles (Graphik medium, home "heading4/5" range)
export const itemTitle =
  "text-[14px] lg:text-[16px] xl:text-[18px] 2xl:text-[22px] 3xl:text-[26px] font-medium leading-[1.25] text-[#212121]";
// small supporting copy inside cards (home Text range)
export const cardText = "text-[12px] lg:text-[13px] xl:text-[14px] 2xl:text-[16px] 3xl:text-[18px] text-[#4B4B4B] leading-[1.6]";
// the site's own bullet icon
export const bullet =
  "relative pl-[22px] 2xl:pl-[26px] before:absolute before:top-[3px] before:left-0 before:w-[14px] before:h-[16px] 2xl:before:w-[16px] 2xl:before:h-[18px] before:bg-[url('/images/expertIcon.svg')] before:bg-no-repeat before:bg-contain before:content-['']";
// card surface that stays visible on whichever band it sits on (white card on #F6F6F6, grey card on white)
export const cardOf = (alt) => `rounded-[8px] ${alt ? "bg-white" : "bg-[#F6F6F6]"} p-[15px] xl:p-[20px] 3xl:p-[25px]`;
// white card on the site's #F6F6F6 band
export const card = "rounded-[8px] bg-white p-[15px] xl:p-[20px] 3xl:p-[25px]";

const btnSize =
  "text-[11px] xl:text-[12px] 2xl:text-[14px] 3xl:text-[15px] font-medium uppercase flex items-center justify-center gap-[8px] px-[15px] 2xl:px-[22px] w-fit h-[32px] xl:h-[40px] 3xl:h-[50px] rounded-[3px] cursor-pointer transition-all duration-300";
export const btnSolid = `btn-base1 hover ${focusRing}`;
export const btnOutline = `${btnSize} border border-base1 text-base1 hover:bg-base1 hover:text-white ${focusRing}`;
export const btnLight = `${btnSize} bg-white text-base1 hover:bg-[#f6e9f0] ${focusRing}`;
export const btnOutlineLight = `${btnSize} border border-white/70 text-white hover:bg-white hover:text-base1 ${focusRing}`;
export const textLink = `inline-flex items-center gap-[6px] text-[12px] xl:text-[13px] 2xl:text-[15px] font-medium text-base1 hover:underline underline-offset-4 ${focusRing}`;

export function Btn({ href, className = btnSolid, children, ...rest }) {
  if (!href) return null;
  const external = /^https?:|^mailto:|^tel:/.test(href);
  return external ? (
    <a href={href} className={className} {...rest}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className} {...rest}>
      {children}
    </Link>
  );
}

/* ── layout shells ──────────────────────────────────── */
// tone: undefined (white) | "alt" (#F6F6F6, as on the live service page) | "navy" | "plum".
export function Section({ id, tone, alt, children, className = "" }) {
  const t = tone || (alt ? "alt" : "white");
  const bg = {
    white: "bg-white",
    alt: "bg-[radial-gradient(55%_70%_at_100%_0%,rgba(103,20,72,0.07),transparent_62%)] bg-[#F6F6F6]",
    navy: "bg-base2",
    plum: "bg-base1",
  }[t];
  return (
    <section id={id} className={`relative scroll-mt-24 py-[24px] lg:py-[32px] 2xl:py-[44px] ${bg} ${className}`}>
      <div className="container">{children}</div>
    </section>
  );
}

// Section title block: plum tracked sub-title + Unna heading + description, exactly as on the home page.
export function SectionHead({ sub_title, title, desc, light, children, className = "" }) {
  return (
    <div className={`mb-[16px] xl:mb-[24px] flex flex-wrap items-end justify-between gap-x-10 gap-y-4 ${className}`}>
      <div className="max-w-[560px] lg:max-w-[640px] xl:max-w-[760px] 2xl:max-w-[860px]">
        {sub_title ? (
          <Heading as="h6" size="heading6" className={`uppercase tracking-[3.06px] font-normal leading-[1] mb-[6px] lg:mb-[10px] ${light ? "!text-white" : "text-base1"}`}>
            {sub_title}
          </Heading>
        ) : null}
        {title ? (
          <Heading as="h2" size="heading1" className={light ? "!text-white" : ""}>
            {title}
          </Heading>
        ) : null}
        {desc ? (
          <Text as="div" size="text1" className={light ? "[&_*]:!text-white/85 !text-white/85" : ""}>
            {desc}
          </Text>
        ) : null}
      </div>
      {children}
    </div>
  );
}

export function Arrow({ className = "" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`h-[14px] w-[14px] 2xl:h-[16px] 2xl:w-[16px] flex-none ${className}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12h15m-6-6 6 6-6 6" />
    </svg>
  );
}

/* ── grids that always fill the row (no empty space left or right) ── */
const colClass = {
  2: "lg:basis-[calc((100%-var(--g))/2)]",
  3: "lg:basis-[calc((100%-2*var(--g))/3)]",
  4: "lg:basis-[calc((100%-3*var(--g))/4)]",
};

// choose a column count that leaves the fewest orphans; leftover items grow to fill their row
export function pickCols(n, max = 3) {
  if (n <= 1) return 1;
  if (n <= max) return n;
  let best = max;
  let bestScore = 9;
  for (let c = max; c >= 2; c--) {
    const r = n % c;
    const score = r === 0 ? 0 : r === 1 ? 2 : 1;
    if (score < bestScore) {
      best = c;
      bestScore = score;
    }
  }
  return best;
}

export function gridOf(n, max = 3) {
  const c = pickCols(n, max);
  return {
    wrap: "flex flex-wrap gap-[var(--g)] [--g:10px] 2xl:[--g:15px]",
    item: c === 1 ? "flex grow basis-full" : `flex grow basis-full sm:basis-[calc((100%-var(--g))/2)] ${colClass[c]}`,
  };
}

// hover: soft lift on an ease-out-expo curve, hairline brand ring + layered shadow,
// and a faint brand glow blooming from the top-right corner (no bars, no borders drawn on)
export const cardHover =
  "relative overflow-hidden transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[4px] hover:shadow-[inset_0_0_0_1px_rgba(0,51,91,0.16),0_2px_4px_rgba(0,51,91,0.05),0_18px_36px_-12px_rgba(0,51,91,0.22)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 before:pointer-events-none before:absolute before:inset-0 before:z-[1] before:opacity-0 before:transition-opacity before:duration-500 before:content-[''] before:bg-[radial-gradient(90%_70%_at_100%_0%,rgba(0,51,91,0.09),transparent_70%)] hover:before:opacity-100";
