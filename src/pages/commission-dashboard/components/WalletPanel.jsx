import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const WalletPanel = () => {
  const [withdrawalAmount, setWithdrawalAmount] = useState('');
  const [showWithdrawalForm, setShowWithdrawalForm] = useState(false);
  const [selectedBank, setSelectedBank] = useState('');

  const walletData = {
    totalBalance: 45750.25,
    availableBalance: 42300.75,
    pendingWithdrawals: 3449.50,
    lastWithdrawal: {
      amount: 5000,
      date: '28 Aug 2024',
      status: 'Completed'
    },
    minimumWithdrawal: 500,
    withdrawalFee: 25
  };

  const bankAccounts = [
    {
      id: 'bank1',
      name: 'HDFC Bank',
      accountNumber: '****1234',
      ifsc: 'HDFC0001234',
      isDefault: true
    },
    {
      id: 'bank2',
      name: 'State Bank of India',
      accountNumber: '****5678',
      ifsc: 'SBIN0001234',
      isDefault: false
    }
  ];

  const recentWithdrawals = [
    {
      id: 'WD001',
      amount: 5000,
      date: '28 Aug 2024',
      status: 'Completed',
      bank: 'HDFC Bank',
      transactionId: 'TXN789456123'
    },
    {
      id: 'WD002',
      amount: 3000,
      date: '15 Aug 2024',
      status: 'Completed',
      bank: 'HDFC Bank',
      transactionId: 'TXN789456124'
    },
    {
      id: 'WD003',
      amount: 2500,
      date: '01 Aug 2024',
      status: 'Completed',
      bank: 'SBI',
      transactionId: 'TXN789456125'
    }
  ];

  const handleWithdrawalSubmit = (e) => {
    e?.preventDefault();
    if (!withdrawalAmount || !selectedBank) return;
    
    const amount = parseFloat(withdrawalAmount);
    if (amount < walletData?.minimumWithdrawal) {
      alert(`Minimum withdrawal amount is ₹${walletData?.minimumWithdrawal}`);
      return;
    }
    
    if (amount > walletData?.availableBalance) {
      alert('Insufficient balance');
      return;
    }
    
    // Process withdrawal request
    console.log('Processing withdrawal:', { amount, bank: selectedBank });
    setShowWithdrawalForm(false);
    setWithdrawalAmount('');
    setSelectedBank('');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'text-success bg-success/10 border-success/20';
      case 'Processing':
        return 'text-warning bg-warning/10 border-warning/20';
      case 'Failed':
        return 'text-error bg-error/10 border-error/20';
      default:
        return 'text-muted-foreground bg-muted border-border';
    }
  };

  return (
    <div className="space-y-6">
      {/* Wallet Balance Card */}
      <div className="bg-gradient-to-br from-primary to-primary/80 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <Icon name="Wallet" size={20} color="white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Wallet Balance</h3>
              <p className="text-white/80 text-sm">Available for withdrawal</p>
            </div>
          </div>
          <Button
            variant="secondary"
            size="sm"
            iconName="RefreshCw"
            iconPosition="left"
            className="bg-white/20 hover:bg-white/30 border-white/30"
          >
            Refresh
          </Button>
        </div>
        
        <div className="space-y-3">
          <div>
            <p className="text-white/80 text-sm">Total Balance</p>
            <p className="text-3xl font-bold">₹{walletData?.totalBalance?.toLocaleString('en-IN')}</p>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/10 rounded-lg p-3">
              <p className="text-white/80 text-xs">Available</p>
              <p className="text-lg font-semibold">₹{walletData?.availableBalance?.toLocaleString('en-IN')}</p>
            </div>
            <div className="bg-white/10 rounded-lg p-3">
              <p className="text-white/80 text-xs">Pending</p>
              <p className="text-lg font-semibold">₹{walletData?.pendingWithdrawals?.toLocaleString('en-IN')}</p>
            </div>
          </div>
        </div>
      </div>
      {/* Quick Actions */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h4 className="font-semibold text-foreground mb-4">Quick Actions</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Button
            variant="outline"
            className="justify-start h-auto p-4"
            iconName="ArrowDownToLine"
            iconPosition="left"
            onClick={() => setShowWithdrawalForm(true)}
          >
            <div className="text-left">
              <div className="font-medium">Request Withdrawal</div>
              <div className="text-xs text-muted-foreground">Min. ₹{walletData?.minimumWithdrawal}</div>
            </div>
          </Button>
          
          <Button
            variant="outline"
            className="justify-start h-auto p-4"
            iconName="History"
            iconPosition="left"
          >
            <div className="text-left">
              <div className="font-medium">Transaction History</div>
              <div className="text-xs text-muted-foreground">View all transactions</div>
            </div>
          </Button>
        </div>
      </div>
      {/* Withdrawal Form Modal */}
      {showWithdrawalForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-lg border border-border w-full max-w-md">
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-foreground">Request Withdrawal</h3>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowWithdrawalForm(false)}
                >
                  <Icon name="X" size={20} />
                </Button>
              </div>
            </div>
            
            <form onSubmit={handleWithdrawalSubmit} className="p-6 space-y-4">
              <div>
                <Input
                  label="Withdrawal Amount"
                  type="number"
                  placeholder="Enter amount"
                  value={withdrawalAmount}
                  onChange={(e) => setWithdrawalAmount(e?.target?.value)}
                  required
                  min={walletData?.minimumWithdrawal}
                  max={walletData?.availableBalance}
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Available: ₹{walletData?.availableBalance?.toLocaleString('en-IN')} | 
                  Fee: ₹{walletData?.withdrawalFee}
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Select Bank Account
                </label>
                <div className="space-y-2">
                  {bankAccounts?.map((bank) => (
                    <label
                      key={bank?.id}
                      className={`flex items-center p-3 border rounded-lg cursor-pointer transition-colors ${
                        selectedBank === bank?.id
                          ? 'border-primary bg-primary/5' :'border-border hover:bg-muted/50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="bank"
                        value={bank?.id}
                        checked={selectedBank === bank?.id}
                        onChange={(e) => setSelectedBank(e?.target?.value)}
                        className="sr-only"
                      />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium text-foreground">{bank?.name}</span>
                          {bank?.isDefault && (
                            <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded">
                              Default
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {bank?.accountNumber} • {bank?.ifsc}
                        </p>
                      </div>
                      <div className={`w-4 h-4 rounded-full border-2 ${
                        selectedBank === bank?.id
                          ? 'border-primary bg-primary' :'border-border'
                      }`}>
                        {selectedBank === bank?.id && (
                          <div className="w-2 h-2 bg-white rounded-full m-0.5"></div>
                        )}
                      </div>
                    </label>
                  ))}
                </div>
              </div>
              
              <div className="flex space-x-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowWithdrawalForm(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="flex-1"
                  disabled={!withdrawalAmount || !selectedBank}
                >
                  Request Withdrawal
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Recent Withdrawals */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-foreground">Recent Withdrawals</h4>
          <Button variant="ghost" size="sm" iconName="ExternalLink" iconPosition="right">
            View All
          </Button>
        </div>
        
        <div className="space-y-3">
          {recentWithdrawals?.map((withdrawal) => (
            <div key={withdrawal?.id} className="flex items-center justify-between p-3 bg-background rounded-lg border border-border">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center">
                  <Icon name="ArrowDownToLine" size={16} color="var(--color-success)" />
                </div>
                <div>
                  <p className="font-medium text-foreground">₹{withdrawal?.amount?.toLocaleString('en-IN')}</p>
                  <p className="text-sm text-muted-foreground">{withdrawal?.bank} • {withdrawal?.date}</p>
                </div>
              </div>
              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(withdrawal?.status)}`}>
                {withdrawal?.status}
              </span>
            </div>
          ))}
        </div>
      </div>
      {/* Withdrawal Guidelines */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h4 className="font-semibold text-foreground mb-4">Withdrawal Guidelines</h4>
        <div className="space-y-3 text-sm text-muted-foreground">
          <div className="flex items-start space-x-2">
            <Icon name="Clock" size={16} className="mt-0.5 text-primary" />
            <p>Withdrawals are processed within 24-48 hours on business days</p>
          </div>
          <div className="flex items-start space-x-2">
            <Icon name="IndianRupee" size={16} className="mt-0.5 text-primary" />
            <p>Minimum withdrawal amount is ₹{walletData?.minimumWithdrawal} with ₹{walletData?.withdrawalFee} processing fee</p>
          </div>
          <div className="flex items-start space-x-2">
            <Icon name="Shield" size={16} className="mt-0.5 text-primary" />
            <p>All withdrawals require KYC verification and valid bank account details</p>
          </div>
          <div className="flex items-start space-x-2">
            <Icon name="Calendar" size={16} className="mt-0.5 text-primary" />
            <p>Weekend withdrawals will be processed on the next business day</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WalletPanel;