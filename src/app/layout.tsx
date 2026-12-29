import { Public_Sans } from "next/font/google";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import "slick-carousel/slick/slick.css";
import "./assets/main.css";
import ClientWrapper from './Components/Common/ClientWrapper';

const public_sans = Public_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--body-color-font',
});

export const metadata = {
  metadataBase: new URL('https://www.attechglobal.com'),
  title: {
    default: 'Web Development & Digital Marketing Agency | AT Tech Global',
    template: '%s',
  },
  description: 'Web, app & marketing agency in Gurugram and Leicester. SEO, PPC, CRM, ERP & eCommerce. 21+ projects delivered. Get a free quote today.',
  keywords: ['web development company Gurgaon', 'digital marketing agency India', 'mobile app development company', 'SEO company Gurugram', 'ecommerce development India'],
  authors: [{ name: 'AT Tech Global', url: 'https://www.attechglobal.com/about' }],
  creator: 'AT Tech Global',
  publisher: 'AT Tech Global',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.attechglobal.com/',
    siteName: 'AT Tech Global',
    title: 'Web Development & Digital Marketing Agency | AT Tech Global',
    description: 'Web, app & marketing agency in Gurugram & Leicester. SEO, PPC, CRM, ERP & eCommerce. 21+ projects delivered.',
    images: [{ url: '/assets/img/og/og-default-new.jpg', width: 1200, height: 630, alt: 'AT Tech Global – Web Development & Digital Marketing Agency' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Web Development & Digital Marketing Agency | AT Tech Global',
    description: 'Web, app & marketing agency in Gurugram & Leicester. SEO, PPC, CRM, ERP & eCommerce. 21+ projects delivered.',
    images: ['/assets/img/og/og-default-new.jpg'],
    creator: '@attechglobal',
  },
  alternates: {
    canonical: 'https://www.attechglobal.com/',
  },
  verification: {
    google: 'CHANGE-ME-GSC-TOKEN',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="author" content="Themeservices" />
        <link rel="icon" href="/icon.png" sizes="any" />
        <link rel="icon" href="/assets/img/logo-3.png" sizes="any" />
        <link rel="preconnect" href="https://www.freeiconspng.com" />
        <link rel="preconnect" href="https://www.appsflyer.com" />
        <link rel="dns-prefetch" href="https://www.freeiconspng.com" />
        <link rel="dns-prefetch" href="https://www.appsflyer.com" />
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-TNT3Y26E7Q"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());

              gtag('config', 'G-TNT3Y26E7Q');
            `,
          }}
        />
      </head>
      <body className={`${public_sans.variable}`}>
        <ClientWrapper>
          {children}
        </ClientWrapper>
      </body>
    </html>
  );
}
