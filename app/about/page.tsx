import MarketingPage from "../components/MarketingPage";
import { staticPages } from "../data/staticPages";

export default function AboutPage() {
  return <MarketingPage {...staticPages.about} />;
}
