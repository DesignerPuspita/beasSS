// pages/_app.js
import 'bootstrap/dist/css/bootstrap.min.css';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import '../public/assets/css/styles.css';
import '../public/assets/css/responsive.css';
import "@flaticon/flaticon-uicons/css/all/all.css";

import { HomeProvider } from "../util/context/homecontext";
import { IndustryProvider } from "../util/context/industrycontext";
import { ServiceProvider } from "../util/context/servicecontext";

import AppLayout from './component/AppLayout'; // NEW: layout component

export default function MyApp({ Component, pageProps }) {
  return (
    <HomeProvider>
      <IndustryProvider>
        <ServiceProvider>
          <AppLayout>
            <Component {...pageProps} />
          </AppLayout>
        </ServiceProvider>
      </IndustryProvider>
    </HomeProvider>
  );
}
