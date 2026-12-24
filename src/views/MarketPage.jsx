import MemberBar from "../navigation/MemberBar";
import SearchMasthead from "../sections/bidding/SearchMasthead";
import OrderFeed from "../sections/bidding/OrderFeed";
import PageFooter from "../sections/common/PageFooter";

export default function MarketPage() {
  return (
    <>
      <MemberBar />
      <SearchMasthead />
      <OrderFeed />
      <PageFooter />
    </>
  );
}
