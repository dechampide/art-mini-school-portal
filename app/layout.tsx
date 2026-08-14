import type {Metadata} from "next";
import {headers} from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3000";
  const forwardedProto = requestHeaders.get("x-forwarded-proto");
  const protocol =
    forwardedProto ?? (host.startsWith("localhost") ? "http" : "https");
  const baseUrl = new URL(`${protocol}://${host}`);
  const description =
    "色・デッサン・デザイン・彫刻など、中学校美術の62テーマを1分動画で楽しく学べるポータル。";
  const imageUrl = new URL("/og.png", baseUrl).toString();

  return {
    metadataBase: baseUrl,
    title: "ART MINI｜センくんと学ぶ中学校美術",
    description,
    icons: {
      icon: "/mascot/senkun-wave.png",
      shortcut: "/mascot/senkun-wave.png",
    },
    openGraph: {
      title: "ART MINI｜1分で、美術の見え方が増える",
      description,
      type: "website",
      locale: "ja_JP",
      images: [{url: imageUrl, width: 1672, height: 941, alt: "ART MINI"}],
    },
    twitter: {
      card: "summary_large_image",
      title: "ART MINI｜1分で、美術の見え方が増える",
      description,
      images: [imageUrl],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
