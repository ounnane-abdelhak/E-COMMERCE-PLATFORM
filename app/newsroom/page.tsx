import MarketingPage from "../components/MarketingPage";
import { staticPages } from "../data/staticPages";

export default function NewsroomPage() {
  return <MarketingPage {...staticPages.newsroom} />;
}
