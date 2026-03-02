import { ReactNode } from "react";
import { NextIntlClientProvider } from "next-intl";
import { cookies } from "next/headers";
import { Roboto } from "next/font/google";
import ConditionalLayout from "../components/ConditionalLayout";
import "./globals.css";
import "antd/dist/reset.css";
import Providers from "../components/Providers";

type Props = { children: ReactNode };

const COOKIE = "locale";
const fallbackLocale = "mn";

const roboto = Roboto({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

async function loadMessages(locale: string) {
  return (await import(`../messages/${locale}.json`)).default;
}

export default async function RootLayout({ children }: Props) {
  const locale = (await cookies()).get(COOKIE)?.value ?? fallbackLocale;
  const messages = await loadMessages(locale);

  return (
    <html lang={locale} className={roboto.className}>
      <body className="flex flex-col h-full relative">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Providers>
            <ConditionalLayout>{children}</ConditionalLayout>
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
