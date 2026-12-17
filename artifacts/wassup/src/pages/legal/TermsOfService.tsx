import LegalPageLayout, { LegalSection } from './LegalPageLayout';

export default function TermsOfService() {
  return (
    <LegalPageLayout
      title="Terms of Service for the AtWassup WhatsApp Business Platform"
      description="Read the terms for AtWassup WhatsApp Business API onboarding, messaging, campaigns, automation, AI chatbots, Flows, payments, service availability and disputes."
      heading="Terms of Service"
      effectiveDate="2026-07-01"
    >
      <LegalSection heading="1. Acceptance">
        <p>
          These Terms are an agreement between you and ATWASSUP, operating as AtWassup (Udyam Registration Number: UDYAM-MH-33-0870030). By using our website or services you accept them. You must be at least 18 and authorised to bind your business.
        </p>
      </LegalSection>

      <LegalSection heading="2. Services">
        <p>
          We provide WhatsApp Business API onboarding, messaging and campaign tools, automation, AI chatbots, Flows and integrations. Features depend on your plan.
        </p>
      </LegalSection>

      <LegalSection heading="3. Your account">
        <p>
          Give accurate information, keep login details secure and tell us promptly about unauthorised use. You are responsible for activity under your account.
        </p>
      </LegalSection>

      <LegalSection heading="4. WhatsApp and Meta rules">
        <p>
          You must follow the WhatsApp Business Messaging Policy, Meta’s applicable terms and Indian law. Meta controls account approval, templates, messaging limits, quality ratings and suspensions. We cannot guarantee approval or delivery.
        </p>
      </LegalSection>

      <LegalSection heading="5. Consent and opt-out">
        <p>
          You must have valid opt-in before messaging anyone, honour opt-out requests promptly and keep proof of consent. You are responsible for your content and contact lists.
        </p>
      </LegalSection>

      <LegalSection heading="6. Prohibited use">
        <p>
          Do not send spam, unlawful, misleading, abusive or infringing content; promote goods or services that Meta or the law prohibits; spread malware; or try to break, copy or resell the service without our written permission.
        </p>
      </LegalSection>

      <LegalSection heading="7. Fees and payment">
        <p>
          Plan fees are as shown on our pricing page or your order, plus applicable taxes. Meta’s per-message charges are billed separately and may change. Late or failed payment may lead to suspension.
        </p>
      </LegalSection>

      <LegalSection heading="8. Refunds">
        <p>
          Refunds are governed by our <a className="font-semibold text-[#166534] underline" href="/refund-policy">Refund Policy</a>.
        </p>
      </LegalSection>

      <LegalSection heading="9. AI features">
        <p>
          AI output may be inaccurate. Review your chatbot’s setup and do not rely on it for medical, legal, financial or emergency advice.
        </p>
      </LegalSection>

      <LegalSection heading="10. Ownership and data">
        <p>
          We own the service, software and branding. You own your content and data, and allow us to process them to provide the service. Our Privacy Policy applies.
        </p>
      </LegalSection>

      <LegalSection heading="11. Availability">
        <p>
          The service is provided “as is”. It may be interrupted by maintenance, Meta, internet or other third-party failures.
        </p>
      </LegalSection>

      <LegalSection heading="12. Suspension and termination">
        <p>
          You may cancel by writing to us. We may suspend or end access for breach, non-payment, legal risk or action by Meta. Dues already incurred remain payable.
        </p>
      </LegalSection>

      <LegalSection heading="13. Liability">
        <p>
          To the extent the law allows, we are not liable for indirect or consequential loss, including lost profit or data. Our total liability is limited to the fees you paid us in the three months before the claim.
        </p>
      </LegalSection>

      <LegalSection heading="14. Indemnity">
        <p>
          You will cover claims and costs arising from your content, your contact lists or your breach of these Terms or the law.
        </p>
      </LegalSection>

      <LegalSection heading="15. Law and disputes">
        <p>
          Indian law applies. Courts at Thane, Maharashtra have exclusive jurisdiction.
        </p>
      </LegalSection>

      <LegalSection heading="16. Changes and contact">
        <p>
          We may update these Terms and will post the new date. Continued use means you accept them. Contact: info@atwassup.com, +91 86001 26395.
        </p>
      </LegalSection>
    </LegalPageLayout>
  );
}
