import { TechnologiesView } from "@/components/views/CatalogViews";
import { pageMeta } from "@/lib/meta";
export const generateMetadata = () => pageMeta("/technologies", "Technology Hub", "Frontend, backend, AI, cloud, testing and data technologies we work with.");
export default function Page() { return <TechnologiesView />; }
