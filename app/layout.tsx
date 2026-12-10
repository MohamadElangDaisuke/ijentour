import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import ScrollManager from "./component/ui/ScrollManager";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plus-jakarta-sans",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F1FAFA" },
    { media: "(prefers-color-scheme: dark)", color: "#102329" },
  ],
};

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://www.mountijentour.com";

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: {
    default: "Mount Ijen Tour | Mount Ijen Crater & Blue Fire Banyuwangi",
    template: "%s | Mount Ijen Tour Banyuwangi",
  },
  description: "Mount Ijen Crater tour packages in Banyuwangi, rare electric blue fire phenomenon, golden sunrise, Baluran National Park, and De Djawatan Forest with licensed local guides.",
  keywords: [
    "Mount Ijen tour",
    "Banyuwangi tour",
    "Ijen blue fire",
    "Ijen midnight trip",
    "Kawah Wurung",
    "Baluran National Park",
    "De Djawatan forest",
    "Banyuwangi travel package",
    "Ijen crater open trip",
    "Ijen private tour",
  ],
  authors: [{ name: "Mount Ijen Tour Expedition" }],
  creator: "Mount Ijen Tour",
  publisher: "Mount Ijen Tour",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Mount Ijen Tour | Mount Ijen Crater & Blue Fire Banyuwangi",
    description: "Explore the wonder of Mount Ijen's electric blue fire and the best landscapes of Banyuwangi with licensed local guides.",
    url: APP_URL,
    siteName: "Mount Ijen Tour Banyuwangi",
    images: [
      {
        url: `${APP_URL}/images/HeroSection.webp`,
        width: 1200,
        height: 630,
        alt: "Mount Ijen Crater Exploration Banyuwangi",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mount Ijen Tour | Mount Ijen Crater & Blue Fire Banyuwangi",
    description: "Official Mount Ijen tour packages with gas respirators, certified local guides, and hotel pickup.",
    images: [`${APP_URL}/images/HeroSection.webp`],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={plusJakartaSans.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={`${plusJakartaSans.className} font-sans text-secondary-950 bg-secondary-50 min-h-screen flex flex-col antialiased overflow-x-clip`}>
        <ScrollManager />
        <script
          id="theme-init"
          dangerouslySetInnerHTML={{
            __html: `(() => {
              const savedTheme = localStorage.getItem("mountijentour-theme") || localStorage.getItem("ijentour-theme");
              const pathname = window.location.pathname;
              const isPublicSubpage = pathname !== "/" && !pathname.startsWith("/admin");
              const defaultTheme = isPublicSubpage ? "dark" : "light";
              const theme = savedTheme === "dark" || savedTheme === "light" ? savedTheme : defaultTheme;
              document.documentElement.classList.toggle("public-subpage", isPublicSubpage);
              document.documentElement.classList.toggle("dark", theme === "dark");
              document.documentElement.style.colorScheme = theme;
            })();`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
