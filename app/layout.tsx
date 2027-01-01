import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Appear from "@/components/Appear";
import Nav from "@/components/Nav";
import ProfileCard from "@/components/ProfileCard";
import ScrollRefresh from "@/components/ScrollRefresh";
import Signature from "@/components/Signature";
import SiteMotion from "@/components/SiteMotion";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: {
    default: "Muhammad Shaheer | Portfolio",
    template: "%s | Muhammad Shaheer | Portfolio",
  },
  description:
    "Full Stack Developer, AI Engineer, and UI&UX Designer building modern web experiences, intelligent applications, and scalable digital solutions.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full" suppressHydrationWarning>
        <div className="site-shell">
          <SiteMotion />
          <ScrollRefresh />
          <Nav />
          <Appear className="profile-col" delay={80}>
            <ProfileCard />
          </Appear>
          <Appear delay={180}>
            <main>{children}</main>
          </Appear>
        </div>
        <Signature />
      </body>
    </html>
  );
}
