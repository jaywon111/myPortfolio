import type { Metadata } from "next";
import { Inter, Syne, EB_Garamond, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const syne = Syne({ subsets: ["latin"], variable: "--font-syne" });
const garamond = EB_Garamond({
  subsets: ["latin"],
  style: ["italic"],
  variable: "--font-garamond",
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "Jay | Fullstack Developer",
  description: "Portfolio of Jay, a Fullstack Developer building clean, performant digital products across the stack.",
  metadataBase: new URL("https://jayisagod.vercel.app"),
  openGraph: {
    title: "Jay | Fullstack Developer",
    description: "Portfolio of Jay, a Fullstack Developer building clean, performant digital products.",
    type: "website",
    images: ["/pfp.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jay | Fullstack Developer",
    description: "Portfolio of Jay, a Fullstack Developer.",
    images: ["/pfp.svg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${syne.variable} ${garamond.variable} ${jetbrains.variable}`}
    >
      <body className="font-inter bg-paper text-ink antialiased">
        <SmoothScroll>
          <CustomCursor />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
