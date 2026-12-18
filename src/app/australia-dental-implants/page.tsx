import type { Metadata } from "next";
import { site } from "@/config/site";
import { Hero } from "@/components/sections/Hero";
import { Coordinator } from "@/components/sections/Coordinator";
import { WhyExplore } from "@/components/sections/Why";
import { ExistingQuote } from "@/components/sections/Intro";
import { Treatments } from "@/components/sections/Treatments";
import { ChooseProvider } from "@/components/sections/ChooseProvider";
import { ArtemisProfile } from "@/components/sections/Artemis";
import { KapoorProfile } from "@/components/sections/Kapoor";
import { Pricing } from "@/components/sections/Pricing";
import { Comparison } from "@/components/sections/Costs";
import { Dentists } from "@/components/sections/Dentists";
import { Facilities } from "@/components/sections/Facilities";
import { Journey } from "@/components/sections/Journey";
import { Aftercare } from "@/components/sections/Aftercare";
import { Experiences } from "@/components/sections/Care";
import { WhyPanacea } from "@/components/sections/WhyPanacea";
import { Faq, Enquiry, FinalCta } from "@/components/sections/Closing";
import { Travel } from "@/components/sections/Travel";
import { StickyBar } from "@/components/layout/StickyBar";

const title = "Dental Implants in India for Australian Patients | Panacea Medcare";
const description = "Explore dental implants, All-on-4/6 and full-mouth rehabilitation options in India with personal support from an Australian Patient Coordinator in Perth.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: site.pagePath },
  openGraph: {
    title, description, url: site.pagePath, siteName: site.brand.name, locale: "en_AU", type: "website",
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Reception desk at Artemis Hospitals, Gurugram, Delhi NCR" }],
  },
};

// Sections 01 (trust bar) and 21 (footer) are in the root layout.
export default function Page() {
  return (
    <>
      <Hero />
      <Coordinator />
      <WhyExplore />
      <ExistingQuote />
      <Treatments />
      <ChooseProvider />
      <ArtemisProfile />
      <KapoorProfile />
      <Pricing />
      <Comparison />
      <Dentists />
      <Facilities />
      <Journey />
      <Aftercare />
      <Experiences />
      <WhyPanacea />
      <Faq />
      <Enquiry />
      <Travel />
      <FinalCta />
      <StickyBar />
    </>
  );
}
