import type { Metadata } from "next";

import { LernadoAppPage } from "../components/LernadoAppPage";
import { products } from "../lib/products";

const product = products.lernado;
const title = `${product.name} — English Vocabulary Builder for Android`;

export const metadata: Metadata = {
  title: {
    absolute: title,
  },
  description: product.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: product.name,
    title,
    description: product.description,
    images: [{ url: "/lernado-icon.png", width: 1024, height: 1024, alt: "The Lernado lighthouse" }],
  },
  twitter: {
    card: "summary",
    title,
    description: product.description,
    images: ["/lernado-icon.png"],
  },
};

export default function Home() {
  return <LernadoAppPage />;
}
