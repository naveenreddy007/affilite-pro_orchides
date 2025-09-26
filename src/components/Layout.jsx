import React from 'react';
import Header from './ui/Header';
import MobileFooter from './MobileFooter';

const Layout = ({ children, showMobileFooter = true }) => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className={`pt-16 ${showMobileFooter ? 'pb-20 md:pb-0' : ''}`}>
        {children}
      </main>
      {showMobileFooter && <MobileFooter />}
    </div>
  );
};

export default Layout;