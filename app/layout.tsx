import type { Metadata, Viewport } from "next";

import { DevSwitcher } from "@/components/dev-switcher";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { palette } from "@/content/brand";
import { profile } from "@/content/profile";
import { baseOpenGraph, shareImage, siteTitle } from "@/content/seo";
import { colorSchemeScript } from "@/lib/color-scheme";
import { fontPresetStyle } from "@/lib/font-preset-style";
import { siteConfig } from "@/site.config";
import { theme } from "@/lib/theme";

import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: { default: siteTitle, template: `%s · ${profile.name}` },
  description: profile.description,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: profile.url }],
  creator: profile.name,
  openGraph: baseOpenGraph,
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: profile.description,
    images: [shareImage],
  },
  icons: { icon: { url: "/icon.svg", type: "image/svg+xml" }, apple: "/apple-touch-icon.png" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: palette.light.canvas },
    { media: "(prefers-color-scheme: dark)", color: palette.dark.canvas },
  ],
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { fontPreset } = siteConfig;
  const presetFonts = fontPreset ? await import("./preset-fonts") : null;

  return (
    <html
      lang="en"
      className={presetFonts ? `${fontVariables} ${presetFonts.presetFontVariables}` : fontVariables}
      style={fontPreset ? fontPresetStyle(fontPreset, theme.after ? "after" : "classic") : undefined}
      data-preset={fontPreset}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className={theme.heroAura ? "relative isolate" : undefined}>
        {process.env.NODE_ENV === "development" && <DevSwitcher theme={siteConfig.theme} fontPreset={siteConfig.fontPreset} />}
        {theme.fullSite && <script dangerouslySetInnerHTML={{ __html: colorSchemeScript }} />}
        {theme.fullSite ? <FullSiteShell>{children}</FullSiteShell> : <OnePageShell>{children}</OnePageShell>}
      </body>
    </html>
  );
}

function OnePageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-content flex-col px-6">
      <main className="flex-1 pt-16 sm:pt-24">{children}</main>
      <SiteFooter />
    </div>
  );
}

function FullSiteShell({ children }: { children: React.ReactNode }) {
  if (theme.review) {
    return (
      <div className="px-6 md:px-8">
        <div className="mx-auto flex min-h-dvh max-w-tablet flex-col lg:max-w-wide">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </div>
    );
  }

  if (theme.after) {
    return (
      <div className="px-6 md:px-8">
        <div className="mx-auto flex min-h-dvh max-w-tablet flex-col gap-16 pt-6 pb-12 sm:gap-24 sm:pt-12 sm:pb-16 lg:max-w-wide">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </div>
    );
  }

  return (
    <div className="px-6 md:px-8">
      <div className="mx-auto flex min-h-dvh max-w-tablet flex-col lg:max-w-content">
        <SiteHeader />
        <main className="flex-1 pt-15 sm:pt-24">{children}</main>
        <SiteFooter />
      </div>
    </div>
  );
}
