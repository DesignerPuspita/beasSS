// pages/_app.js
import 'bootstrap/dist/css/bootstrap.min.css';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import '../public/assets/css/styles.css';
import '../public/assets/css/responsive.css';
import "@flaticon/flaticon-uicons/css/all/all.css";
import 'nprogress/nprogress.css'; // Import NProgress styles

import { useEffect } from 'react';
import { useRouter } from 'next/router';
import NProgress from 'nprogress';

import { HomeProvider } from "../util/context/homecontext";
import { IndustryProvider } from "../util/context/industrycontext";
import { ServiceProvider } from "../util/context/servicecontext";

import AppLayout from './component/AppLayout'; // NEW: layout component

// Configure NProgress
NProgress.configure({ showSpinner: false });

export default function MyApp({ Component, pageProps }) {
  const router = useRouter();

  useEffect(() => {
    const handleStart = () => {
      NProgress.start();
    };

    const handleStop = () => {
      NProgress.done();
    };

    router.events.on('routeChangeStart', handleStart);
    router.events.on('routeChangeComplete', handleStop);
    router.events.on('routeChangeError', handleStop);

    return () => {
      router.events.off('routeChangeStart', handleStart);
      router.events.off('routeChangeComplete', handleStop);
      router.events.off('routeChangeError', handleStop);
    };
  }, [router]);

  return (
    <>
    {/* Google Tag Manager */}

      <script
        id="gtm-script"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-PPFDQXZG');
          `,
        }}
      />


    <HomeProvider>
      <IndustryProvider>
        <ServiceProvider>
          <AppLayout>
            <Component {...pageProps} />
          </AppLayout>
        </ServiceProvider>
      </IndustryProvider>
    </HomeProvider>

    </>
  );
}
