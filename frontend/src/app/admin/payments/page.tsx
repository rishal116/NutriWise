import type { Metadata } from "next";

import AdminPayments from "@/components/admin/payments/AdminPayments";

export const metadata: Metadata = {
  title: "Payments & Wallets | Admin",
  description: "Manage NutriWise payments and wallets.",
  robots: {
    index: false,
    follow: false,
    noarchive: true,
  },
};

export default function AdminPaymentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Payments & Wallets
        </h1>
        <p className="text-sm text-muted-foreground">
          Monitor payments, wallets, and transactions.
        </p>
      </div>

      <AdminPayments />
    </div>
  );
}
