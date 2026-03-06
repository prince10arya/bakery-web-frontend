import type { Metadata } from "next";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";

export const metadata: Metadata = {
  title: "SweetCrust Bakery — Handcrafted Cakes & Delights",
  description: "Discover artisan cakes, cupcakes, and pastries handcrafted with love. Custom cakes for birthdays, weddings, and every occasion. Order online for delivery.",
  keywords: "cake, bakery, custom cakes, birthday cakes, wedding cakes, cupcakes, pastries, order online",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
