import LegalPageLayout, { LegalSection } from './LegalPageLayout';

export default function PrivacyPolicy() {
  return (
    <LegalPageLayout
      title="Privacy Policy for the AtWassup WhatsApp Business Platform"
      description="Learn how AtWassup collects and uses website, WhatsApp Business, enquiry, account and billing data, and how people can request access, correction or deletion."
      heading="Privacy Policy"
      effectiveDate="2026-07-01"
    >
      <LegalSection heading="1. Who we are">
        <p>
          AtWassup is operated by ATWASSUP (“AtWassup”, “we”, “us”), Khanna Compound, Chawl No. 8/1, Vitthalwadi Road, Near Hanuman Mandir, Ulhasnagar 3, Ulhasnagar, Thane, Maharashtra 421002, India. Udyam Registration Number: UDYAM-MH-33-0870030. We provide WhatsApp Business API setup, messaging automation, campaigns, AI chatbots, WhatsApp Flows and integrations.
        </p>
      </LegalSection>

      <LegalSection heading="2. Our role">
        <p>
          For website visitors, enquirers and account holders, we decide how personal data is used. For messages and contact lists that our business customers handle through our service, the customer decides the purpose and we process the data on their instructions. If a business messaged you using AtWassup, please contact that business first.
        </p>
      </LegalSection>

      <LegalSection heading="3. Data we collect">
        <ul className="list-disc space-y-2 pl-5">
          <li>Enquiry and account data: name, mobile number, email, business name and your message.</li>
          <li>WhatsApp business data: business account ID, phone number ID, display name, message templates and access tokens you authorise.</li>
          <li>Customer data processed for you: contact numbers, names, message content, media, delivery status and opt-in records.</li>
          <li>Billing data: invoices, GSTIN and payment status. Card and bank details are handled by our payment provider.</li>
          <li>Technical data: IP address, browser, device, pages visited and cookies.</li>
        </ul>
      </LegalSection>

      <LegalSection heading="4. How we use data">
        <p>
          We use data to answer enquiries, set up and run the service, send and receive messages, provide chatbot replies, bill you, give support, keep the service secure, improve it and meet legal duties. We send our own marketing only with your consent, which you can withdraw at any time. We do not sell personal data.
        </p>
      </LegalSection>

      <LegalSection heading="5. Meta and WhatsApp data">
        <p>
          We use data received from Meta and WhatsApp APIs only to provide the services you request, in line with Meta’s Platform Terms and WhatsApp’s business terms and policies. Messages sent through the service are also processed by Meta under its own terms.
        </p>
      </LegalSection>

      <LegalSection heading="6. AI features">
        <p>
          Chatbot features may send message content to our own chatbot to generate replies. AI replies can be wrong. We do not use your customers’ messages to train general AI models.
        </p>
      </LegalSection>

      <LegalSection heading="7. Sharing">
        <p>
          We share data only with: Meta and WhatsApp; hosting, AI, payment, email and analytics providers working for us; CRMs or tools you choose to connect; and authorities where the law requires it. Our website uses Google Tag Manager and Google Maps, which may collect technical data under Google’s policies.
        </p>
      </LegalSection>

      <LegalSection heading="8. Storage and transfers">
        <p>
          Data may be processed in India and other countries where our providers operate, subject to applicable law.
        </p>
      </LegalSection>

      <LegalSection heading="9. Retention">
        <p>
          Enquiry data is kept for 12 months. Account and message data is kept while your account is active and deleted within 24 days after closure, unless the law requires us to keep it longer.
        </p>
      </LegalSection>

      <LegalSection heading="10. Security">
        <p>
          We use reasonable safeguards such as encrypted connections and restricted access. No system is completely secure. We will report personal data breaches as required by law.
        </p>
      </LegalSection>

      <LegalSection heading="11. Your rights">
        <p>
          You may ask to access, correct, update or erase your personal data, withdraw consent, nominate another person to act for you, or raise a grievance, as provided under applicable law, including the Digital Personal Data Protection Act, 2023.
        </p>
      </LegalSection>

      <LegalSection heading="12. Data deletion">
        <p>
          To delete your data, email info@atwassup.com with the subject “Data Deletion Request” from your registered email, or include your registered mobile number. We may verify your identity. We will complete the request within 3 days and confirm by email, except for records the law requires us to keep.
        </p>
      </LegalSection>

      <LegalSection heading="13. Cookies">
        <p>
          Cookies help the site work and measure traffic. You can block them in your browser, though some features may stop working.
        </p>
      </LegalSection>

      <LegalSection heading="14. Children">
        <p>
          Our services are for businesses and are not directed at anyone under 18.
        </p>
      </LegalSection>

      <LegalSection heading="15. Changes and contact">
        <p>
          We may update this policy and will post the new effective date here. We respond within 5 days.
        </p>
      </LegalSection>
    </LegalPageLayout>
  );
}
