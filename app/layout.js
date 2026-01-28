import MainHeader from "@/components/main-header/main-header";
import "./globals.css";
import MainFooter from "@/components/main-footer/main-footer";

export const metadata = {
  title: "Product Catalog",
  description: "Search From Your Shop",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <MainHeader />
        <main style={{ flex: 1 }}>{children}</main>
        <MainFooter />
      </body>
    </html>
  );
}
