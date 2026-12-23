import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Refund Policy | NutriWise",
  description:
    "Understand NutriWise refund eligibility, program cancellations, consultation cancellations, and refund processing.",
  alternates: {
    canonical: "https://nutriwise.rishal.top/refund-policy",
  },
};

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund Policy"
      description="Our Refund Policy explains when you can request a refund for nutrition programs, consultations, and other paid services on NutriWise."
      lastUpdated="23 December 2026"
      sections={[
        {
          title: "Introduction",
          content: (
            <>
              <p>
                At NutriWise, we aim to provide a transparent and fair
                purchasing experience. This policy explains how refund and
                cancellation requests are reviewed and processed.
              </p>
              <p>
                This policy applies to payments made through NutriWise for
                nutritionist programs, consultation sessions, and other paid
                services offered on the platform.
              </p>
              <p>
                This policy does not limit any refund or consumer rights
                available under applicable law.
              </p>
            </>
          ),
        },
        {
          title: "General Refund Principles",
          content: (
            <>
              <p>Refund eligibility is assessed based on factors including:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>The type of service purchased.</li>
                <li>Whether the service has started or been delivered.</li>
                <li>The amount of service already provided.</li>
                <li>The reason for cancellation or the refund request.</li>
                <li>
                  Whether the service was unavailable, defective, or materially
                  different from its description.
                </li>
                <li>Any applicable legal requirements.</li>
              </ul>
              <p>
                Refund requests are reviewed individually. A request will not be
                rejected solely because a service is described as non-refundable
                where applicable law requires a refund.
              </p>
            </>
          ),
        },
        {
          title: "Nutrition Program Refunds",
          content: (
            <>
              <p>
                Nutrition programs may involve preparation, personalized plan
                creation, program activation, daily activities, and nutritionist
                support.
              </p>
              <p>
                If you request cancellation before meaningful program services
                have been delivered, we will review the request and determine
                whether a full or partial refund is appropriate.
              </p>
              <p>
                If a program has already started, the value of services
                delivered may be considered when calculating an eligible refund.
                This can include completed program days and personalized
                services already provided.
              </p>
              <p>
                Where a program is cancelled partway through its duration, the
                refund may be calculated proportionately based on the unused
                portion of the service, subject to the purchase terms,
                applicable cancellation rules, and applicable law.
              </p>
              <p>
                The calculation will take account of the amount already earned
                for services delivered. Any commission or internal settlement
                allocation between NutriWise and a nutritionist does not, by
                itself, reduce the consumer&apos;s legal refund entitlement.
              </p>
            </>
          ),
        },
        {
          title: "Consultation Session Refunds",
          content: (
            <>
              <p>
                Consultation refunds depend on the booking status, cancellation
                circumstances, and whether the consultation was delivered.
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>Before the consultation:</strong> Requests may be
                  eligible for a full or partial refund depending on the
                  applicable booking conditions and cancellation circumstances.
                </li>
                <li>
                  <strong>Nutritionist cancellation:</strong> If a nutritionist
                  cancels and the consultation cannot be rescheduled, an
                  appropriate refund or alternative arrangement will be offered.
                </li>
                <li>
                  <strong>Platform or technical failure:</strong> If a
                  consultation cannot be delivered because of a significant
                  platform failure, the request will be reviewed for a refund or
                  rescheduling.
                </li>
                <li>
                  <strong>After completion:</strong> A refund is not ordinarily
                  available merely because a user is dissatisfied with an
                  outcome. However, complaints involving deficient or materially
                  misrepresented services will be reviewed under applicable law.
                </li>
              </ul>
            </>
          ),
        },
        {
          title: "When You May Be Eligible for a Refund",
          content: (
            <>
              <p>A refund may be considered in circumstances such as:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>You were charged more than once for the same purchase.</li>
                <li>
                  Your payment succeeded but the purchased service was not made
                  available.
                </li>
                <li>
                  The nutritionist or NutriWise cannot provide the purchased
                  service.
                </li>
                <li>
                  The service is materially different from what was advertised
                  or agreed.
                </li>
                <li>
                  The service is defective or deficient in circumstances where a
                  refund is required by law.
                </li>
                <li>
                  A cancellation or refund is otherwise required under
                  applicable law or the purchase terms.
                </li>
              </ul>
            </>
          ),
        },
        {
          title: "Situations Requiring Individual Review",
          content: (
            <>
              <p>Some requests require an individual review, including:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>A user stops participating after a program has started.</li>
                <li>A user misses scheduled activities or consultations.</li>
                <li>
                  A user requests cancellation after personalized work has been
                  delivered.
                </li>
                <li>A consultation is missed by the user or nutritionist.</li>
                <li>
                  A program is interrupted because of exceptional circumstances.
                </li>
              </ul>
              <p>
                We will consider the circumstances, service delivery, applicable
                purchase conditions, and consumer rights before making a
                decision. A request will not be automatically denied without
                considering the relevant facts.
              </p>
            </>
          ),
        },
        {
          title: "How to Request a Refund",
          content: (
            <>
              <p>To request a refund:</p>
              <ol className="list-decimal space-y-2 pl-6">
                <li>
                  Contact NutriWise support through the official contact details
                  on our website.
                </li>
                <li>
                  Provide your registered account email or relevant account
                  details.
                </li>
                <li>Include the payment or order reference, if available.</li>
                <li>
                  Explain the reason for your request and attach relevant
                  supporting information.
                </li>
              </ol>
              <p>
                Please do not send passwords, full card numbers, CVV codes, or
                other sensitive payment credentials.
              </p>
              <p>
                We may request additional information reasonably necessary to
                review the request.
              </p>
            </>
          ),
        },
        {
          title: "Refund Review and Processing",
          content: (
            <>
              <p>
                We will review refund requests and communicate the decision
                through the contact information associated with your request.
              </p>
              <p>
                Once an eligible refund is approved, it will be initiated
                through the applicable payment provider or payment method,
                subject to applicable legal requirements.
              </p>
              <p>
                The time taken for the amount to appear in your account may
                depend on the payment provider, bank, and payment method. We
                will provide relevant transaction information where available.
              </p>
              <p>
                If a refund is delayed or unsuccessful, contact support with
                your payment reference so that we can investigate.
              </p>
            </>
          ),
        },
        {
          title: "Duplicate or Incorrect Payments",
          content: (
            <>
              <p>
                If you believe that you were charged twice or charged an
                incorrect amount, contact us with the relevant payment
                references.
              </p>
              <p>
                After verification, confirmed duplicate or incorrect charges
                will be handled for refund in accordance with applicable law and
                payment provider procedures.
              </p>
            </>
          ),
        },
        {
          title: "Refund Method",
          content: (
            <>
              <p>
                Wherever possible, approved refunds will be returned through the
                original payment method. If this is not possible, we will
                communicate an appropriate alternative in accordance with
                applicable law and payment provider rules.
              </p>
              <p>
                A refund credited to an internal NutriWise wallet is not a
                substitute for a monetary refund where applicable law requires
                the amount to be returned through an appropriate payment method.
              </p>
            </>
          ),
        },
        {
          title: "Non-Waiver of Consumer Rights",
          content: (
            <>
              <p>
                Nothing in this policy excludes, restricts, or waives consumer
                rights or remedies that cannot legally be excluded or
                restricted.
              </p>
              <p>
                Where this policy conflicts with mandatory applicable law, the
                applicable legal requirement will prevail.
              </p>
            </>
          ),
        },
        {
          title: "Changes to This Policy",
          content: (
            <>
              <p>
                We may update this Refund Policy to reflect changes in our
                services, payment processes, or legal requirements. Updates will
                be published on this page with a revised date.
              </p>
              <p>
                Any change will be subject to applicable legal requirements and
                will not remove rights that have already accrued.
              </p>
            </>
          ),
        },
        {
          title: "Contact and Grievance Redressal",
          content: (
            <>
              <p>
                For refund requests, payment concerns, or complaints, contact:
              </p>
              <ul className="space-y-2">
                <li>
                  <strong>Platform:</strong> NutriWise
                </li>
                <li>
                  <strong>Legal entity:</strong> [Insert registered legal name]
                </li>
                <li>
                  <strong>Registered address:</strong> [Insert complete
                  registered address]
                </li>
                <li>
                  <strong>Support email:</strong> [Insert official support
                  email]
                </li>
                <li>
                  <strong>Grievance officer:</strong> [Insert name and
                  designation]
                </li>
                <li>
                  <strong>Grievance contact:</strong> [Insert official grievance
                  email and contact details]
                </li>
              </ul>
              <p>
                We will acknowledge and address complaints within the timelines
                required by applicable law.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
