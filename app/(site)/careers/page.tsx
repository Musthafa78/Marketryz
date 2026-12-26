import { CareersView } from "@/components/views/CompanyViews";
import { getJobs } from "@/lib/server/content";
import { pageMeta } from "@/lib/meta";
export const revalidate = 300;
export const generateMetadata = () => pageMeta("/careers", "Careers", "Open roles, internships and general applications.");
export default async function Page() { return <CareersView jobs={await getJobs()} />; }
