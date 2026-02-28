import MarketingPage from "../components/MarketingPage";
import { staticPages } from "../data/staticPages";

export default function CareersPage() {
  return <MarketingPage {...staticPages.careers} />;
}
