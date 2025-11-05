import React from 'react';
import Header from './Header';
import Footer from './Footer';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen-safe bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col safe-area-padding">
      <Header />
      <main className="flex-1 py-4 xs:py-6 sm:py-8 w-full">
        <div className="container-responsive">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Layout;