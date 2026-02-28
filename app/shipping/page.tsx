import MarketingPage from "../components/MarketingPage";
import { staticPages } from "../data/staticPages";

export default function ShippingPage() {
  return <MarketingPage {...staticPages.shipping} />;
}
