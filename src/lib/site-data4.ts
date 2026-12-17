import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from "@/lib/seo";

export const phoneDisplay4 = SITE_PHONE_DISPLAY;
export const telHref4 = `tel:${SITE_PHONE_TEL}`;
export const whatsappNumber4 = "447955266077";
export const whatsappHref4 = `https://wa.me/${whatsappNumber4}`;

// Google Business Profile figures, checked 17 Dec 2026. Update when they change.
export const googleRating4 = { rating: "4.8", count: 242 };

export const assistProblems4 = [
  "Flat tyre",
  "Puncture repair",
  "Tyre blowout",
  "No spare wheel",
  "Locking wheel nut",
  "Tyre replacement",
  "Multiple flat tyres",
  "Other help",
] as const;

export const trustStrip4 = [
  { title: `Rated ${googleRating4.rating}/5`, text: `from ${googleRating4.count} Google reviews` },
  { title: "30–45 minutes", text: "average arrival" },
  { title: "Our own vans", text: "no middlemen" },
  { title: "Since 1996", text: "30-year family business" },
] as const;

export const services4 = [
  { name: "Emergency flat tyre help", text: "Stranded with a flat or no spare? We come straight to you.", href: "/services" },
  { name: "Motorway & roadside assistance", text: "Tyre changes at safe roadside locations, day or night.", href: "/services" },
  { name: "Mobile puncture repair", text: "Proper repairs where the tyre is safe to repair.", href: "/services" },
  { name: "Locking wheel nut removal", text: "Lost, damaged or seized locking nuts removed without wheel damage.", href: "/services" },
  { name: "Mobile tyre replacement", text: "Budget, mid-range and premium tyres fitted where you are.", href: "/services" },
  { name: "Home & workplace fitting", text: "New tyres fitted on your drive or in the car park. No garage visit.", href: "/services" },
] as const;

export const vanFeatures4 = [
  { title: "Professional equipment", text: "Tyre-changing and wheel-balancing machines on every van." },
  { title: "Wide tyre range", text: "Budget to premium, for cars, vans and 4x4s, subject to stock." },
  { title: "Safety first at the roadside", text: "Experienced fitters with proper roadside safety kit." },
  { title: "Pay by card", text: "Debit or credit card when the job is done." },
  { title: "24 hours, 365 days", text: "Out whenever you need us, day or night." },
] as const;

export const steps4 = [
  { title: "Call or WhatsApp", text: "Contact our 24/7 team to ask for help." },
  { title: "Share your location", text: "Send your postcode or a WhatsApp location pin." },
  { title: "Tell us your tyre size", text: "Or send a photo of the sidewall and we'll work it out." },
  { title: "Get a price and arrival time", text: "A clear price up front before a fitter sets off." },
  { title: "Back on the road", text: "Our fitter comes to you and gets you moving again." },
] as const;

// Real Google reviews of Direct Tyre Solutions Ltd.
export const reviews4 = [
  { text: "Adam arrived and was very polite and did an excellent job and he was very professional.", name: "Neil B.", date: "Dec 2026" },
  { text: "Adam was excellent and quick.", name: "Mahesh Y.", date: "Dec 2026" },
  { text: "Really quick responders on WhatsApp, even at silly hours during weekend. Cheaper than expected.", name: "Andy S.", date: "Dec 2025" },
  { text: "Emergency call out within the hour in central Manchester, great service thank you!", name: "Louise M.", date: "Apr 2025" },
] as const;

export const faqs4 = [
  { q: "Are you really out at 3am?", a: "Yes. Our phones are answered and fitters are on call 24 hours a day, 365 days a year." },
  { q: "How fast can you get to me?", a: "Our average arrival is 30–45 minutes. We'll give you a time when you call." },
  { q: "Who will turn up?", a: "One of our own fitters in a Direct Tyre Solutions van. We don't pass jobs to middlemen." },
  { q: "I don't know my tyre size", a: "Send a photo of the tyre sidewall on WhatsApp and we'll read it for you." },
  { q: "Can you fit on the motorway?", a: "Yes, where it's safe: on the hard shoulder or in an emergency area. In a live lane, call 999 first." },
  { q: "How do I pay?", a: "By debit or credit card when the job is finished." },
] as const;

// Groups the regions used in locations-data.ts into the four headline areas.
export const regionGroups4 = [
  {
    name: "Greater Manchester",
    roads: "M60 · M62 · M56 · M61 · M66 · A627(M)",
    regions: [
      "Oldham & Saddleworth",
      "Manchester",
      "Greater Manchester East",
      "Salford",
      "Stockport",
      "Tameside",
      "Trafford",
      "Bury Area",
      "Bolton Area",
      "Wigan Borough",
      "Rochdale North",
    ],
  },
  { name: "Cheshire", roads: "M6 · M56 · M62 · A500", regions: ["Cheshire", "South Cheshire", "Warrington & Halton"] },
  { name: "Lancashire", roads: "M65 · M61 · M6 · M66", regions: ["East Lancashire", "Central Lancashire"] },
  { name: "West Yorkshire", roads: "M62 · M1 · M606 · A629", regions: ["West Yorkshire"] },
] as const;
