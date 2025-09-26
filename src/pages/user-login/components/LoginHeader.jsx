import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const LoginHeader = () => {
  return (
    <div className="text-center space-y-6">
      {/* Logo */}
      <Link to="/" className="inline-flex items-center space-x-3">
        <div className="flex items-center justify-center w-12 h-12 bg-primary rounded-xl">
          <Icon name="GraduationCap" size={24} color="white" />
        </div>
        <div className="flex flex-col items-start">
          <span className="text-2xl font-bold text-foreground">AffiliateLearn</span>
          <span className="text-sm text-primary font-semibold">Pro</span>
        </div>
      </Link>

      {/* Welcome Message */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Welcome Back!</h1>
        <p className="text-muted-foreground max-w-md mx-auto">
          Sign in to your account to access your courses, track commissions, and manage your affiliate network.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 max-w-sm mx-auto">
        <div className="text-center">
          <div className="text-2xl font-bold text-primary">50K+</div>
          <div className="text-xs text-muted-foreground">Active Users</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-secondary">₹2.5Cr+</div>
          <div className="text-xs text-muted-foreground">Paid Out</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-accent">15+</div>
          <div className="text-xs text-muted-foreground">Courses</div>
        </div>
      </div>
    </div>
  );
};

export default LoginHeader;