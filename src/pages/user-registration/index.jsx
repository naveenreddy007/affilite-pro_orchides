import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import RegistrationForm from './components/RegistrationForm';
import PackageSelection from './components/PackageSelection';
import ProgressIndicator from './components/ProgressIndicator';
import TrustSignals from './components/TrustSignals';

const UserRegistration = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [registrationData, setRegistrationData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const totalSteps = 3;

  // Auto-select Gold package as default (most popular)
  useEffect(() => {
    const defaultPackage = {
      id: 'gold',
      name: 'Gold Package',
      price: 5310,
      originalPrice: 6500,
      gst: 955,
      totalPrice: 6265,
      popular: true,
      courses: 10,
      commissionRate: '15%'
    };
    setSelectedPackage(defaultPackage);
  }, []);

  const handleStepChange = (step) => {
    setCurrentStep(step);
  };

  const handlePackageSelect = (packageData) => {
    setSelectedPackage(packageData);
  };

  const handleFormSubmit = async (formData) => {
    setIsLoading(true);
    setRegistrationData(formData);

    // Simulate API call for registration
    setTimeout(() => {
      console.log('Registration completed:', {
        ...formData,
        selectedPackage,
        timestamp: new Date()?.toISOString()
      });
      
      // Redirect to payment or dashboard
      navigate('/user-dashboard', { 
        state: { 
          registrationSuccess: true,
          userData: formData,
          selectedPackage 
        }
      });
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-elevation-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
                <Icon name="GraduationCap" size={20} color="white" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-semibold text-foreground">AffiliateLearn</span>
                <span className="text-xs text-primary font-medium">Pro</span>
              </div>
            </Link>

            <div className="flex items-center space-x-4">
              <span className="text-sm text-muted-foreground hidden sm:block">
                Already have an account?
              </span>
              <Link to="/user-login">
                <Button variant="outline" size="sm">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Registration Form */}
          <div className="lg:col-span-2">
            <div className="bg-card rounded-xl border border-border shadow-elevation-1 p-6 lg:p-8">
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  Join AffiliateLearn Pro
                </h1>
                <p className="text-muted-foreground">
                  Start your journey to financial freedom through education and affiliate marketing
                </p>
              </div>

              <ProgressIndicator 
                currentStep={currentStep} 
                totalSteps={totalSteps} 
              />

              <RegistrationForm
                currentStep={currentStep}
                onStepChange={handleStepChange}
                onFormSubmit={handleFormSubmit}
                selectedPackage={selectedPackage}
              />
            </div>
          </div>

          {/* Right Column - Package Selection & Trust Signals */}
          <div className="space-y-6">
            {/* Package Selection */}
            <div className="bg-card rounded-xl border border-border shadow-elevation-1 p-6">
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-foreground mb-2">
                  Selected Package
                </h2>
                <p className="text-sm text-muted-foreground">
                  Choose your learning package to get started
                </p>
              </div>

              {selectedPackage ? (
                <div className="space-y-4">
                  <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-primary">{selectedPackage?.name}</h3>
                      {selectedPackage?.popular && (
                        <span className="bg-secondary text-secondary-foreground px-2 py-1 rounded text-xs font-medium">
                          Popular
                        </span>
                      )}
                    </div>
                    <div className="text-2xl font-bold text-foreground mb-1">
                      ₹{selectedPackage?.totalPrice?.toLocaleString('en-IN')}
                    </div>
                    <div className="text-sm text-muted-foreground mb-3">
                      Includes GST • {selectedPackage?.courses} Courses • {selectedPackage?.commissionRate} Commission
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      fullWidth
                      onClick={() => {
                        // Scroll to package selection or open modal
                        const packageSection = document.getElementById('package-selection');
                        if (packageSection) {
                          packageSection?.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                    >
                      Change Package
                    </Button>
                  </div>

                  <div className="text-xs text-muted-foreground space-y-1">
                    <div className="flex justify-between">
                      <span>Base Price:</span>
                      <span>₹{selectedPackage?.price?.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>GST (18%):</span>
                      <span>₹{selectedPackage?.gst?.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="border-t border-border pt-1 flex justify-between font-medium">
                      <span>Total:</span>
                      <span>₹{selectedPackage?.totalPrice?.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <Icon name="Package" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
                  <p className="text-muted-foreground">Select a package to continue</p>
                </div>
              )}
            </div>

            {/* Trust Signals */}
            <TrustSignals />
          </div>
        </div>

        {/* Package Selection Section */}
        <div id="package-selection" className="mt-12">
          <div className="bg-card rounded-xl border border-border shadow-elevation-1 p-6 lg:p-8">
            <PackageSelection
              selectedPackage={selectedPackage}
              onPackageSelect={handlePackageSelect}
            />
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mt-12">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-2">
              Why Choose AffiliateLearn Pro?
            </h2>
            <p className="text-muted-foreground">
              Join thousands of successful learners and earners
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-card rounded-lg border border-border p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Icon name="BookOpen" size={24} color="var(--color-primary)" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Premium Courses</h3>
              <p className="text-sm text-muted-foreground">
                Access industry-leading courses designed by experts
              </p>
            </div>

            <div className="bg-card rounded-lg border border-border p-6 text-center">
              <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Icon name="TrendingUp" size={24} color="var(--color-success)" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Earn Commissions</h3>
              <p className="text-sm text-muted-foreground">
                Generate passive income through our affiliate program
              </p>
            </div>

            <div className="bg-card rounded-lg border border-border p-6 text-center">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Icon name="Users" size={24} color="var(--color-secondary)" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Community</h3>
              <p className="text-sm text-muted-foreground">
                Connect with like-minded learners and mentors
              </p>
            </div>

            <div className="bg-card rounded-lg border border-border p-6 text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Icon name="Award" size={24} color="var(--color-accent)" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Certificates</h3>
              <p className="text-sm text-muted-foreground">
                Earn recognized certificates upon course completion
              </p>
            </div>
          </div>
        </div>
      </main>
      {/* Footer */}
      <footer className="bg-card border-t border-border mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
                  <Icon name="GraduationCap" size={20} color="white" />
                </div>
                <span className="text-lg font-semibold text-foreground">AffiliateLearn Pro</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Empowering individuals through education and affiliate marketing opportunities.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/course-library" className="hover:text-primary transition-colors">Courses</Link></li>
                <li><Link to="/commission-dashboard" className="hover:text-primary transition-colors">Commissions</Link></li>
                <li><Link to="/referral-management" className="hover:text-primary transition-colors">Referrals</Link></li>
                <li><Link to="/user-dashboard" className="hover:text-primary transition-colors">Dashboard</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Terms of Service</li>
                <li>Privacy Policy</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Contact</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Icon name="Phone" size={16} />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Mail" size={16} />
                  <span>support@affiliatelearn.com</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center">
            <p className="text-sm text-muted-foreground">
              © {new Date()?.getFullYear()} AffiliateLearn Pro. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-card rounded-lg border border-border p-8 text-center">
            <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
            <h3 className="font-semibold text-foreground mb-2">Processing Registration</h3>
            <p className="text-sm text-muted-foreground">
              Please wait while we create your account...
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserRegistration;