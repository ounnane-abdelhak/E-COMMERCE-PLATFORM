import MarketingPage from "../components/MarketingPage";
import { staticPages } from "../data/staticPages";

export default function ReloadBalancePage() {
  return <MarketingPage {...staticPages.reloadBalance} />;
}
