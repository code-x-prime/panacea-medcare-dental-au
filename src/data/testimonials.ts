/**
 * TODO(client): Only add genuine, consented testimonials after legal review under the
 * Ahpra advertising rules (testimonials about clinical care are restricted). While this
 * array is empty the page shows the treatment-planning guide instead.
 */
export const testimonials: { quote: string; attribution: string }[] = [];

export const planningGuide = [
  { title: "What to prepare", items: ["Your current treatment plan or quotation", "Recent X-rays or scans, if you have them", "A list of medical conditions and medicines", "Dates you could travel, including a possible return visit"] },
  { title: "Questions to ask any dentist", items: ["Who will perform each stage of treatment, and what are their qualifications?", "Which implant brand and restoration material will be used?", "What are the risks, alternatives and expected limitations?", "What is included in the price and what costs extra?", "What happens if something goes wrong after I return home?"] },
  { title: "What staged treatment means", items: ["Treatment is completed in steps, sometimes months apart", "Implants may need time to heal before final teeth are fitted", "You may receive temporary teeth first", "A second visit may be required"] },
];
