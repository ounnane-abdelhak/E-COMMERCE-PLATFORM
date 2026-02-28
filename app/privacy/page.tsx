import MarketingPage from "../components/MarketingPage";
import { staticPages } from "../data/staticPages";

export default function PrivacyPage() {
  return <MarketingPage {...staticPages.privacy} />;
}
