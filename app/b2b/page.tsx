import MarketingPage from "../components/MarketingPage";
import { staticPages } from "../data/staticPages";

export default function B2bPage() {
  return <MarketingPage {...staticPages.b2b} />;
}
