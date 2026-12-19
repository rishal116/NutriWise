import type { NutritionistDetailDTO } from "@/dtos/user/nutri-browsing/nutri-detail.dto";

import NutritionistProfessionalDetails from "@/components/public/nutritionist/view/NutritionistProfessionalDetails";
import NutritionistSuccessHighlights from "@/components/public/nutritionist/view/NutritionistSuccessHighlights";

interface NutritionistProfileSidebarProps {
  data: NutritionistDetailDTO;
}

export default function NutritionistProfileSidebar({
  data,
}: NutritionistProfileSidebarProps) {
  const { profile } = data;

  return (
    <>
      <NutritionistProfessionalDetails profile={profile} />

      <NutritionistSuccessHighlights
        totalPeopleCoached={profile.totalPeopleCoached}
        totalExperienceYears={profile.totalExperienceYears}
        rating={profile.rating}
      />
    </>
  );
}
