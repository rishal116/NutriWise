"use client";

import { useState } from "react";

const faqs = [
  {
    question: "What is NutriWise Premium?",
    answer:
      "NutriWise Premium gives you access to exclusive challenges, premium content, programs, and additional wellness features.",
  },
  {
    question: "Can I use NutriWise without a subscription?",
    answer:
      "Yes! You can continue using free NutriWise features, including publicly available challenges and resources.",
  },
  {
    question: "What happens when my subscription expires?",
    answer:
      "Your premium access will end when your subscription expires. You can continue using features available to free users.",
  },
  {
    question: "Can I upgrade from a monthly to a yearly plan?",
    answer:
      "You can choose a different available plan when purchasing or renewing your subscription. The applicable billing terms will be shown before payment.",
  },
  {
    question: "Is my payment secure?",
    answer:
      "Payments should be processed through NutriWise's configured secure payment provider. Always review the payment details before confirming.",
  },
];

export default function SubscriptionFaq() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section className="border-t border-emerald-100 bg-emerald-50/40">
      <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">
            Frequently asked questions
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Got questions?
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Here are some answers to help you get started.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;

            return (
              <article
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-emerald-100 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-sm font-semibold text-slate-900 sm:text-base">
                    {faq.question}
                  </span>

                  <span
                    className={`text-xl font-medium text-emerald-700 transition-transform ${
                      isOpen ? "rotate-45" : ""
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-emerald-100 px-6 py-5">
                    <p className="text-sm leading-7 text-slate-600">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}