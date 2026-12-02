import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileFooter from "@/components/MobileFooter";
import LrFx from "@/components/lr/LrFx";
import TopBtn from "@/components/lr/TopBtn";
import "../lr.css";

export const metadata: Metadata = {
  // Inherit from root layout
};

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="lr">
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <MobileFooter />
      <TopBtn />
      <LrFx />
    </div>
  );
}
