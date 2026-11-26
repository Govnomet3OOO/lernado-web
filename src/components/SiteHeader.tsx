import Link from "next/link";

import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { products } from "../lib/products";
import { paths, site } from "../lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-background/95 backdrop-blur-sm">
      <div className="site-width flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
        <Link href={paths.home} aria-label={`${site.name} home`} className="flex items-center gap-2.5">
          <Logo src="/lernado-mark.svg" width={713} height={1402} className="h-9 w-auto" />
          <span className="text-[1.45rem] font-bold tracking-[-0.055em]">{site.name}</span>
        </Link>
        <nav aria-label="Main navigation" className="flex items-center gap-3 text-sm font-semibold sm:gap-6">
          <Link href="/#inside" className="hidden text-muted hover:text-foreground sm:block">Inside the app</Link>
          <ThemeToggle />
          <a href={products.lernado.googlePlayHref} className="rounded-full border border-line bg-card px-4 py-2.5 hover:border-accent-text">
            Google Play
          </a>
        </nav>
      </div>
    </header>
  );
}
