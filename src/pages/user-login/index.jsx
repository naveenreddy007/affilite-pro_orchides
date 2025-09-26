import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginForm from './components/LoginForm';
import LoginHeader from './components/LoginHeader';
import TrustIndicators from './components/TrustIndicators';
import RegistrationPrompt from './components/RegistrationPrompt';

const UserLogin = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn === 'true') {
      navigate('/user-dashboard');
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background">
      {/* Main Content */}
      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Left Section - Login Form */}
        <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
          <div className="w-full max-w-md space-y-8">
            {/* Header - Only show on mobile */}
            <div className="lg:hidden">
              <LoginHeader />
            </div>

            {/* Login Form */}
            <div className="bg-card border border-border rounded-xl p-8 shadow-elevation-2">
              <div className="space-y-6">
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-foreground">Sign In</h2>
                  <p className="text-muted-foreground mt-2">
                    Enter your credentials to access your account
                  </p>
                </div>
                
                <LoginForm />
              </div>
            </div>

            {/* Mobile Trust Indicators */}
            <div className="lg:hidden">
              <TrustIndicators />
            </div>
          </div>
        </div>

        {/* Right Section - Desktop Only */}
        <div className="hidden lg:flex lg:w-96 xl:w-[28rem] bg-muted/30 border-l border-border">
          <div className="flex flex-col justify-center p-8 space-y-8">
            {/* Header */}
            <LoginHeader />

            {/* Registration Prompt */}
            <RegistrationPrompt />

            {/* Trust Indicators */}
            <TrustIndicators />
          </div>
        </div>
      </div>
      {/* Mobile Registration Prompt */}
      <div className="lg:hidden p-6 bg-muted/30 border-t border-border">
        <RegistrationPrompt />
      </div>
      {/* Footer */}
      <footer className="bg-card border-t border-border py-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-sm text-muted-foreground">
                © {new Date()?.getFullYear()} AffiliateLearn Pro. All rights reserved.
              </p>
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-foreground transition-colors">Support</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default UserLogin;