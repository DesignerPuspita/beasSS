// pages/component/AppLayout.js
import React from "react";
import { useHome } from "../../util/context/homecontext";
import Header from "./Header";
import Footer from "./Footer";

const AppLayout = ({ children }) => {
  const { homeData, loading } = useHome();

  return (
    <>
      {/* Header with loading state */}
      <Header homeData={homeData} loading={loading} />

      {/* Page content */}
      <main>{children}</main>

      {/* Footer */}
      <Footer homeData={homeData} />
    </>
  );
};

export default AppLayout;
