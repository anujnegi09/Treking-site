import type { Metadata} from "next";
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
   title: "treking site",
  description:
    "treking site",
};

export default function RootLayout({
  children,
 }:Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <body className="min-h-screen flex flex-col">
        <Navbar />
        {children}
        </body>
    </html>
  );
}
