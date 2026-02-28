import MarketingPage from "../components/MarketingPage";
import { staticPages } from "../data/staticPages";

export default function AdvertisePage() {
  return <MarketingPage {...staticPages.advertise} />;
}
