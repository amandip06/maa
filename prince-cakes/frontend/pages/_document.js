import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="utf-8" />
        <meta name="description" content="Premium handmade cakes and chocolates by Arpita Singh. Custom cakes, artisan chocolates, celebration specials." />
        <meta name="keywords" content="homemade cakes, handmade chocolates, custom cakes, birthday cakes, artisan chocolates, Haldia" />
        <meta property="og:title" content="Prince Home Made Cakes and Chocolates" />
        <meta property="og:description" content="Premium handmade cakes and artisan chocolates crafted with love." />
        <meta name="theme-color" content="#3d8a3c" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,700&family=Dancing+Script:wght@400;600;700&family=Lato:wght@300;400;700&display=swap"
          rel="stylesheet"
        />
        <link rel="manifest" href="/manifest.json" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
