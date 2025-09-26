import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustSignals = () => {
  const trustBadges = [
    {
      icon: 'Shield',
      title: 'SSL Secured',
      description: '256-bit encryption',
      color: 'text-success'
    },
    {
      icon: 'Award',
      title: 'RBI Approved',
      description: 'Payment gateway',
      color: 'text-primary'
    },
    {
      icon: 'Lock',
      title: 'Data Protected',
      description: 'GDPR compliant',
      color: 'text-secondary'
    },
    {
      icon: 'CheckCircle',
      title: 'Verified Platform',
      description: 'Government registered',
      color: 'text-accent'
    }
  ];

  const statistics = [
    { number: '10,000+', label: 'Active Users', icon: 'Users' },
    { number: '₹50L+', label: 'Commissions Paid', icon: 'TrendingUp' },
    { number: '15+', label: 'Premium Courses', icon: 'BookOpen' },
    { number: '4.8/5', label: 'User Rating', icon: 'Star' }
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      location: 'Mumbai, Maharashtra',
      text: 'Earned ₹25,000 in my first month! The courses are excellent and the commission system is transparent.',
      rating: 5,
      package: 'Gold Member'
    },
    {
      name: 'Rajesh Kumar',
      location: 'Delhi, NCR',
      text: 'Great platform for learning and earning. The KYC process was smooth and payouts are always on time.',
      rating: 5,
      package: 'Platinum Member'
    },
    {
      name: 'Anita Patel',
      location: 'Ahmedabad, Gujarat',
      text: 'Started as a side income, now it\'s my primary source. Highly recommend the Platinum package!',
      rating: 5,
      package: 'Platinum Member'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Trust Badges */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 text-center">
          Trusted & Secure Platform
        </h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {trustBadges?.map((badge, index) => (
            <div key={index} className="text-center">
              <div className="flex justify-center mb-2">
                <Icon name={badge?.icon} size={24} color={`var(--color-${badge?.color?.replace('text-', '')})`} />
              </div>
              <div className="text-sm font-medium text-foreground">{badge?.title}</div>
              <div className="text-xs text-muted-foreground">{badge?.description}</div>
            </div>
          ))}
        </div>
      </div>
      {/* Statistics */}
      <div className="bg-primary/5 rounded-lg border border-primary/20 p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 text-center">
          Platform Statistics
        </h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {statistics?.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="flex justify-center mb-2">
                <Icon name={stat?.icon} size={20} color="var(--color-primary)" />
              </div>
              <div className="text-xl font-bold text-primary">{stat?.number}</div>
              <div className="text-sm text-muted-foreground">{stat?.label}</div>
            </div>
          ))}
        </div>
      </div>
      {/* Testimonials */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 text-center">
          What Our Members Say
        </h3>
        <div className="space-y-4">
          {testimonials?.map((testimonial, index) => (
            <div key={index} className="bg-muted/50 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon name="User" size={16} color="white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-foreground">{testimonial?.name}</span>
                    <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                      {testimonial?.package}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground mb-2">{testimonial?.location}</div>
                  <p className="text-sm text-muted-foreground mb-2">"{testimonial?.text}"</p>
                  <div className="flex items-center space-x-1">
                    {[...Array(testimonial?.rating)]?.map((_, i) => (
                      <Icon key={i} name="Star" size={12} color="var(--color-accent)" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Compliance Information */}
      <div className="bg-success/5 rounded-lg border border-success/20 p-6">
        <div className="flex items-start space-x-3">
          <Icon name="Shield" size={24} color="var(--color-success)" className="flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-semibold text-success mb-2">Legal Compliance</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Registered under Indian Company Act</li>
              <li>• GST Registration: 07AABCU9603R1ZM</li>
              <li>• PAN-based KYC as per RBI guidelines</li>
              <li>• All commissions subject to applicable taxes</li>
              <li>• Member of Direct Selling Association of India</li>
            </ul>
          </div>
        </div>
      </div>
      {/* Contact Support */}
      <div className="bg-card rounded-lg border border-border p-6 text-center">
        <Icon name="Headphones" size={32} color="var(--color-primary)" className="mx-auto mb-3" />
        <h4 className="font-semibold text-foreground mb-2">Need Help?</h4>
        <p className="text-sm text-muted-foreground mb-4">
          Our support team is available 24/7 to assist you with registration
        </p>
        <div className="flex flex-col sm:flex-row gap-2 justify-center">
          <div className="flex items-center justify-center space-x-2 text-sm">
            <Icon name="Phone" size={16} color="var(--color-success)" />
            <span className="text-muted-foreground">+91 98765 43210</span>
          </div>
          <div className="flex items-center justify-center space-x-2 text-sm">
            <Icon name="Mail" size={16} color="var(--color-primary)" />
            <span className="text-muted-foreground">support@affiliatelearn.com</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustSignals;