import { CasesIndex } from "@/components/views/ContentViews";
import { getCases } from "@/lib/server/content";
import { pageMeta } from "@/lib/meta";
export const revalidate = 300;
export const generateMetadata = () => pageMeta("/case-studies", "Case Studies", "Illustrative solution scenarios.");
export default async function Page() { return <CasesIndex cases={await getCases()} />; }
