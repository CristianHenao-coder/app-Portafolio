

import "./globals.css";
import Footer from "@/components/footer/footer";
import NavMain from "@/components/navMain/NavMain";
import { ToastContainer } from "react-toastify";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
  
      
        // antialiased → mejora la suavidad del texto (mejor renderizado de fuentes)
      >
        <NavMain />
        {children}
        <ToastContainer />
         <Footer />
      </body>
    </html>
  );
}