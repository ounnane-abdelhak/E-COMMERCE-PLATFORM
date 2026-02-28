import MarketingPage from "../components/MarketingPage";
import { staticPages } from "../data/staticPages";

export default function TermsPage() {
  return <MarketingPage {...staticPages.terms} />;
}
