import "./globals.css";
import { Public_Sans, Source_Serif_4 } from "next/font/google";
import Providers from "@/components/Providers";
import ConditionalChrome from "@/components/ConditionalChrome";
import { NAME, ROLE, SITE_URL } from "@/lib/site";

const body = Public_Sans({ subsets: ["latin"], variable: "--font-body" });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif" });

const description = `${NAME} builds AI automation systems with n8n and Gemini, and software in C# and Blazor.`;

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${NAME}, ${ROLE}`, template: `%s | ${NAME}` },
  description,
  openGraph: { type: "website", siteName: NAME, title: `${NAME}, ${ROLE}`, description },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={`${body.variable} ${serif.variable} font-sans antialiased`}>
        <Providers>
          <ConditionalChrome>{children}</ConditionalChrome>
        </Providers>
      </body>
    </html>
  );
}
