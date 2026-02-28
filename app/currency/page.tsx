import MarketingPage from "../components/MarketingPage";
import { staticPages } from "../data/staticPages";

export default function CurrencyPage() {
  return <MarketingPage {...staticPages.currency} />;
}
