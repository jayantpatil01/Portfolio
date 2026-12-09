import React from "react";
import { Navbar } from "@/components/navigation/Navbar";
import { ScrollToTopButton } from "@/components/navigation/ScrollToTopButton";
import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SmoothScrollProvider>
      <Navbar />
      <main>{children}</main>
      <ScrollToTopButton />
    </SmoothScrollProvider>
  );
}
