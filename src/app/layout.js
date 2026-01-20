import {
  Fugaz_One,
  Montserrat,
  Poppins
} from "next/font/google";
import "./globals.css";
import { SiteConfigProvider } from "@/src/context/SiteConfigContext";
import SplashWrapper from "@/components/common/SplashWrapper";

const fugaz = Fugaz_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-fugaz",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata = {
  title: 'MeezTreats',
  description: 'Delicious food for you',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${fugaz.variable} ${montserrat.variable} ${poppins.variable} bg-base text-text-base antialiased transition-colors duration-500`}>
          <SiteConfigProvider>
            <SplashWrapper>
              {children}
            </SplashWrapper>
          </SiteConfigProvider>
      </body>
    </html>
  );
}
