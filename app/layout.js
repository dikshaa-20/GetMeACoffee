import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SessionWrapper from "@/components/SessionWrapper";
const inter = Inter({
  subsets: ["latin"],
});

export const metadata = {
  title: "Get Me A ChAI -  Fund Your Projects",
  description: "This Website is a crowdfunding platform for creators",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} min-h-full flex flex-col`}>
        <SessionWrapper>
          <Navbar/>
        <div className="min-h-screen bg-[#000000] bg-[radial-gradient(#ffffff33_1px,#00091d_1px)] bg-[size:20px_20px] text-white">
          
  {children}
        </div>
      
        <Footer/>
        </SessionWrapper>
      </body>
    </html>
  );
}