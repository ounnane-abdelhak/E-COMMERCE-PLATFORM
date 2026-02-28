import MarketingPage from "../components/MarketingPage";
import { staticPages } from "../data/staticPages";

export default function ReturnsPage() {
  return <MarketingPage {...staticPages.returns} />;
}
