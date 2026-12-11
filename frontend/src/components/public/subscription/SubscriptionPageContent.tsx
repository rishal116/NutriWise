import PremiumBenefits from "./PremiumBenefits";
import SubscriptionCTA from "./SubscriptionCTA";
import SubscriptionComparison from "./SubscriptionComparison";
import SubscriptionFaq from "./SubscriptionFaq";
import SubscriptionFooter from "./SubscriptionFooter";
import SubscriptionHero from "./SubscriptionHero";
import SubscriptionPricing from "./SubscriptionPricing";

export default function SubscriptionPageContent() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <SubscriptionHero />
      <PremiumBenefits />
      <SubscriptionPricing />
      <SubscriptionComparison />
      <SubscriptionFaq />
      <SubscriptionCTA />
      <SubscriptionFooter />
    </main>
  );
}