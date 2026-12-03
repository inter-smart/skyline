"use client";

import ConsultantSection from "./ConsultantSection";

// Same consultants band as the home page (navy, slider of consultant cards), used by every service page.
export default function ConsultantsBand({ pre_title, title, description, consultants = [] }) {
  if (!consultants.length) return null;
  return (
    <div id="consultants" className="scroll-mt-24">
      <ConsultantSection variant="service" consultants={consultants} pre_title={pre_title} title={title} description={description} />
    </div>
  );
}
