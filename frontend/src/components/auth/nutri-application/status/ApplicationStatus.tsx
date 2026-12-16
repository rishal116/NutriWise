"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { nutritionistApplicationService } from "@/services/nutritionist/nutriApplication.service";
import { userAuthService } from "@/services/user/userAuth.service";
import { getErrorMessage } from "@/utils/getErrorMessage";

import ApplicationStatusCard, {
  type ApplicationStatusResponse,
} from "./ApplicationStatusCard";
import ApplicationStatusError from "./ApplicationStatusError";

export default function ApplicationStatus() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [isActionLoading, setIsActionLoading] = useState(false);
  const [status, setStatus] = useState<ApplicationStatusResponse | null>(null);
  const [fetchError, setFetchError] = useState(false);

  const fetchStatus = useCallback(async (): Promise<void> => {
    try {
      setLoading(true);
      setFetchError(false);

      const response =
        await nutritionistApplicationService.getApplicationStatus();

      if (!response.data) {
        throw new Error("Application status data is unavailable.");
      }

      setStatus(response.data);
    } catch (error: unknown) {
      setFetchError(true);
      toast.error(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchStatus();
  }, [fetchStatus]);

  const handleAction = async (href: string): Promise<void> => {
    if (isActionLoading) return;

    setIsActionLoading(true);

    try {
      if (status?.applicationStatus === "approved") {
        await userAuthService.switchRole("nutritionist");
      }

      router.push(href);
    } catch (error: unknown) {
      toast.error(getErrorMessage(error));
      setIsActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
      </div>
    );
  }

  if (fetchError || !status) {
    return <ApplicationStatusError onRetry={fetchStatus} />;
  }

  return (
    <ApplicationStatusCard
      status={status}
      isActionLoading={isActionLoading}
      onAction={handleAction}
    />
  );
}
