// Per-service copy taken from the approved reference page (skyline-mental-health-coventry-reordered.html).
// Only services listed here get these extras; every other service uses its CMS content.
export const serviceExtras = {
  "mental-health": {
    // Conditions are shown in these groups (by CMS item title); anything not listed falls into the last group.
    conditionGroups: [
      { title: "Neurodiversity assessments", items: ["ADHD assessments", "Autism assessments", "PDA profile"] },
      { title: "General mental health" },
    ],
    clinicIntro:
      "Skyline Hospitals Coventry is based at Ashford House on the Walsgrave Triangle Business Park, Eden Road, Coventry CV2 2TB, where our consultant-led mental health service runs in a calm, confidential hospital setting.",
    bookingText:
      "Your mental health and well-being are our top priorities. Experience consultant-led care with a personal touch in the heart of Coventry.",
    bookingSubject: "Mental Health, ADHD or Autism enquiry",
  },
};
