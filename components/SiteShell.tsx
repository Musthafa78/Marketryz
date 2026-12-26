import { Header } from "./layout/Header";
import { Footer } from "./layout/Footer";
import { SearchDialog } from "./layout/Search";
import { Assistant, BackToTop, Cookies } from "./layout/Widgets";
import { Toaster } from "./layout/Toast";
export function SiteShell({ children }: { children: React.ReactNode }) {
  return <><Header /><main id="main" tabIndex={-1} className="outline-none">{children}</main><Footer /><SearchDialog /><Assistant /><BackToTop /><Cookies /><Toaster /></>;
}
