import { InsightsIndex } from "@/components/views/ContentViews";
import { getPosts } from "@/lib/server/content";
import { pageMeta } from "@/lib/meta";
export const revalidate = 300;
export const generateMetadata = () => pageMeta("/insights", "Insights and Resources", "Articles on AI, software engineering, testing and cloud.");
export default async function Page() { return <InsightsIndex posts={await getPosts()} />; }
