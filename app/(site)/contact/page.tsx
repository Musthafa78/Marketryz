import { ContactView } from "@/components/views/CompanyViews";
import { pageMeta } from "@/lib/meta";
export const generateMetadata = () => pageMeta("/contact", "Contact", "Request a quotation, consultation or demo.");
export default function Page() { return <ContactView />; }
