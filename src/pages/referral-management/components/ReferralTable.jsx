import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ReferralTable = ({ referralData }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState('registrationDate');
  const [sortDirection, setSortDirection] = useState('desc');
  const [filterPackage, setFilterPackage] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const filteredData = referralData?.filter(user => {
      const matchesSearch = user?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                           user?.email?.toLowerCase()?.includes(searchTerm?.toLowerCase());
      const matchesPackage = filterPackage === 'all' || user?.packageType === filterPackage;
      return matchesSearch && matchesPackage;
    })?.sort((a, b) => {
      let aValue = a?.[sortField];
      let bValue = b?.[sortField];
      
      if (sortField === 'registrationDate') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      }
      
      if (sortDirection === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

  const totalPages = Math.ceil(filteredData?.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData?.slice(startIndex, startIndex + itemsPerPage);

  const getPackageColor = (packageType) => {
    switch (packageType) {
      case 'Silver': return 'bg-gray-100 text-gray-700 border-gray-300';
      case 'Gold': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'Platinum': return 'bg-purple-100 text-purple-700 border-purple-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getStatusColor = (isActive) => {
    return isActive 
      ? 'bg-success/10 text-success border-success/20' :'bg-gray-100 text-gray-600 border-gray-300';
  };

  const SortIcon = ({ field }) => {
    if (sortField !== field) return <Icon name="ArrowUpDown" size={14} className="opacity-50" />;
    return sortDirection === 'asc' 
      ? <Icon name="ArrowUp" size={14} className="text-primary" />
      : <Icon name="ArrowDown" size={14} className="text-primary" />;
  };

  return (
    <div className="bg-card rounded-xl border border-border shadow-elevation-2 p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-2">Referral Details</h2>
          <p className="text-sm text-muted-foreground">Detailed information about your referrals</p>
        </div>
        <div className="flex items-center space-x-3 mt-4 md:mt-0">
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">Filter:</span>
            <select
              value={filterPackage}
              onChange={(e) => setFilterPackage(e?.target?.value)}
              className="px-3 py-1 border border-border rounded-md text-sm bg-card text-foreground"
            >
              <option value="all">All Packages</option>
              <option value="Silver">Silver</option>
              <option value="Gold">Gold</option>
              <option value="Platinum">Platinum</option>
            </select>
          </div>
        </div>
      </div>
      {/* Search */}
      <div className="mb-6">
        <Input
          type="search"
          placeholder="Search by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e?.target?.value)}
          className="max-w-md"
        />
      </div>
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center space-x-2 font-medium text-foreground hover:text-primary"
                >
                  <span>User</span>
                  <SortIcon field="name" />
                </button>
              </th>
              <th className="text-left py-3 px-4">
                <button
                  onClick={() => handleSort('packageType')}
                  className="flex items-center space-x-2 font-medium text-foreground hover:text-primary"
                >
                  <span>Package</span>
                  <SortIcon field="packageType" />
                </button>
              </th>
              <th className="text-left py-3 px-4">
                <button
                  onClick={() => handleSort('registrationDate')}
                  className="flex items-center space-x-2 font-medium text-foreground hover:text-primary"
                >
                  <span>Join Date</span>
                  <SortIcon field="registrationDate" />
                </button>
              </th>
              <th className="text-left py-3 px-4">
                <button
                  onClick={() => handleSort('commissionEarned')}
                  className="flex items-center space-x-2 font-medium text-foreground hover:text-primary"
                >
                  <span>Commission</span>
                  <SortIcon field="commissionEarned" />
                </button>
              </th>
              <th className="text-left py-3 px-4">Status</th>
              <th className="text-left py-3 px-4">Level</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData?.map((user) => (
              <tr key={user?.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                <td className="py-4 px-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <Icon name="User" size={16} color="var(--color-primary)" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{user?.name}</div>
                      <div className="text-sm text-muted-foreground">{user?.email}</div>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getPackageColor(user?.packageType)}`}>
                    {user?.packageType}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <div className="text-sm text-foreground">{user?.registrationDate}</div>
                  <div className="text-xs text-muted-foreground">
                    {Math.floor((new Date() - new Date(user.registrationDate)) / (1000 * 60 * 60 * 24))} days ago
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="font-medium text-success">₹{user?.commissionEarned?.toLocaleString('en-IN')}</div>
                  <div className="text-xs text-muted-foreground">
                    {user?.level === 1 ? 'Direct' : 'Indirect'}
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(user?.isActive)}`}>
                    {user?.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    user?.level === 1 ? 'bg-primary text-white' : 'bg-secondary text-white'
                  }`}>
                    L{user?.level}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6">
          <div className="text-sm text-muted-foreground">
            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredData?.length)} of {filteredData?.length} results
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName="ChevronLeft"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              Previous
            </Button>
            <div className="flex items-center space-x-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const page = i + 1;
                return (
                  <Button
                    key={page}
                    variant={currentPage === page ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </Button>
                );
              })}
            </div>
            <Button
              variant="outline"
              size="sm"
              iconName="ChevronRight"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      )}
      {/* Empty State */}
      {filteredData?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Users" size={48} className="mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No referrals found</h3>
          <p className="text-muted-foreground">
            {searchTerm || filterPackage !== 'all' ?'Try adjusting your search or filter criteria' :'Start sharing your referral code to see your network grow'
            }
          </p>
        </div>
      )}
    </div>
  );
};

export default ReferralTable;