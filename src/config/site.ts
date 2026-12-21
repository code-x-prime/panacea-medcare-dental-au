/** One place for brand, contact and publishing switches. Edit values here, not in components. */
export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000", // TODO(client): production domain
  pagePath: "/australia-dental-implants",
  brand: {
    name: "Panacea Medcare",
    tagline: "International Healthcare Facilitation",
    // TODO(client): supply SVG or high-resolution logo. Set to "" to show the text fallback.
    logo: "/brand/panacea-logo.png",
    logoWidth: 600,
    logoHeight: 217,
  },
  // Head office, as published on the client's main website.
  company: {
    website: "https://panaceamedcare.com/",
    websiteLabel: "www.panaceamedcare.com",
    address: ["Suite No. 402, Plot No. 996,", "Sector 38, Gurgaon – 122001", "Delhi NCR, India"],
    phoneDisplay: "+91 99588 00961",
    phoneHref: "tel:+919958800961",
    whatsappHref: "https://wa.me/919958800961",
  },
  // Google Ads tag ID. Public by nature; the env variable overrides it.
  googleAdsId: process.env.NEXT_PUBLIC_GADS_ID || "AW-17906869077",
  coordinator: {
    name: "Stella",
    // TODO(client): the brief says "Dr. Stella" once. "Dr." is omitted because her title is non-clinical.
    title: "Australia Patient Coordinator",
    // Supplied by the client. Set to "" to fall back to the initial.
    photo: "/images/stella.webp",
    phoneDisplay: "+61 474557062",
    phoneHref: "tel:+61474557062",
    whatsappNumber: "61474557062",
    whatsappMessage: "Hello Stella, I would like to ask about dental treatment options in India.",
    email: "care@panaceamedcare.com",
    hours: "Morning 10:00 AM to 6:00 PM",
    timezoneLabel: "Perth time", // TODO(client): confirm the hours are Perth time
    responseMinutes: 60,
    description: "Your first point of contact for questions, enquiries and connecting with the dental team in India.",
    bio: "Stella is based out of Perth in Western Australia. She belongs to India but has been settled in Australia for the last 15 years. She has over 10 years of experience working in hospitals in Australia in patient support roles. She is well versed with Australian medical systems as well. She handles all patient queries for dental or other treatments offered by Panacea Medcare in top-class JCI accredited Indian hospitals.",
  },
  providers: {
    artemisName: "Artemis Hospitals",
    kapoorName: "Kapoor's Safe Hands Dental & Healthcare Centre",
    kapoorShort: "Kapoor's Safe Hands Dental",
    kapoorDentist: "Dr Rashi Kapoor",
  },
  media: {
    // The consultation-desk photos show "Dr. Rashi Kapoor" embroidered on the coat.
    rashiPortraitConfirmed: true,
    // Videos are OFF: they show identifiable people and INR price signage. See README before enabling.
    artemisVideo: "", // e.g. "/videos/artemis-overview.mp4"
    kapoorVideos: [] as string[],
  },
} as const;

export const whatsappHref = `https://wa.me/${site.coordinator.whatsappNumber}?text=${encodeURIComponent(site.coordinator.whatsappMessage)}`;
export const responsePromise = `We aim to respond within ${site.coordinator.responseMinutes} minutes`;
export const hoursText = `${site.coordinator.hours} (${site.coordinator.timezoneLabel})`;
