import Link from "next/link";

import { products } from "../lib/products";
import { site } from "../lib/site";

const product = products.lernado;

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-background">
      <div className="site-width flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-7 text-sm text-muted">
        <p>© {site.copyrightYear} {site.name}</p>
        <nav aria-label="Support and policies" className="flex flex-wrap gap-x-5 gap-y-3">
          <a href={`mailto:${site.contactEmail}`}>Contact</a>
          <Link href={product.privacyHref}>Privacy Policy</Link>
          <Link href={product.termsHref}>Terms of Use</Link>
          <Link href={product.deleteAccountHref}>Delete account</Link>
        </nav>
      </div>
    </footer>
  );
}
