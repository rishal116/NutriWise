import { CreditCard, Wallet } from "lucide-react";

export type AdminFinancialTab = "payments" | "wallets";

interface AdminPaymentTabsProps {
  activeTab: AdminFinancialTab;
  onChange: (tab: AdminFinancialTab) => void;
}

export default function AdminPaymentTabs({
  activeTab,
  onChange,
}: AdminPaymentTabsProps) {
  const tabs = [
    {
      id: "payments" as const,
      label: "Payments",
      icon: CreditCard,
    },
    {
      id: "wallets" as const,
      label: "Wallets",
      icon: Wallet,
    },
  ];

  return (
    <div className="flex gap-6 border-b border-gray-200">
      {tabs.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          onClick={() => onChange(id)}
          className={`inline-flex items-center gap-2 border-b-2 px-1 pb-3 text-sm font-medium transition ${
            activeTab === id
              ? "border-emerald-600 text-emerald-700"
              : "border-transparent text-gray-500 hover:text-gray-800"
          }`}
        >
          <Icon className="h-4 w-4" />
          {label}
        </button>
      ))}
    </div>
  );
}
