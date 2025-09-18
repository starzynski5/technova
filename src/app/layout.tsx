import "./globals.scss";
import Navbar from "./layouts/Navbar";
import ProductCard from "./components/ProductCard";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body>
        <Navbar />
        <ProductCard name="Sample Product" description="This is a sample product description." imageUrl="https://miro.medium.com/v2/resize:fit:720/format:webp/1*uEImESJuQA-lS76C5JrOag.jpeg" price={99.99} />
        {children}
      </body>
    </html>
  );
}
