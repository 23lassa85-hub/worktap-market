import MemberBar from "../navigation/MemberBar";
import TalentSummary from "../sections/cabinet/TalentSummary";
import ServicePortfolio from "../sections/cabinet/ServicePortfolio";
import FeedbackWall from "../sections/cabinet/FeedbackWall";
import PageFooter from "../sections/common/PageFooter";

export default function CabinetPage() {
  return (
    <>
      <MemberBar />
      <TalentSummary />
      <ServicePortfolio />
      <FeedbackWall />
      <PageFooter />
    </>
  );
}
