import type { Metadata } from "next";

import CheckoutSuccessClient from "@/components/public/checkout/CheckoutSuccessClient";

export const metadata: Metadata = {
  title: "Payment Successful",
  description:
    "Your NutriWise nutrition coaching purchase confirmation and payment status.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CheckoutSuccessPage() {
  return <CheckoutSuccessClient />;
}
