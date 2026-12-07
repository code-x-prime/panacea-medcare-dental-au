import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = { title: "Medical Disclaimer", robots: { index: false } };

export default function Page() {
  return (
    <LegalPage
      title="Medical Disclaimer"
      intro="The information on this website is general information only. It is not medical or dental advice."
      sections={[
        ["Not a substitute for professional advice", <p key="a">Do not rely on this website to diagnose a condition or to choose a treatment. Speak with a qualified dentist or doctor about your own circumstances, and do not delay seeking care because of something you read here.</p>],
        ["Our role", <p key="r">Panacea Medcare coordinates enquiries and access to providers. It does not independently diagnose or prescribe dental treatment. Clinical decisions remain with the treating dental professionals.</p>],
        ["Suitability, risks and results", <p key="s">Every dental treatment carries risks and limitations, and results differ between people. Suitability, alternatives and risks must be explained by the treating dentist after assessing you. An online review of your records does not replace an in-person examination. Some treatment needs healing time, staged procedures or a further visit.</p>],
        ["Treatment overseas", <p key="o">Before travelling, consider how follow-up care and complications would be managed after you return to Australia, and what additional costs may arise. Keep access to appropriate dental care in Australia.</p>],
        ["Emergencies", <p key="e"><strong className="text-ink">This website and our coordinator are not an emergency service.</strong> In an emergency in Australia, call 000 or seek local care. In India, ask your provider for its urgent contact before treatment begins.</p>],
      ]}
    />
  );
}
