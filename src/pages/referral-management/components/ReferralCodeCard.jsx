import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ReferralCodeCard = ({ referralCode, totalReferrals, activeReferrals }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard?.writeText(referralCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleShare = (platform) => {
    const shareText = `Join AffiliateLearn Pro and start earning! Use my referral code: ${referralCode}`;
    const shareUrl = `https://affiliatelearn.pro/register?ref=${referralCode}`;
    
    switch (platform) {
      case 'whatsapp':
        window.open(`https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`, '_blank');
        break;
      case 'telegram':
        window.open(`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`, '_blank');
        break;
      case 'email':
        window.open(`mailto:?subject=Join AffiliateLearn Pro&body=${encodeURIComponent(shareText + '\n\n' + shareUrl)}`, '_blank');
        break;
      case 'copy':
        handleCopyCode();
        break;
      default:
        break;
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border shadow-elevation-2 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-2">Your Referral Code</h2>
          <p className="text-sm text-muted-foreground">Share this code to earn commissions</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{totalReferrals}</div>
            <div className="text-xs text-muted-foreground">Total</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-success">{activeReferrals}</div>
            <div className="text-xs text-muted-foreground">Active</div>
          </div>
        </div>
      </div>

      <div className="bg-primary/5 rounded-lg p-4 mb-6 border border-primary/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="Gift" size={20} color="white" />
            </div>
            <div>
              <div className="text-2xl font-mono font-bold text-primary">{referralCode}</div>
              <div className="text-sm text-muted-foreground">Click to copy</div>
            </div>
          </div>
          <Button
            variant={copied ? "success" : "outline"}
            size="sm"
            iconName={copied ? "Check" : "Copy"}
            iconPosition="left"
            onClick={handleCopyCode}
          >
            {copied ? "Copied!" : "Copy"}
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-medium text-foreground">Share via</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Button
            variant="outline"
            size="sm"
            iconName="MessageCircle"
            iconPosition="left"
            onClick={() => handleShare('whatsapp')}
            className="bg-green-50 hover:bg-green-100 border-green-200 text-green-700"
          >
            WhatsApp
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Send"
            iconPosition="left"
            onClick={() => handleShare('telegram')}
            className="bg-blue-50 hover:bg-blue-100 border-blue-200 text-blue-700"
          >
            Telegram
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Mail"
            iconPosition="left"
            onClick={() => handleShare('email')}
            className="bg-purple-50 hover:bg-purple-100 border-purple-200 text-purple-700"
          >
            Email
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Link"
            iconPosition="left"
            onClick={() => handleShare('copy')}
          >
            Copy Link
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ReferralCodeCard;