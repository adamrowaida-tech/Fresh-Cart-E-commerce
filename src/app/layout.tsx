import type { Metadata } from "next";
import { Exo } from "next/font/google";
import "./globals.css";
import Navbar from "./_components/Navbar/Navbar";
import Footer from "./_components/Footer/Footer";
import { Toaster } from "@/components/ui/toast";
import Providers from "./_components/Providers/Providers";
import { getAllCategories } from "@/api/services/routemisr.service";

const exo = Exo({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-exo",
});

export const metadata: Metadata = {
  title: "FreshCart",
  description: "Your one-stop shop for fresh products",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const categories = await getAllCategories();

  return (
    <html lang="en">
      <body className={`${exo.variable} font-sans`}>
        <Providers>
          <Navbar categories={categories ?? []} />
          {children}
          <Toaster />
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
