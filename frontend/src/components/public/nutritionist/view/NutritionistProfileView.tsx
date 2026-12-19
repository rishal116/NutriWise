import type { NutritionistDetailDTO } from "@/dtos/user/nutri-browsing/nutri-detail.dto";

import NutritionistProfileHeader from "./NutritionistProfileHeader";
import NutritionistProfileSidebar from "./NutritionistProfileSidebar";
import NutritionistProfileContent from "./NutritionistProfileContent";
import NutritionistProfileHero from "./NutritionistProfileHero";

interface NutritionistProfileViewProps {
  data: NutritionistDetailDTO;
  username: string;
}

export default function NutritionistProfileView({
  data,
  username,
}: NutritionistProfileViewProps) {
  return (
    <div className="min-h-screen bg-slate-50 pb-20 font-sans">
      <NutritionistProfileHeader fullName={data.user.fullName} />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <NutritionistProfileHero data={data} username={username} />

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          <aside className="space-y-5 lg:col-span-4">
            <NutritionistProfileSidebar data={data} />
          </aside>

          <section className="lg:col-span-8">
            <NutritionistProfileContent data={data} username={username} />
          </section>
        </div>
      </main>
    </div>
  );
}
