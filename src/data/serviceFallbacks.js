// Blocks the approved Mental Health page has that other services' CMS content lacks.
// page.js uses these ONLY when a service has no CMS content for that block; CMS content always wins.
// Every line below restates something the service's own CMS content already says (self-referral, insurers,
// journey steps, tests offered, address). No prices, no clinical claims. Hospital to review before relying on it.

const ADDRESS = "Skyline Hospitals Coventry, Ashford House, Walsgrave Triangle Business Park, Eden Road, Coventry CV2 2TB";
const PHONE = "02475100354";

const p = (s) => `<p>${s}</p>`;

const howToBook = {
  title: "How do I book an appointment?",
  description: p(`Use the Book Online button on this page or call our team on ${PHONE}. We will confirm your appointment and answer any questions.`),
};
const whereAreYou = { title: "Where are you based?", description: p(`${ADDRESS}.`) };

const payInsured = {
  title: "Can I pay myself or use private health insurance?",
  description: p("Yes. Self-pay and insured patients are both welcome. We confirm the fee before your appointment is booked."),
};

export const serviceFallbacks = {
  "orthopaedics-and-pain-management": {
    faq: [
      { title: "Do I need a GP referral?", description: p("No. We accept self-referrals and most UK health insurers.") },
      { title: "What happens at my first appointment?", description: p("A full history, clinical examination and treatment planning, with imaging arranged if needed. We explain the results and next steps clearly.") },
      payInsured,
      howToBook,
    ],
  },
  ophthalmology: {
    multi: {
      title: "Multidisciplinary Care",
      description: p("Our consultant ophthalmologists work with specialist colleagues across every stage of your care:"),
      items: [
        "Retinal subspecialists for conditions affecting the back of the eye",
        "Consultant surgeons for cataract, lens replacement and eyelid surgery",
        "Diagnostic imaging, such as OCT, often performed the same day",
        "Squint and paediatric eye specialists",
        "Consultant-led review after any procedure",
      ],
    },
    faq: [
      { title: "What happens at my first appointment?", description: p("A full eye examination and a discussion of your symptoms. Diagnostic imaging is often performed the same day, then we agree a plan: medication, monitoring or surgery.") },
      payInsured,
      howToBook,
      whereAreYou,
    ],
  },
  gynaecology: {
    faq: [
      { title: "Do I need a GP referral?", description: p("No. Self-referrals are accepted and most insurers are welcome.") },
      { title: "What happens at my first appointment?", description: p("A full medical history and symptom review. Where needed we arrange an on-site pelvic examination and ultrasound, then explain your findings and treatment options.") },
      { title: "Is my care private and discreet?", description: p("Yes. Our gynaecology service is delivered in a discreet and supportive setting.") },
      howToBook,
    ],
  },
  "private-gp-services": {
    journey: {
      title: "Your care journey",
      cms: { title: "What to expect", description: p("From booking to follow-up, here is how your private GP care works.") },
      items: [
        { title: "Book your appointment", description: p("Book online with flexible daytime and evening slots. Same-day availability in most cases.") },
        { title: "Choose how you are seen", description: p("Face-to-face for physical exams, blood tests and detailed checks, or a virtual appointment for quick advice and follow-ups.") },
        { title: "Referral if needed", description: p("Your GP can refer you directly to our specialists, with fast-tracked appointments often within the same week.") },
        { title: "Follow-up", description: p("Virtual follow-up appointments are available for convenience.") },
      ],
    },
    faq: [
      { title: "Can I choose between face-to-face and virtual appointments?", description: p("Yes. Face-to-face suits physical exams and blood tests; virtual appointments suit quick advice and follow-ups.") },
      { title: "Can my GP refer me to a specialist?", description: p("Yes. Our integrated medical team means your GP can refer you directly to our consultants, often with appointments within the same week.") },
      { title: "How much does a GP consultation cost?", description: p(`Fees depend on the length and type of consultation. Call ${PHONE} for a clear quote before you book.`) },
      howToBook,
    ],
  },
  "cosmetic-reconstructive-plastic-surgery": {
    faq: [
      { title: "Who will I see at my first consultation?", description: p("A GMC-registered consultant surgeon, who will discuss your options, risks, benefits, outcomes and costs.") },
      { title: "Is surgery done as a day case?", description: p("Many procedures are day-case, under local or general anaesthetic, with minimal downtime and discreet recovery pathways.") },
      { title: "How is surgery paid for?", description: p("Fixed-price packages, self-pay and financing options are available. Some procedures may be eligible for insurance cover.") },
      howToBook,
    ],
  },
  cardiology: {
    multi: {
      title: "Multidisciplinary Care",
      description: p("Your consultant cardiologist coordinates the tests and specialist support you need:"),
      items: [
        "Consultant cardiologist for diagnosis and treatment planning",
        "ECG, echocardiogram, stress testing and Holter monitoring as indicated",
        "Rapid referral pathways for invasive cardiology, including angiography",
        "Regular reviews to monitor progress and adjust treatment",
      ],
    },
    faq: [
      { title: "What happens at my first appointment?", description: p("A comprehensive history and examination with your consultant, and a review of any previous medical records. Tests such as an ECG can be arranged as needed.") },
      payInsured,
      howToBook,
      whereAreYou,
    ],
  },
  dermatology: {
    multi: {
      title: "Multidisciplinary Care",
      description: p("Your consultant dermatologist brings together diagnosis, treatment and aftercare:"),
      items: [
        "Consultant dermatologist for diagnosis and treatment planning",
        "Dermoscopy and biopsy for accurate diagnosis",
        "In-clinic minor surgical procedures under local anaesthetic",
        "Cosmetic dermatology treatments",
        "Scheduled follow-up reviews",
      ],
    },
    faq: [
      { title: "What happens at my first appointment?", description: p("A comprehensive skin examination and medical history, with dermoscopy and biopsy where needed. We then agree a tailored treatment plan.") },
      payInsured,
      howToBook,
      whereAreYou,
    ],
  },
};

// Generic pricing block used when a service has no usable pricing content (never shows a price).
export const pricingFallback = {
  title: "Clear, fair and transparent pricing",
  cms: { title: "Consultation and treatment fees", description: p("We confirm what is included and the full fee before your appointment is booked.") },
  items: [
    {
      title: "Fees and payment",
      description: `${p("Fees depend on your consultation, any tests and any treatment.")}${p(`Call ${PHONE} or email our team for a clear quote before you book.`)}`,
    },
  ],
};
