import React, { lazy, Suspense } from "react";
export default function dynamic(load: () => Promise<any>, o: { loading?: () => React.ReactNode } = {}) { const C = lazy(load); return (p: any) => <Suspense fallback={o.loading?.()}><C {...p} /></Suspense>; }
