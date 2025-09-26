import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ReferralCard = ({ referralData, onCopyCode, onShareLink }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = async () => {
    await onCopyCode(referralData?.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-card rounded-lg p-6 border border-border shadow-elevation-1">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Referral Management</h3>
        <div className="flex items-center space-x-2">
          <Icon name="Users" size={20} color="var(--color-primary)" />
          <span className="text-sm font-medium text-primary">{referralData?.totalReferrals} Referrals</span>
        </div>
      </div>
      <div className="bg-muted rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Your Referral Code</p>
            <p className="text-lg font-mono font-bold text-foreground">{referralData?.code}</p>
          </div>
          <Button
            variant={copied ? "success" : "outline"}
            size="sm"
            iconName={copied ? "Check" : "Copy"}
            iconPosition="left"
            onClick={handleCopyCode}
          >
            {copied ? 'Copied!' : 'Copy'}
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="text-center p-4 bg-success/10 rounded-lg border border-success/20">
          <Icon name="UserPlus" size={24} color="var(--color-success)" className="mx-auto mb-2" />
          <p className="text-2xl font-bold text-success">{referralData?.thisMonth}</p>
          <p className="text-xs text-muted-foreground">This Month</p>
        </div>
        <div className="text-center p-4 bg-accent/10 rounded-lg border border-accent/20">
          <Icon name="TrendingUp" size={24} color="var(--color-accent)" className="mx-auto mb-2" />
          <p className="text-2xl font-bold text-accent">₹{referralData?.monthlyEarnings?.toLocaleString('en-IN')}</p>
          <p className="text-xs text-muted-foreground">Monthly Earnings</p>
        </div>
      </div>
      <div className="space-y-3 mb-6">
        <h4 className="text-sm font-medium text-foreground">Recent Referrals</h4>
        {referralData?.recentReferrals?.map((referral) => (
          <div key={referral?.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <Icon name="User" size={16} color="white" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{referral?.name}</p>
                <p className="text-xs text-muted-foreground">{referral?.joinDate}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-success">+₹{referral?.commission}</p>
              <p className="text-xs text-muted-foreground">{referral?.package}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex space-x-3">
        <Button 
          variant="outline" 
          className="flex-1" 
          iconName="Share2" 
          iconPosition="left"
          onClick={onShareLink}
        >
          Share Link
        </Button>
        <Button 
          variant="default" 
          className="flex-1" 
          iconName="Users" 
          iconPosition="left"
        >
          View All Referrals
        </Button>
      </div>
    </div>
  );
};

export default ReferralCard;