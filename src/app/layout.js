import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";



export const metadata = {
  title: "Profile Page",
  description: "azki service Task",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex flex-col justify-between h-screen ">
        <Header/>
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
