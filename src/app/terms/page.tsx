import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = { title: "Terms and Conditions", robots: { index: false } };

export default function Page() {
  return (
    <LegalPage
      title="Terms and Conditions"
      intro="These terms apply when you use this website or send an enquiry to Panacea Medcare."
      sections={[
        ["What we do", <p key="w">Panacea Medcare helps Australian patients explore dental treatment options in India by coordinating enquiries and access to selected providers. We are not a dental practice. We do not diagnose, prescribe or perform treatment.</p>],
        ["Enquiries", <p key="e">Sending an enquiry does not create an obligation to proceed, and does not mean that a provider will accept you or that a treatment is suitable. Please give accurate and complete information, and upload only documents you are entitled to share.</p>],
        ["Dental providers", <p key="p">Dental providers are separate from Panacea Medcare. They are responsible for clinical assessment, advice, treatment, aftercare and their own terms, fees and records. Any treatment arrangement is between you and the provider.</p>],
        ["Prices and estimates", <p key="r">Prices shown on this website are indicative and are not a quotation. Amounts in Australian dollars depend on exchange rates. Final costs depend on clinical examination, the procedures and materials used and any additional treatment. No saving is guaranteed.</p>],
        ["Travel arrangements", <p key="t">You are responsible for your passport, visa, travel, accommodation and insurance, unless we have expressly agreed to help with a particular arrangement. Check whether your insurance covers treatment overseas and its complications.</p>],
        ["Website content", <p key="c">Information on this website is general and may change. The content, branding and photographs may not be copied for commercial use without permission. We are not responsible for the content of other websites we link to.</p>],
        ["Liability and your rights", <p key="l">Nothing in these terms excludes, restricts or changes any right or remedy you have under the Australian Consumer Law or any other law that cannot be excluded.</p>],
        ["Privacy and changes", <p key="v">Our <Link href="/privacy-policy" className="underline">Privacy Policy</Link> explains how we handle personal information. We may update these terms; the date above shows the latest version.</p>],
      ]}
    />
  );
}
