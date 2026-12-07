import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy", robots: { index: false } };

export default function Page() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="This policy explains what personal information Panacea Medcare collects through this website, why we collect it, who receives it and the choices you have."
      sections={[
        ["Information we collect", <>
          <p>When you send an enquiry or contact us, we may collect:</p>
          <ul>
            <li>Your name, email address, phone number, state or territory and postcode.</li>
            <li>The treatment you are considering, your preferred provider, timeframe and contact preferences.</li>
            <li>Health information you choose to share, including descriptions, dental reports, X-rays, treatment plans and quotations.</li>
            <li>Campaign details, if you arrived from an advertisement or campaign link.</li>
          </ul>
          <p>Your IP address is also used briefly to limit repeated form submissions. Please share only what is relevant to your enquiry.</p>
        </>],
        ["How we use it", <>
          <ul>
            <li>To respond to you and coordinate your assessment, consultations and quotations.</li>
            <li>To help arrange practical matters you have asked about, where agreed and available.</li>
            <li>To send marketing updates, only if you have opted in.</li>
            <li>To understand how the website and our advertising perform.</li>
          </ul>
        </>],
        ["Consent", <p key="c">Health information is sensitive. We ask for your consent before using it to respond to you, and a separate consent before sharing it with a dental provider. You can withdraw consent by contacting us, although we may then be unable to continue coordinating your enquiry.</p>],
        ["Who receives your information", <>
          <p>With your consent, we share your information and documents with the selected dental provider in India for review. This means your information is sent outside Australia, where different privacy laws apply.</p>
          <p>We also use service providers that help us run the website, deliver email and measure performance. We may disclose information where the law requires it. We do not sell your personal information.</p>
          <p>We do not send your name, contact details, dental records or health details to analytics or advertising tools. See our <Link href="/cookie-policy" className="underline">Cookie Policy</Link>.</p>
        </>],
        ["Storage and security", <p key="s">Enquiries and uploaded files are not published on the website. We take reasonable steps to protect them, but no method of sending or storing information is completely secure. We keep information for as long as it is needed for your enquiry or as the law requires.</p>],
        ["Access, correction and deletion", <p key="a">You may ask to see the personal information we hold about you, to correct it or to delete it. We may need to confirm your identity first, and some information may have to be kept by law.</p>],
        ["Complaints", <p key="x">If you have a privacy concern, please contact us first so we can look into it. You may also contact the <a href="https://www.oaic.gov.au" target="_blank" rel="noopener" className="underline">Office of the Australian Information Commissioner</a>.</p>],
      ]}
    />
  );
}
