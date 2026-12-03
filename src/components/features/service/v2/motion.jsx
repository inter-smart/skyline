"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";

const ease = [0.16, 1, 0.3, 1];

/* Staggered reveal for lists and grids: <Stagger as="ul"><Item as="li">…</Item></Stagger> */
const listVariants = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } } };
const itemVariants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease } },
};

export function Stagger({ as = "ul", className, children, ...rest }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag className={className} variants={listVariants} initial={reduce ? "show" : "hidden"} whileInView="show" viewport={{ once: true, amount: 0.12 }} {...rest}>
      {children}
    </Tag>
  );
}

export function Item({ as = "li", className, children, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={itemVariants} {...rest}>
      {children}
    </Tag>
  );
}

/* Single block fade-up */
export function FadeUp({ as = "div", delay = 0, className, children, ...rest }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* Image that wipes in once. The observed wrapper is never clipped (a fully clipped element is never "in view"). */
export function ImageReveal({ className = "", children }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.15 });
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        className="absolute inset-0"
        initial={reduce ? false : { clipPath: "inset(0 0 100% 0)" }}
        animate={inView || reduce ? { clipPath: "inset(0 0 0% 0)" } : undefined}
        transition={{ duration: 0.8, ease }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* Hero background: slow drift as the page scrolls away (translate only, one element per page) */
export function ParallaxBg({ className = "", children }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden ${className}`}>
      <motion.div className="absolute inset-[-6%_0_0_0]" style={reduce ? undefined : { y }}>
        {children}
      </motion.div>
    </div>
  );
}

/* Thin plum progress bar pinned to the top of the viewport */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return <motion.div aria-hidden="true" className="fixed left-0 right-0 top-0 z-[70] h-[3px] origin-left bg-base1" style={{ scaleX: scrollYProgress }} />;
}

/* Line that draws itself inside a <Stagger>/<Item> (inherits the parent's reveal) */
export function LineGrow({ className = "" }) {
  return (
    <motion.span
      aria-hidden="true"
      className={`block origin-left ${className}`}
      variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.9, ease } } }}
    />
  );
}

/* £ amount that counts up once in view (final value is in the markup for no-JS and reduced motion) */
export function Price({ value, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const m = String(value).match(/^£(\d[\d,]*)(\.\d+)?$/);
  const target = m ? Number(m[1].replace(/,/g, "")) : null;
  const [n, setN] = useState(target);

  useEffect(() => {
    if (!inView || reduce || target == null) return;
    const controls = animate(0, target, { duration: 1.1, ease, onUpdate: (v) => setN(Math.round(v)) });
    return () => controls.stop();
  }, [inView, reduce, target]);

  const text = target == null ? value : `£${(n ?? target).toLocaleString("en-GB")}${m[2] || ""}`;
  return (
    <em ref={ref} className={className}>
      {text}
    </em>
  );
}
