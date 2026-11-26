import { LegacyRedirect } from "../../components/LegacyRedirect";
import { products } from "../../lib/products";
import { legacyRedirectMetadata } from "../lernado/legacy";

export const metadata = legacyRedirectMetadata;

export default function Page() {
  return <LegacyRedirect href={products.lernado.googlePlayHref} />;
}
