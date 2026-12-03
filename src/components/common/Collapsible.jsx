"use client";

import { useEffect, useId, useRef, useState } from "react";

// Wraps any content. If it grows taller than `maxHeight` px it collapses behind "Load more" / "Load less",
// so extra CMS content never stretches a section or breaks the layout. Same behaviour as the Procedure paragraph.
export default function Collapsible({ children, maxHeight = 220, fade = "from-white", className = "", buttonClassName = "" }) {
  const [open, setOpen] = useState(false);
  const [overflows, setOverflows] = useState(false);
  const ref = useRef(null);
  const id = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => setOverflows(el.scrollHeight > maxHeight + 8);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [maxHeight, children]);

  const collapsed = overflows && !open;

  return (
    <div className={className}>
      <div id={id} ref={ref} style={collapsed ? { maxHeight } : undefined} className={`relative ${collapsed ? "overflow-hidden" : ""}`}>
        {children}
        {collapsed ? <span aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-0 h-[50px] bg-gradient-to-t ${fade} to-transparent`} /> : null}
      </div>
      {overflows ? (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setOpen((v) => !v);
          }}
          aria-expanded={open}
          aria-controls={id}
          className={`relative z-[2] mt-[6px] inline-flex cursor-pointer items-center gap-[6px] text-[12px] font-medium uppercase tracking-[0.5px] text-base1 hover:text-base2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base1 xl:text-[13px] 2xl:text-[15px] ${buttonClassName}`}
        >
          {open ? "Load less" : "Load more"}
          <svg aria-hidden="true" viewBox="0 0 12 8" className={`h-[8px] w-[12px] transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M1 1.5 6 6.5 11 1.5" />
          </svg>
        </button>
      ) : null}
    </div>
  );
}
