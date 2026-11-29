import type { Metadata, Viewport } from "next";
import "@fontsource/google-sans/400.css";
import "@fontsource/google-sans/500.css";
import "@fontsource/google-sans/600.css";
import Script from "next/script";
import "./globals.css";

const title = "ClasSync: your weekly class routine, one glance away";
const description =
  "ClasSync knows which class is on, which room to walk to and when the next exam is, and lights up your lock screen before each class. Free Android app and web dashboard.";

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL once the site has a domain.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title,
  description,
  applicationName: "ClasSync",
  keywords: ["class routine", "class schedule", "timetable app", "student planner", "class reminder", "exam countdown"],
  authors: [{ name: "Mahtamun Hoque Fahim", url: "https://github.com/mahtamun-hoque-fahim" }],
  openGraph: { title, description, type: "website", siteName: "ClasSync", images: ["/favicon.png"] },
  twitter: { card: "summary", title, description },
  icons: { icon: "/favicon.png" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Hide reveal targets before first paint; un-hide if the scripts never run. */}
        <Script
          id="fx"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html:
              "if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('fx');setTimeout(function(){if(!window.__fx)d.classList.remove('fx')},3000)}",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
