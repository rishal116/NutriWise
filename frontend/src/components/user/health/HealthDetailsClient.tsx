"use client";

import { useCallback, useEffect, useState } from "react";

import HealthDetailsForm from "@/components/user/health/HealthDetailsForm";

import HealthOverview from "./HealthOverview";
import HealthSkeleton from "./HealthSkeleton";

import { healthDetailsService } from "@/services/user/healthDetails.service";

import type { HealthDetailsResponseDto } from "@/dtos/user/health/health-details.response.dto";

export default function HealthDetailsClient() {
  const [data, setData] = useState<HealthDetailsResponseDto | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [editing, setEditing] = useState(false);

  const fetchDetails = useCallback(async () => {
    setIsLoading(true);

    try {
      const response = await healthDetailsService.getHealthDetails();
      setData(response);
    } catch (error) {
      console.error("Failed to fetch health details:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchDetails();
  }, [fetchDetails]);

  if (isLoading) {
    return (
      <main className="mx-auto max-w-6xl p-6">
        <div className="mb-6 flex items-center gap-2">
          <span className="h-6 w-1 rounded-full bg-emerald-600" />

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Health Profile
          </h1>
        </div>

        <HealthSkeleton />
      </main>
    );
  }

  if (!data || editing) {
    return (
      <HealthDetailsForm
        initialData={data}
        onSuccess={() => {
          setEditing(false);
          void fetchDetails();
        }}
      />
    );
  }

  return <HealthOverview data={data} onEdit={() => setEditing(true)} />;
}
