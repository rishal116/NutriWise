import type { Metadata } from "next";

import CheckoutClient from "@/components/public/checkout/CheckoutClient";

interface CheckoutPageProps {
  searchParams: Promise<{
    plan?: string;
  }>;
}

export const metadata: Metadata = {
  title: "Checkout",
  description:
    "Review your selected nutrition coaching plan and complete your purchase securely with NutriWise.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function CheckoutPage({
  searchParams,
}: CheckoutPageProps) {
  const { plan } = await searchParams;

  return <CheckoutClient slug={plan ?? null} />;
}
