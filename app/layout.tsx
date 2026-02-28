import type { Metadata } from "next";
import { CartProvider } from "./components/CartProvider";
import { CommerceProvider } from "./components/CommerceProvider";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import { UserProfileProvider } from "./components/UserProfileProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "E-COMMERCE | Marketplace UI",
  description:
    "A full ecommerce frontend experience with homepage, category, product, cart, and checkout flows.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="ambient-surface text-slate-900 antialiased">
        <UserProfileProvider>
          <CommerceProvider>
            <CartProvider>
              <SiteHeader />
              {children}
              <SiteFooter />
            </CartProvider>
          </CommerceProvider>
        </UserProfileProvider>
      </body>
    </html>
  );
}
