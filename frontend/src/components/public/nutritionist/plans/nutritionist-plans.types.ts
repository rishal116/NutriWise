import type { NutritionistDetailDTO } from "@/dtos/user/nutri-browsing/nutri-detail.dto";
import type { NutritionistPlanDTO } from "@/dtos/user/nutri-plan-browsing/nutri-plan.dto";

export interface NutritionistPlansProfileProps {
  profile: NutritionistDetailDTO;
}

export interface NutritionistPlanListProps {
  plans: NutritionistPlanDTO[];
  selectedPlan: NutritionistPlanDTO | null;
  loading: boolean;
  onSelect: (plan: NutritionistPlanDTO) => void;
}

export interface NutritionistPlanDetailsProps {
  plan: NutritionistPlanDTO | null;
}

export interface NutritionistCheckoutBarProps {
  plan: NutritionistPlanDTO | null;
  isOwnProfile: boolean;
  onCheckout: () => void;
}
