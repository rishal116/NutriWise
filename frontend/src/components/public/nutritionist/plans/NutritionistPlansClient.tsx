"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { nutritionistBrowsingService } from "@/services/user/nutriBrowsing.service";
import { nutritionistPlanBrowsingService } from "@/services/user/nutriPanBrowsing.service";

import type { NutritionistDetailDTO } from "@/dtos/user/nutri-browsing/nutri-detail.dto";
import type { NutritionistPlanDTO } from "@/dtos/user/nutri-plan-browsing/nutri-plan.dto";

import { useAppSelector } from "@/redux/hooks";

import NutritionistPlansHeader from "./NutritionistPlansHeader";
import NutritionistPlansProfile from "./NutritionistPlansProfile";
import NutritionistPlanList from "./NutritionistPlanList";
import NutritionistPlanDetails from "./NutritionistPlanDetails";
import NutritionistHowItWorks from "./NutritionistHowItWorks";
import NutritionistCheckoutBar from "./NutritionistCheckoutBar";

interface NutritionistPlansClientProps {
  username: string;
}

export default function NutritionistPlansClient({
  username,
}: NutritionistPlansClientProps) {
  const router = useRouter();
  const currentUser = useAppSelector((state) => state.auth.user);

  const [profile, setProfile] = useState<NutritionistDetailDTO | null>(null);
  const [plans, setPlans] = useState<NutritionistPlanDTO[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<NutritionistPlanDTO | null>(
    null,
  );

  const [profileLoading, setProfileLoading] = useState(true);
  const [plansLoading, setPlansLoading] = useState(true);

  const isOwnProfile = currentUser?.username === profile?.user.username;

  useEffect(() => {
    let isActive = true;

    const fetchProfile = async () => {
      setProfileLoading(true);
      setProfile(null);

      try {
        const result =
          await nutritionistBrowsingService.getNutritionistProfile(username);

        if (isActive) {
          setProfile(result);
        }
      } catch (error) {
        console.error("Failed to fetch nutritionist profile:", error);

        if (isActive) {
          setProfile(null);
        }
      } finally {
        if (isActive) {
          setProfileLoading(false);
        }
      }
    };

    void fetchProfile();

    return () => {
      isActive = false;
    };
  }, [username]);

  useEffect(() => {
    let isActive = true;

    const fetchPlans = async () => {
      setPlansLoading(true);
      setPlans([]);
      setSelectedPlan(null);

      try {
        const result = await nutritionistPlanBrowsingService.getPlans(username);

        if (isActive) {
          const publishedPlans = result ?? [];

          setPlans(publishedPlans);
          setSelectedPlan(publishedPlans[0] ?? null);
        }
      } catch (error) {
        console.error("Failed to fetch nutritionist plans:", error);

        if (isActive) {
          setPlans([]);
          setSelectedPlan(null);
        }
      } finally {
        if (isActive) {
          setPlansLoading(false);
        }
      }
    };

    void fetchPlans();

    return () => {
      isActive = false;
    };
  }, [username]);

  const handleCheckout = () => {
    if (!selectedPlan || isOwnProfile) {
      return;
    }

    router.push(`/checkout?plan=${encodeURIComponent(selectedPlan.slug)}`);
  };

  if (profileLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="space-y-4 text-center">
          <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-emerald-600 border-r-transparent" />
          <p className="text-sm font-semibold tracking-wide text-emerald-700">
            Loading plans...
          </p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-lg font-semibold text-rose-600">
          Nutritionist profile not found.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-36 font-sans">
      <NutritionistPlansHeader
        username={username}
        nutritionistName={profile.user.fullName}
        onBack={() => router.back()}
      />

      <NutritionistPlansProfile profile={profile} />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          <NutritionistPlanList
            plans={plans}
            selectedPlan={selectedPlan}
            loading={plansLoading}
            onSelect={setSelectedPlan}
          />

          <div className="lg:col-span-5">
            <NutritionistPlanDetails plan={selectedPlan} />
          </div>
        </div>
      </main>

      <NutritionistHowItWorks />

      <NutritionistCheckoutBar
        plan={selectedPlan}
        isOwnProfile={isOwnProfile}
        onCheckout={handleCheckout}
      />
    </div>
  );
}
