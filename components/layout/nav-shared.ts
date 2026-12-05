/** Home is active only on "/"; other sections also stay active on their sub-pages (e.g. /blog/post). */
export function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Look of the top-level desktop links, shared by the plain links and the dropdown menu. */
export const navLinkBase =
  "group inline-flex h-10 w-max items-center justify-center rounded-lg bg-transparent px-4 py-2 text-[15px] font-medium text-foreground hover:text-primary hover:bg-secondary/60 focus:bg-secondary/60 focus:text-primary disabled:pointer-events-none disabled:opacity-50 data-[popup-open]:text-primary data-[popup-open]:bg-secondary/60 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-primary";
export const topItem = "atlas-underline bg-transparent text-[15px] font-medium hover:bg-transparent hover:text-primary focus:bg-transparent data-[popup-open]:bg-transparent data-[popup-open]:text-primary";

export const navColor = (pathname: string, href: string) => (isActive(pathname, href) ? "text-primary" : "text-foreground");
