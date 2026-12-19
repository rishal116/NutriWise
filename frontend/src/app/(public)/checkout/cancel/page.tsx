import type { Metadata } from "next";

import CheckoutCancelClient from "@/components/public/checkout/CheckoutCancelClient";

export const metadata: Metadata = {
  title: "Payment Cancelled",
  description:
    "Your NutriWise checkout was cancelled. You can return and try purchasing your nutrition coaching plan again.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CheckoutCancelPage() {
  return <CheckoutCancelClient />;
}
