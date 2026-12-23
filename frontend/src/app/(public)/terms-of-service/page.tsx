import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Read the terms and conditions governing your use of NutriWise nutrition coaching, programs, consultations, and platform services.",
  alternates: {
    canonical: "https://nutriwise.rishal.top/terms-of-service",
  },
};

export default function TermsOfServicePage() {
  return (
    <LegalPage
      title="Terms of Service"
      description="These terms explain the rules and responsibilities that apply when you access or use the NutriWise platform and its nutrition coaching services."
      lastUpdated="23 December 2026"
      sections={[
        {
          title: "About NutriWise",
          content: (
            <>
              <p>
                NutriWise is an online nutrition coaching platform that connects
                users with nutritionists and provides tools to support
                personalized nutrition programs, consultations, progress
                tracking, and related services.
              </p>
              <p>
                In these terms, &quot;NutriWise&quot;, &quot;we&quot;,
                &quot;our&quot;, and &quot;us&quot; refer to the operator of the
                NutriWise platform. &quot;You&quot; and &quot;user&quot; refer
                to anyone accessing or using the platform.
              </p>
            </>
          ),
        },
        {
          title: "Acceptance of Terms",
          content: (
            <>
              <p>
                By creating an account, accessing the platform, purchasing a
                program, booking a consultation, or otherwise using NutriWise,
                you agree to these Terms of Service and our applicable policies,
                including our Refund Policy and Privacy Policy.
              </p>
              <p>
                If you do not agree with these terms, you should not use
                services that require acceptance of them.
              </p>
            </>
          ),
        },
        {
          title: "Eligibility and Accounts",
          content: (
            <>
              <p>
                You must provide accurate and complete information when creating
                an account and keep your account information reasonably up to
                date.
              </p>
              <p>
                You are responsible for maintaining the confidentiality of your
                login credentials and for activity performed through your
                account. Notify us promptly if you suspect unauthorized access.
              </p>
              <p>
                You must not impersonate another person, provide misleading
                information, create accounts for fraudulent purposes, or misuse
                another user&apos;s account.
              </p>
            </>
          ),
        },
        {
          title: "Platform Services",
          content: (
            <>
              <p>
                Depending on your account and the services available, NutriWise
                may provide:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Nutritionist profiles and nutrition coaching programs.</li>
                <li>Personalized nutrition plans and program activities.</li>
                <li>Online consultation scheduling and meetings.</li>
                <li>
                  Program progress, health information, and activity tracking.
                </li>
                <li>Communication features between users and nutritionists.</li>
                <li>Payment processing and related account features.</li>
              </ul>
              <p>
                Features may change, improve, or become unavailable from time to
                time. We will make reasonable efforts to communicate material
                changes that affect purchased services.
              </p>
            </>
          ),
        },
        {
          title: "Nutritionist Services",
          content: (
            <>
              <p>
                Nutritionists using NutriWise are responsible for the
                professional services, recommendations, and plans they provide
                to users, subject to applicable law and their professional
                obligations.
              </p>
              <p>
                A nutritionist&apos;s profile, qualifications, specialization,
                availability, and service descriptions should be reviewed before
                purchasing a service.
              </p>
              <p>
                NutriWise provides the platform and related technology. Unless
                expressly stated otherwise, the platform does not independently
                guarantee a particular outcome from an individual
                nutritionist&apos;s services.
              </p>
            </>
          ),
        },
        {
          title: "Health and Medical Disclaimer",
          content: (
            <>
              <p>
                NutriWise provides nutrition and wellness-related tools and
                services. Information available on the platform is not a
                substitute for medical diagnosis, treatment, or emergency
                medical care.
              </p>
              <p>
                Always consult a qualified healthcare professional about medical
                conditions, medication, allergies, pregnancy, eating disorders,
                or other health concerns before making significant dietary or
                lifestyle changes.
              </p>
              <p>
                Do not use the platform to seek emergency assistance. Contact
                the appropriate emergency or healthcare service when necessary.
              </p>
              <p>
                Individual results may vary. We do not guarantee specific
                weight, fitness, health, or nutrition outcomes.
              </p>
            </>
          ),
        },
        {
          title: "Programs and Consultations",
          content: (
            <>
              <p>
                Program duration, included activities, pricing, and service
                features are displayed before purchase. Access and participation
                are subject to the purchased program&apos;s description and
                applicable instructions.
              </p>
              <p>
                Consultation bookings are subject to the selected
                nutritionist&apos;s availability and the displayed booking
                details.
              </p>
              <p>
                You are responsible for providing accurate information needed to
                deliver the service and for participating in accordance with the
                agreed schedule.
              </p>
            </>
          ),
        },
        {
          title: "Payments and Pricing",
          content: (
            <>
              <p>
                Prices, applicable taxes, and other charges will be displayed
                before you confirm a purchase, where applicable. You agree to
                pay the amount shown at checkout using an available payment
                method.
              </p>
              <p>
                Payments may be processed by third-party payment service
                providers. Their payment processing terms and security
                procedures may also apply.
              </p>
              <p>
                A purchase is subject to successful payment confirmation and the
                applicable service activation process. Payment confirmation does
                not guarantee a service that is subsequently unavailable; such
                cases will be handled under our Refund Policy and applicable
                law.
              </p>
            </>
          ),
        },
        {
          title: "Cancellations and Refunds",
          content: (
            <>
              <p>
                Cancellation and refund requests are governed by our{" "}
                <a
                  href="/refund-policy"
                  className="font-semibold text-emerald-700 underline underline-offset-4"
                >
                  Refund Policy
                </a>
                .
              </p>
              <p>
                Refund eligibility may depend on the service purchased, whether
                the service has started or been delivered, the amount of service
                already provided, and the reason for the request.
              </p>
              <p>
                Nothing in these terms limits any consumer rights or remedies
                that cannot lawfully be excluded.
              </p>
            </>
          ),
        },
        {
          title: "User Responsibilities",
          content: (
            <>
              <p>You agree that you will not:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  Use NutriWise for unlawful, fraudulent, or misleading
                  purposes.
                </li>
                <li>Submit false health, identity, or payment information.</li>
                <li>
                  Attempt unauthorized access to accounts, systems, or data.
                </li>
                <li>
                  Disrupt platform functionality or interfere with other users.
                </li>
                <li>
                  Copy, distribute, or commercially exploit platform content
                  without permission.
                </li>
                <li>
                  Harass, threaten, or abuse users, nutritionists, or staff.
                </li>
                <li>Upload malicious software or harmful content.</li>
              </ul>
            </>
          ),
        },
        {
          title: "Intellectual Property",
          content: (
            <>
              <p>
                The NutriWise name, branding, platform design, software, and
                original platform content are owned by or licensed to their
                respective rights holders.
              </p>
              <p>
                You may use the platform for its intended personal purposes. You
                must not reproduce, modify, distribute, or commercially exploit
                protected content without prior authorization, except where
                permitted by law.
              </p>
              <p>
                Content submitted by users remains subject to the rights of its
                owner. You grant NutriWise permission to use such content only
                as reasonably necessary to operate, provide, secure, and improve
                the services, subject to our Privacy Policy and applicable law.
              </p>
            </>
          ),
        },
        {
          title: "Privacy and Personal Information",
          content: (
            <>
              <p>
                We handle personal information in accordance with our Privacy
                Policy and applicable data protection laws.
              </p>
              <p>
                You should provide only accurate information and should not
                submit another person&apos;s personal or health information
                without the necessary authority or consent.
              </p>
            </>
          ),
        },
        {
          title: "Third-Party Services",
          content: (
            <>
              <p>
                NutriWise may integrate with third-party services for payments,
                video meetings, authentication, hosting, or other platform
                functions.
              </p>
              <p>
                Third-party services may be governed by their own terms and
                privacy policies. We are not responsible for independent
                services outside our reasonable control, subject to applicable
                law.
              </p>
            </>
          ),
        },
        {
          title: "Suspension and Termination",
          content: (
            <>
              <p>
                We may restrict, suspend, or terminate access where reasonably
                necessary to address fraud, security risks, unlawful activity,
                serious violations of these terms, or risks to other users or
                the platform.
              </p>
              <p>
                Where reasonably possible, we will provide notice and an
                opportunity to address the issue. Termination does not remove
                rights or obligations that have already accrued, including
                applicable refund rights.
              </p>
            </>
          ),
        },
        {
          title: "Platform Availability",
          content: (
            <>
              <p>
                We aim to keep NutriWise available and functioning reliably.
                However, uninterrupted access cannot be guaranteed. Maintenance,
                technical issues, network failures, or events beyond our
                reasonable control may temporarily affect the platform.
              </p>
            </>
          ),
        },
        {
          title: "Limitation of Liability",
          content: (
            <>
              <p>
                To the extent permitted by applicable law, NutriWise will not be
                responsible for indirect or consequential losses arising from
                the use of the platform.
              </p>
              <p>
                Nothing in these terms excludes or limits liability where such
                exclusion or limitation is prohibited by applicable law,
                including rights available to consumers.
              </p>
            </>
          ),
        },
        {
          title: "Changes to These Terms",
          content: (
            <>
              <p>
                We may update these terms to reflect changes in our services,
                operations, or legal requirements. The updated version will be
                published on this page with a revised date.
              </p>
              <p>
                Where required, we will notify users of material changes and
                obtain any necessary consent.
              </p>
            </>
          ),
        },
        {
          title: "Governing Law and Disputes",
          content: (
            <>
              <p>
                These terms are governed by the laws of India, subject to
                applicable consumer protection laws and the jurisdiction of
                competent courts or authorities.
              </p>
              <p>
                We encourage users to contact our support team first so that
                concerns can be reviewed and resolved where possible. This does
                not restrict any statutory right to approach a competent
                authority or consumer forum.
              </p>
            </>
          ),
        },
        {
          title: "Contact and Grievance Redressal",
          content: (
            <>
              <p>
                For questions, complaints, or concerns regarding these terms,
                contact:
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
                We will handle complaints in accordance with applicable legal
                requirements and our grievance-redressal process.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
