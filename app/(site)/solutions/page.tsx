import { SolutionsIndex } from "@/components/views/CatalogViews";
import { pageMeta } from "@/lib/meta";
export const generateMetadata = () => pageMeta("/solutions", "Enterprise Solutions", "Solution capabilities from AI support to ERP and predictive maintenance.");
export default function Page() { return <SolutionsIndex />; }
