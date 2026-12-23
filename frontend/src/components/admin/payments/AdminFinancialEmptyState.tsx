import { Search } from "lucide-react";

interface AdminFinancialEmptyStateProps {
  title: string;
  description: string;
}

export default function AdminFinancialEmptyState({
  title,
  description,
}: AdminFinancialEmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
      <div className="mb-3 rounded-full bg-gray-100 p-3">
        <Search className="h-5 w-5 text-gray-400" />
      </div>

      <h3 className="text-sm font-semibold text-gray-900">{title}</h3>

      <p className="mt-1 max-w-sm text-sm text-gray-500">{description}</p>
    </div>
  );
}
