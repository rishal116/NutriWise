"use client";

import { useEffect, useState } from "react";

import { nutritionistBrowsingService } from "@/services/user/nutriBrowsing.service";
import type { NutritionistDetailDTO } from "@/dtos/user/nutri-browsing/nutri-detail.dto";

import NutritionistProfileView from "./NutritionistProfileView";

interface NutritionistProfileClientProps {
  username: string;
}

export default function NutritionistProfileClient({
  username,
}: NutritionistProfileClientProps) {
  const [data, setData] = useState<NutritionistDetailDTO | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function fetchProfile() {
      try {
        setLoading(true);

        const result =
          await nutritionistBrowsingService.getNutritionistProfile(username);

        if (isMounted) {
          setData(result);
        }
      } catch (error) {
        console.error("Failed to fetch nutritionist profile:", error);

        if (isMounted) {
          setData(null);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    void fetchProfile();

    return () => {
      isMounted = false;
    };
  }, [username]);

  if (loading) {
    return <div className="min-h-screen animate-pulse bg-slate-50" />;
  }

  if (!data) {
    return <div className="py-20 text-center">Nutritionist not found.</div>;
  }

  return <NutritionistProfileView data={data} username={username} />;
}
