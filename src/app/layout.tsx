import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Montserrat } from "next/font/google";



export const metadata: Metadata = {
  title: 'يوسف آيت صالح | الرقية الشرعية على منهاج الكتاب والسنة',
  description: 'معالج بالرقية الشرعية ملتزم بمنهج القرآن والسنة. نقدم علاجات للعين والحسد والسحر والمس مع سرية ومهنية تامة في المغرب.',
  keywords: ["الرقية الشرعية, يوسف آيت صالح, علاج العين, الحسد, السحر, المس, المغرب, راقي شرعي, شفاء بالقرآن, استشارات روحية"],
  openGraph: {
    "title": "يوسف آيت صالح | الرقية الشرعية",
    "description": "معالج بالرقية الشرعية ملتزم بمنهج القرآن والسنة في المغرب.",
    "url": "https://youssefaitsaleh.com",
    "siteName": "يوسف آيت صالح",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/columns-palace-alhambra-granada-spain-with-view-court-lions_181624-21717.jpg",
        "alt": "صورة الشيخ يوسف آيت صالح والقرآن"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "يوسف آيت صالح | الرقية الشرعية",
    "description": "معالج بالرقية الشرعية ملتزم بمنهج القرآن والسنة في المغرب.",
    "images": [
      "http://img.b2bpic.net/free-photo/columns-palace-alhambra-granada-spain-with-view-court-lions_181624-21717.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${montserrat.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
