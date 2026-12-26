import { useEffect, useState } from "react";
const read = () => location.hash.startsWith("#/") ? location.hash.slice(1) : "/";
export function usePathname() { const [p, set] = useState(read); useEffect(() => { const h = () => set(read()); addEventListener("hashchange", h); return () => removeEventListener("hashchange", h); }, []); return p; }
export const useRouter = () => ({ push: (h: string) => { location.hash = h; }, refresh: () => {} });
