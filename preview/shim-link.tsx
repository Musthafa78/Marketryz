import React from "react";
export default React.forwardRef<HTMLAnchorElement, any>(function Link({ href, ...p }, ref) { return <a ref={ref} href={`#${href}`} {...p} />; });
