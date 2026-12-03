// Published self-pay fees. Source: approved Mental Health service design (Nov 2026).
// Only add rows here once the fee is confirmed by the hospital. Specialties with no rows
// are shown on /price-list as "enquire for a quote" and are never given placeholder prices.
export const priceGroups = [
  {
    specialty: "Mental Health",
    slug: "mental-health",
    href: "/service/mental-health", // optional: set only when the service has inner pages; no href = no nav arrow
    sections: [
      {
        title: "General mental health consultation",
        items: [
          {
            name: "Initial consultation",
            detail: "60–90 minute consultation, pre-consultation questionnaires, detailed report and treatment plan.",
            price: 650,
          },
          { name: "Follow-up consultation", detail: "", price: 200 },
        ],
      },
      {
        title: "Neurodiversity assessment packages",
        items: [
          {
            name: "ADHD assessment",
            detail: "Pre-assessment questionnaires, clinical and developmental history, consultant diagnostic assessment, detailed report and recommendations.",
            price: 995,
          },
          {
            name: "Autism assessment",
            detail: "Pre-assessment questionnaires, developmental history, comprehensive diagnostic assessment, detailed report and recommendations.",
            price: 1650,
          },
        ],
      },
    ],
    note: "PDA is not a standalone diagnosis in the principal diagnostic manuals. Where appropriate, demand-avoidant traits and a possible PDA profile can be considered within the autism assessment.",
  },
  { specialty: "Ophthalmology", slug: "ophthalmology", href: "/service/ophthalmology", sections: [] },
  { specialty: "Orthopaedics and Pain Management", slug: "orthopaedics-and-pain-management", href: "/service/orthopaedics-and-pain-management", sections: [] },
];

// href: link to the inner page when one exists, otherwise "#".
export const waysToPay = [
  { title: "Paying for your treatment", href: "#", image: "/images/book_consultation.jpg" },
  { title: "Pay with health insurance", href: "#", image: "/images/our-pricing.jpg" },
  { title: "Spread the cost", href: "#", image: "/images/reviewImg.jpg" },
];

export const termsHref = "/policies/terms-and-conditions";

export const gbp = (n) => `£${Number(n).toLocaleString("en-GB")}`;

// PLACEHOLDER shown in every accordion on /price-list (requested: same table in all accordions).
// Content and figures are copied from the reference site's "Abdominal hysterectomy" panel
// (circlehealthgroup.co.uk, The Meriden Hospital). These are NOT Skyline fees: replace with confirmed Skyline pricing
// per specialty (the confirmed Mental Health rows are kept in `priceGroups` above).
export const guideTable = {
  title: "Abdominal Hysterectomy",
  notice:
    "Please be aware that the following prices are a guide price. Your final price will be confirmed in writing following your consultation and any necessary diagnostic tests.",
  columns: ["Patient pathway", "Initial consultation", "Diagnostic Investigations", "Main treatment", "Post discharge care", "Guide price"],
  rows: [
    ["Hospital fees", "N/A", "Not included", "£8,195", "Included", "£8,195"],
    ["Consultants fees from", "£250", "N/A", "Included", "Included", "£250"],
  ],
  total: { label: "Guide price", value: "£8,445" },
};

// Fee chips under the service hero. Confirmed fees only; a slug with no entry shows no strip.
export const heroFees = {
  "mental-health": [
    { label: "Mental Health Consultation", price: 650 },
    { label: "ADHD Assessment", price: 995 },
    { label: "Autism Assessment", price: 1650 },
  ],
};
