import AccountBar from "../navigation/AccountBar";
import FeaturedServices from "../sections/landing/FeaturedServices";
import HeroShowcase from "../sections/landing/HeroShowcase";
import BusinessPitch from "../sections/landing/BusinessPitch";
import OrderWorkflow from "../sections/landing/OrderWorkflow";
import TopTalentGrid from "../sections/landing/TopTalentGrid";
import PageFooter from "../sections/common/PageFooter";

export default function WelcomePage() {
  return (
    <>
      <AccountBar />
      <HeroShowcase />
      <FeaturedServices />
      <TopTalentGrid />
      <OrderWorkflow />
      <BusinessPitch />
      <PageFooter />
    </>
  );
}
