import { ServicesIndex } from "@/components/views/ServiceViews";
import { pageMeta } from "@/lib/meta";
export const generateMetadata = () => pageMeta("/services", "IT Services", "AI, software, testing, cloud, data, security and managed IT services.");
export default function Page() { return <ServicesIndex />; }
