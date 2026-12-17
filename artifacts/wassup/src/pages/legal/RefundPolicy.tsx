import LegalPageLayout, { LegalSection } from './LegalPageLayout';

export default function RefundPolicy() {
  return (
    <LegalPageLayout
      title="Refund Policy for AtWassup"
      description="Read AtWassup’s refund policy, including how cancellation affects any remaining service amount."
      heading="Refund Policy"
    >
      <LegalSection heading="1. Cancellation">
        <p>
          If you cancel the service, any remaining amount for the unused portion of your plan is not refundable.
        </p>
      </LegalSection>

      <LegalSection heading="2. Questions">
        <p>
          For questions about cancellation or this policy, contact info@atwassup.com or call +91 86001 26395.
        </p>
      </LegalSection>
    </LegalPageLayout>
  );
}
