import type { Metadata } from "next";
import { Providers } from "@/components/providers";
import { site } from "@/config";
import "@/styles/global.css";

const ogDescription =
  "Lead AI Engineer building vision-language models, document intelligence, and computer vision systems.";

export const metadata: Metadata = {
  metadataBase: new URL("https://muharramsyah.github.io"),
  title: `${site.name} — ${site.role}`,
  description:
    "AI/ML Engineer building generative AI platforms, computer vision pipelines, and production ML infrastructure.",
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: `${site.name} — ${site.role}`,
    description: ogDescription,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: ogDescription,
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="light">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
