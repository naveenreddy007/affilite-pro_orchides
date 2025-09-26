import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const TransactionTable = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const transactions = [
    {
      id: 'TXN001',
      date: '08 Sep 2024',
      time: '14:30',
      referralName: 'Priya Sharma',
      referralId: 'REF-2024-001',
      packageType: 'Gold',
      packageAmount: 5310,
      commissionTier: 'Direct',
      commissionRate: 15,
      commissionAmount: 796.50,
      status: 'Completed',
      gstAmount: 143.37
    },
    {
      id: 'TXN002',
      date: '07 Sep 2024',
      time: '11:45',
      referralName: 'Rajesh Kumar',
      referralId: 'REF-2024-002',
      packageType: 'Platinum',
      packageAmount: 8850,
      commissionTier: 'Indirect',
      commissionRate: 5,
      commissionAmount: 442.50,
      status: 'Completed',
      gstAmount: 79.65
    },
    {
      id: 'TXN003',
      date: '06 Sep 2024',
      time: '16:20',
      referralName: 'Anita Patel',
      referralId: 'REF-2024-003',
      packageType: 'Silver',
      packageAmount: 2950,
      commissionTier: 'Direct',
      commissionRate: 15,
      commissionAmount: 442.50,
      status: 'Completed',
      gstAmount: 79.65
    },
    {
      id: 'TXN004',
      date: '05 Sep 2024',
      time: '09:15',
      referralName: 'Vikram Singh',
      referralId: 'REF-2024-004',
      packageType: 'Gold',
      packageAmount: 5310,
      commissionTier: 'Direct',
      commissionRate: 15,
      commissionAmount: 796.50,
      status: 'Processing',
      gstAmount: 143.37
    },
    {
      id: 'TXN005',
      date: '04 Sep 2024',
      time: '13:30',
      referralName: 'Meera Joshi',
      referralId: 'REF-2024-005',
      packageType: 'Platinum',
      packageAmount: 8850,
      commissionTier: 'Indirect',
      commissionRate: 5,
      commissionAmount: 442.50,
      status: 'Completed',
      gstAmount: 79.65
    },
    {
      id: 'TXN006',
      date: '03 Sep 2024',
      time: '10:45',
      referralName: 'Suresh Gupta',
      referralId: 'REF-2024-006',
      packageType: 'Silver',
      packageAmount: 2950,
      commissionTier: 'Direct',
      commissionRate: 15,
      commissionAmount: 442.50,
      status: 'Completed',
      gstAmount: 79.65
    }
  ];

  const filteredTransactions = transactions?.filter(transaction => {
    const matchesSearch = transaction?.referralName?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                         transaction?.referralId?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                         transaction?.id?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    
    const matchesFilter = filterType === 'all' || 
                         (filterType === 'direct' && transaction?.commissionTier === 'Direct') ||
                         (filterType === 'indirect' && transaction?.commissionTier === 'Indirect') ||
                         (filterType === 'completed' && transaction?.status === 'Completed') ||
                         (filterType === 'processing' && transaction?.status === 'Processing');
    
    return matchesSearch && matchesFilter;
  });

  const sortedTransactions = [...filteredTransactions]?.sort((a, b) => {
    let aValue, bValue;
    
    switch (sortBy) {
      case 'date':
        aValue = new Date(a.date);
        bValue = new Date(b.date);
        break;
      case 'amount':
        aValue = a?.commissionAmount;
        bValue = b?.commissionAmount;
        break;
      case 'name':
        aValue = a?.referralName?.toLowerCase();
        bValue = b?.referralName?.toLowerCase();
        break;
      default:
        aValue = a?.date;
        bValue = b?.date;
    }
    
    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  const totalPages = Math.ceil(sortedTransactions?.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTransactions = sortedTransactions?.slice(startIndex, startIndex + itemsPerPage);

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const exportTransactions = () => {
    const csvContent = [
      ['Transaction ID', 'Date', 'Referral Name', 'Package', 'Commission Tier', 'Amount', 'Status']?.join(','),
      ...sortedTransactions?.map(t => [
        t?.id,
        t?.date,
        t?.referralName,
        t?.packageType,
        t?.commissionTier,
        t?.commissionAmount,
        t?.status
      ]?.join(','))
    ]?.join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL?.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `commission-transactions-${new Date()?.toISOString()?.split('T')?.[0]}.csv`;
    a?.click();
    window.URL?.revokeObjectURL(url);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'text-success bg-success/10 border-success/20';
      case 'Processing':
        return 'text-warning bg-warning/10 border-warning/20';
      default:
        return 'text-muted-foreground bg-muted border-border';
    }
  };

  const getTierColor = (tier) => {
    return tier === 'Direct' ?'text-primary bg-primary/10 border-primary/20' :'text-secondary bg-secondary/10 border-secondary/20';
  };

  return (
    <div className="bg-card rounded-lg border border-border">
      <div className="p-6 border-b border-border">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Transaction History</h3>
            <p className="text-sm text-muted-foreground">
              Detailed commission transactions and earnings breakdown
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-3">
            <div className="relative">
              <Icon 
                name="Search" 
                size={16} 
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
              />
              <Input
                type="text"
                placeholder="Search transactions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e?.target?.value)}
                className="pl-10 w-full sm:w-64"
              />
            </div>
            
            <select
              value={filterType}
              onChange={(e) => setFilterType(e?.target?.value)}
              className="px-3 py-2 bg-background border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="all">All Transactions</option>
              <option value="direct">Direct Commission</option>
              <option value="indirect">Indirect Commission</option>
              <option value="completed">Completed</option>
              <option value="processing">Processing</option>
            </select>
            
            <Button
              variant="outline"
              iconName="Download"
              iconPosition="left"
              onClick={exportTransactions}
            >
              Export
            </Button>
          </div>
        </div>
      </div>
      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSort('date')}
                  className="font-medium"
                  iconName={sortBy === 'date' ? (sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown') : 'ChevronsUpDown'}
                  iconPosition="right"
                >
                  Date & Time
                </Button>
              </th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSort('name')}
                  className="font-medium"
                  iconName={sortBy === 'name' ? (sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown') : 'ChevronsUpDown'}
                  iconPosition="right"
                >
                  Referral Details
                </Button>
              </th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Package</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Commission</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSort('amount')}
                  className="font-medium"
                  iconName={sortBy === 'amount' ? (sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown') : 'ChevronsUpDown'}
                  iconPosition="right"
                >
                  Amount
                </Button>
              </th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
            </tr>
          </thead>
          <tbody>
            {paginatedTransactions?.map((transaction) => (
              <tr key={transaction?.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                <td className="p-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-foreground">{transaction?.date}</span>
                    <span className="text-xs text-muted-foreground">{transaction?.time}</span>
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-foreground">{transaction?.referralName}</span>
                    <span className="text-xs text-muted-foreground">{transaction?.referralId}</span>
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-foreground">{transaction?.packageType}</span>
                    <span className="text-xs text-muted-foreground">
                      ₹{transaction?.packageAmount?.toLocaleString('en-IN')}
                    </span>
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex flex-col space-y-1">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getTierColor(transaction?.commissionTier)}`}>
                      {transaction?.commissionTier}
                    </span>
                    <span className="text-xs text-muted-foreground">{transaction?.commissionRate}% rate</span>
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-foreground">
                      ₹{transaction?.commissionAmount?.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      +₹{transaction?.gstAmount?.toLocaleString('en-IN')} GST
                    </span>
                  </div>
                </td>
                <td className="p-4">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(transaction?.status)}`}>
                    {transaction?.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile Cards */}
      <div className="lg:hidden space-y-4 p-4">
        {paginatedTransactions?.map((transaction) => (
          <div key={transaction?.id} className="bg-background rounded-lg border border-border p-4">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="font-medium text-foreground">{transaction?.referralName}</h4>
                <p className="text-sm text-muted-foreground">{transaction?.referralId}</p>
              </div>
              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(transaction?.status)}`}>
                {transaction?.status}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-3">
              <div>
                <p className="text-xs text-muted-foreground">Package</p>
                <p className="text-sm font-medium text-foreground">{transaction?.packageType}</p>
                <p className="text-xs text-muted-foreground">₹{transaction?.packageAmount?.toLocaleString('en-IN')}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Commission</p>
                <p className="text-sm font-semibold text-foreground">₹{transaction?.commissionAmount?.toLocaleString('en-IN')}</p>
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getTierColor(transaction?.commissionTier)}`}>
                  {transaction?.commissionTier}
                </span>
              </div>
            </div>
            
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{transaction?.date} at {transaction?.time}</span>
              <span>ID: {transaction?.id}</span>
            </div>
          </div>
        ))}
      </div>
      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between p-4 border-t border-border">
          <div className="text-sm text-muted-foreground">
            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, sortedTransactions?.length)} of {sortedTransactions?.length} transactions
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              iconName="ChevronLeft"
              iconPosition="left"
            >
              Previous
            </Button>
            
            <div className="flex items-center space-x-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const page = i + 1;
                return (
                  <Button
                    key={page}
                    variant={currentPage === page ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setCurrentPage(page)}
                    className="w-8 h-8"
                  >
                    {page}
                  </Button>
                );
              })}
            </div>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              iconName="ChevronRight"
              iconPosition="right"
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TransactionTable;