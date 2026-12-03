"use client";

import { useState } from "react";
import { bullet, cardText } from "./ui";

// Bullet list that shows `limit` items and expands in place. Safe inside a <Link> card.
export default function MoreList({ items = [], limit = 4 }) {
  const [open, setOpen] = useState(false);
  const shown = open ? items : items.slice(0, limit);
  const hidden = items.length - limit;
  const toggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setOpen((o) => !o);
  };
  return (
    <ul className={`mt-[10px] grid gap-[6px] ${cardText}`}>
      {shown.map((l) => (
        <li key={l} className={bullet}>
          {l}
        </li>
      ))}
      {hidden > 0 ? (
        <li className="pl-[22px] 2xl:pl-[26px]">
          <button type="button" onClick={toggle} aria-expanded={open} className="relative z-[2] font-medium text-base1 underline-offset-4 hover:underline">
            {open ? "Show less" : `+${hidden} more`}
          </button>
        </li>
      ) : null}
    </ul>
  );
}
