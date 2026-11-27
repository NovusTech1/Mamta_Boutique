import "./globals.css";
import { Toaster } from 'react-hot-toast';

export const metadata = {
  title: "Mamta Boutique",
  description: "Catalogue website for Mamta Boutique, a premium fashion brand",
  icons: {
    icon: "/images/logo-mamta.jpg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">
        {children}
        <Toaster position="bottom-center" />
      </body>
    </html>
  );
}
