import type { Metadata } from "next";
import { Fraunces, Noto_Naskh_Arabic, Noto_Sans_Malayalam, Noto_Serif_Malayalam, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const malayalam = Noto_Sans_Malayalam({
  subsets: ["malayalam"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-malayalam-face",
  display: "swap",
});

const malayalamSerif = Noto_Serif_Malayalam({
  subsets: ["malayalam"],
  weight: ["600", "700"],
  variable: "--font-malayalam-serif",
  display: "swap",
});

const arabic = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic-face",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "സന്ദേശം — Blog & News",
    template: "%s · സന്ദേശം",
  },
  description: "Latest Islamic articles, announcements and community news.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sourceSans.variable} ${fraunces.variable} ${malayalam.variable} ${malayalamSerif.variable} ${arabic.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
