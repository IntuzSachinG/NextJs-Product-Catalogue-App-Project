import MainHeader from "@/components/main-header/main-header";
import "./globals.css";

export const metadata = {
  title: "Product Catalog",
  description: "Search From Your Shop",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <MainHeader />
        {children}
      </body>
    </html>
  );
}
