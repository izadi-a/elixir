import { Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import { ThemeProvider } from "next-themes";
import ScrollToTop from "@/components/ScrollToTop";
import Aoscompo from "@/utils/aos";
import { DonationProvider } from "./context/donationContext";
import SessionProviderComp from "@/components/nextauth/SessionProvider";
import { AuthDialogProvider } from "./context/AuthDialogContext";
const montserrat = Montserrat({ subsets: ["latin"] });
import NextTopLoader from "nextjs-toploader";
import { Providers } from "./providers";
import { NextIntlClientProvider, useLocale, useMessages } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import { BasketProvider } from "./context/basketContext";

type Props = {
  children: React.ReactNode;
  session: any;
  params: any;
};

export default async function RootLayout({
  children,
  session,
}: Readonly<Props>) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    // <html lang="fa" suppressHydrationWarning dir="rtl">
    <html
      lang={locale}
      dir={locale === "fa" ? "rtl" : "ltr"}
      suppressHydrationWarning
    >
      <body className={montserrat.className}>
        <NextIntlClientProvider messages={messages} locale={locale}>
          <Providers>
            <NextTopLoader color="#FF4D7E" />
            <DonationProvider>
              <AuthDialogProvider>
                <BasketProvider>
                  {
                    //TODO: Check BasketProvider location
                  }
                  <SessionProviderComp session={session}>
                    <ThemeProvider
                      attribute="class"
                      enableSystem={true}
                      defaultTheme="system"
                    >
                      <Aoscompo>
                        <Header />
                        {children}
                        <Footer />
                      </Aoscompo>
                      <ScrollToTop />
                    </ThemeProvider>
                  </SessionProviderComp>
                </BasketProvider>
              </AuthDialogProvider>
            </DonationProvider>
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
