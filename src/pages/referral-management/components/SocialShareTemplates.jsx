import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SocialShareTemplates = ({ referralCode }) => {
  const [selectedTemplate, setSelectedTemplate] = useState(0);
  const [customMessage, setCustomMessage] = useState('');

  const shareTemplates = [
    {
      id: 1,
      platform: 'WhatsApp',
      icon: 'MessageCircle',
      color: 'bg-green-50 border-green-200 text-green-700',
      message: `🚀 Exciting opportunity to earn while learning!\n\nJoin AffiliateLearn Pro and start your journey to financial freedom. Get access to premium courses and earn commissions through referrals.\n\n💰 Earn up to ₹2,000+ per referral\n📚 15+ Professional courses included\n🎯 Two-tier commission system\n\nUse my referral code: ${referralCode}\n\n👆 Click the link to get started today!`,
      cta: 'Share on WhatsApp'
    },
    {
      id: 2,
      platform: 'Email',
      icon: 'Mail',
      color: 'bg-blue-50 border-blue-200 text-blue-700',
      message: `Subject: Transform Your Career with AffiliateLearn Pro\n\nHi there!\n\nI wanted to share an amazing opportunity that has been transforming my income and skills.\n\nAffiliateLearn Pro offers:\n✅ Premium educational courses\n✅ Proven affiliate marketing strategies\n✅ Two-tier commission system\n✅ Comprehensive support and training\n\nI've personally benefited from their program and believe you would too.\n\nUse my referral code: ${referralCode}\n\nBest regards,\n[Your Name]`,
      cta: 'Send Email'
    },
    {
      id: 3,
      platform: 'Social Media',icon: 'Share2',color: 'bg-purple-50 border-purple-200 text-purple-700',message: `🎯 Ready to level up your income? \n\nI've been using AffiliateLearn Pro and the results speak for themselves! \n\n💡 What you get:\n• Premium course library\n• Proven earning strategies\n• Community support\n• Real commission payouts\n\n🔥 Use code: ${referralCode}\n\n#AffiliateMarketing #OnlineEarning #SkillDevelopment #PassiveIncome`,
      cta: 'Share on Social'
    },
    {
      id: 4,
      platform: 'Professional',
      icon: 'Briefcase',
      color: 'bg-gray-50 border-gray-200 text-gray-700',
      message: `Professional Development Opportunity\n\nI'm sharing a valuable resource that has enhanced my professional skills and created an additional income stream.\n\nAffiliateLearn Pro provides:\n• Industry-relevant course content\n• Practical marketing strategies\n• Performance-based earning opportunities\n• Professional certification programs\n\nReferral Code: ${referralCode}\n\nFeel free to reach out if you have any questions about the program.`,
      cta: 'Share Professionally'
    }
  ];

  const handleShare = (template) => {
    const shareUrl = `https://affiliatelearn.pro/register?ref=${referralCode}`;
    const fullMessage = `${template?.message}\n\n${shareUrl}`;

    switch (template?.platform) {
      case 'WhatsApp':
        window.open(`https://wa.me/?text=${encodeURIComponent(fullMessage)}`, '_blank');
        break;
      case 'Email':
        const subject = 'Transform Your Career with AffiliateLearn Pro';
        window.open(`mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullMessage)}`, '_blank');
        break;
      case 'Social Media':
        // Copy to clipboard for social media
        navigator.clipboard?.writeText(fullMessage);
        break;
      case 'Professional':
        navigator.clipboard?.writeText(fullMessage);
        break;
      default:
        break;
    }
  };

  const handleCustomShare = () => {
    if (customMessage?.trim()) {
      const shareUrl = `https://affiliatelearn.pro/register?ref=${referralCode}`;
      const fullMessage = `${customMessage}\n\nReferral Code: ${referralCode}\n${shareUrl}`;
      navigator.clipboard?.writeText(fullMessage);
    }
  };

  const copyTemplate = (template) => {
    navigator.clipboard?.writeText(template?.message);
  };

  return (
    <div className="bg-card rounded-xl border border-border shadow-elevation-2 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-2">Share Templates</h2>
          <p className="text-sm text-muted-foreground">Pre-designed messages for different platforms</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Download"
            iconPosition="left"
          >
            Export All
          </Button>
        </div>
      </div>
      {/* Template Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {shareTemplates?.map((template, index) => (
          <button
            key={template?.id}
            onClick={() => setSelectedTemplate(index)}
            className={`p-4 rounded-lg border-2 transition-all text-left ${
              selectedTemplate === index 
                ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50 bg-card'
            }`}
          >
            <div className="flex items-center space-x-3 mb-2">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${template?.color}`}>
                <Icon name={template?.icon} size={20} />
              </div>
              <div>
                <h3 className="font-medium text-foreground">{template?.platform}</h3>
                <p className="text-xs text-muted-foreground">Optimized format</p>
              </div>
            </div>
          </button>
        ))}
      </div>
      {/* Selected Template Preview */}
      <div className="space-y-6">
        <div className="bg-muted/30 rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-foreground">
              {shareTemplates?.[selectedTemplate]?.platform} Template
            </h3>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                iconName="Copy"
                iconPosition="left"
                onClick={() => copyTemplate(shareTemplates?.[selectedTemplate])}
              >
                Copy
              </Button>
              <Button
                variant="default"
                size="sm"
                iconName={shareTemplates?.[selectedTemplate]?.icon}
                iconPosition="left"
                onClick={() => handleShare(shareTemplates?.[selectedTemplate])}
              >
                {shareTemplates?.[selectedTemplate]?.cta}
              </Button>
            </div>
          </div>
          <div className="bg-card rounded-lg p-4 border border-border">
            <pre className="whitespace-pre-wrap text-sm text-foreground font-normal leading-relaxed">
              {shareTemplates?.[selectedTemplate]?.message}
            </pre>
          </div>
        </div>

        {/* Custom Message */}
        <div className="bg-muted/30 rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-foreground">Custom Message</h3>
            <Button
              variant="outline"
              size="sm"
              iconName="Send"
              iconPosition="left"
              onClick={handleCustomShare}
              disabled={!customMessage?.trim()}
            >
              Copy Custom
            </Button>
          </div>
          <textarea
            value={customMessage}
            onChange={(e) => setCustomMessage(e?.target?.value)}
            placeholder="Write your custom referral message here..."
            className="w-full h-32 p-3 border border-border rounded-lg bg-card text-foreground placeholder-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
          <div className="flex items-center justify-between mt-2">
            <p className="text-xs text-muted-foreground">
              Your referral code and link will be automatically added
            </p>
            <p className="text-xs text-muted-foreground">
              {customMessage?.length}/500 characters
            </p>
          </div>
        </div>

        {/* Sharing Tips */}
        <div className="bg-accent/5 rounded-lg p-4 border border-accent/20">
          <div className="flex items-center space-x-3 mb-3">
            <Icon name="Lightbulb" size={20} color="var(--color-accent)" />
            <h4 className="font-medium text-accent">Sharing Tips</h4>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <h5 className="font-medium text-foreground mb-2">Best Practices</h5>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Share your personal success story</li>
                <li>• Be authentic and genuine</li>
                <li>• Focus on value, not just earning</li>
                <li>• Use appropriate platform language</li>
              </ul>
            </div>
            <div>
              <h5 className="font-medium text-foreground mb-2">Compliance Notes</h5>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Always disclose referral relationship</li>
                <li>• Avoid exaggerated income claims</li>
                <li>• Respect platform sharing policies</li>
                <li>• Include terms and conditions link</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialShareTemplates;