import { IndustriesIndex } from "@/components/views/CatalogViews";
import { pageMeta } from "@/lib/meta";
export const generateMetadata = () => pageMeta("/industries", "Industries", "Technology for sixteen industries.");
export default function Page() { return <IndustriesIndex />; }
