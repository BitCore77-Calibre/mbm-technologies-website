import type { Metadata } from "next";
import { absoluteUrl } from "./site-config";

const ogImage = { url: absoluteUrl("/og.jpg"), width: 1200, height: 630, alt: "MBM Technologies — Secure. Intelligent. Decentralized." };

/**
 * Metadata for one page: title, description, its own canonical address and
 * its own sharing link (Open Graph / X). Next.js replaces the layout's
 * openGraph block per page, so the image is repeated here.
 */
export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | MBM Technologies`, description, url, type: "website", siteName: "MBM Technologies", images: [ogImage] },
    twitter: { card: "summary_large_image", title: `${title} | MBM Technologies`, description, images: [ogImage.url] },
  };
}
