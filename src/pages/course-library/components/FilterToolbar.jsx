import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const FilterToolbar = ({ 
  searchQuery, 
  onSearchChange, 
  selectedCategory, 
  onCategoryChange,
  selectedDifficulty,
  onDifficultyChange,
  selectedDuration,
  onDurationChange,
  selectedStatus,
  onStatusChange,
  sortBy,
  onSortChange,
  onClearFilters,
  totalCourses,
  filteredCount
}) => {
  const [isFiltersExpanded, setIsFiltersExpanded] = useState(false);

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'digital-marketing', label: 'Digital Marketing' },
    { value: 'affiliate-marketing', label: 'Affiliate Marketing' },
    { value: 'social-media', label: 'Social Media Marketing' },
    { value: 'content-creation', label: 'Content Creation' },
    { value: 'email-marketing', label: 'Email Marketing' },
    { value: 'seo', label: 'SEO & Analytics' },
    { value: 'sales', label: 'Sales & Conversion' },
    { value: 'business', label: 'Business Development' }
  ];

  const difficultyOptions = [
    { value: 'all', label: 'All Levels' },
    { value: 'Beginner', label: 'Beginner' },
    { value: 'Intermediate', label: 'Intermediate' },
    { value: 'Advanced', label: 'Advanced' }
  ];

  const durationOptions = [
    { value: 'all', label: 'Any Duration' },
    { value: '0-30', label: 'Under 30 minutes' },
    { value: '30-60', label: '30-60 minutes' },
    { value: '60-120', label: '1-2 hours' },
    { value: '120+', label: 'Over 2 hours' }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Courses' },
    { value: 'enrolled', label: 'Enrolled' },
    { value: 'completed', label: 'Completed' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'not-enrolled', label: 'Not Enrolled' }
  ];

  const sortOptions = [
    { value: 'popularity', label: 'Most Popular' },
    { value: 'newest', label: 'Newest First' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'duration-asc', label: 'Shortest First' },
    { value: 'duration-desc', label: 'Longest First' },
    { value: 'title', label: 'Alphabetical' }
  ];

  const hasActiveFilters = selectedCategory !== 'all' || 
                          selectedDifficulty !== 'all' || 
                          selectedDuration !== 'all' || 
                          selectedStatus !== 'all' || 
                          searchQuery?.length > 0;

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6 shadow-elevation-1">
      {/* Top Row - Search and Quick Actions */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-4">
        {/* Search */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Icon 
              name="Search" 
              size={18} 
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
            />
            <Input
              type="search"
              placeholder="Search courses, instructors, topics..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e?.target?.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center space-x-3">
          {/* Results Count */}
          <div className="hidden sm:block text-sm text-muted-foreground">
            {filteredCount} of {totalCourses} courses
          </div>

          {/* Filter Toggle */}
          <Button
            variant="outline"
            size="sm"
            iconName="Filter"
            iconPosition="left"
            onClick={() => setIsFiltersExpanded(!isFiltersExpanded)}
            className={hasActiveFilters ? 'border-primary text-primary' : ''}
          >
            Filters
            {hasActiveFilters && (
              <span className="ml-1 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                !
              </span>
            )}
          </Button>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              iconName="X"
              iconPosition="left"
              onClick={onClearFilters}
              className="text-muted-foreground hover:text-foreground"
            >
              Clear
            </Button>
          )}
        </div>
      </div>
      {/* Expanded Filters */}
      {isFiltersExpanded && (
        <div className="border-t border-border pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {/* Category Filter */}
            <Select
              label="Category"
              options={categoryOptions}
              value={selectedCategory}
              onChange={onCategoryChange}
              className="w-full"
            />

            {/* Difficulty Filter */}
            <Select
              label="Difficulty"
              options={difficultyOptions}
              value={selectedDifficulty}
              onChange={onDifficultyChange}
              className="w-full"
            />

            {/* Duration Filter */}
            <Select
              label="Duration"
              options={durationOptions}
              value={selectedDuration}
              onChange={onDurationChange}
              className="w-full"
            />

            {/* Status Filter */}
            <Select
              label="Status"
              options={statusOptions}
              value={selectedStatus}
              onChange={onStatusChange}
              className="w-full"
            />

            {/* Sort By */}
            <Select
              label="Sort By"
              options={sortOptions}
              value={sortBy}
              onChange={onSortChange}
              className="w-full"
            />
          </div>

          {/* Mobile Results Count */}
          <div className="sm:hidden mt-4 text-sm text-muted-foreground text-center">
            Showing {filteredCount} of {totalCourses} courses
          </div>
        </div>
      )}
      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="border-t border-border pt-4 mt-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-foreground">Active filters:</span>
            
            {searchQuery && (
              <div className="flex items-center bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
                <Icon name="Search" size={14} className="mr-1" />
                "{searchQuery}"
                <Button
                  variant="ghost"
                  size="icon"
                  className="ml-1 h-4 w-4 p-0 hover:bg-primary/20"
                  onClick={() => onSearchChange('')}
                >
                  <Icon name="X" size={12} />
                </Button>
              </div>
            )}

            {selectedCategory !== 'all' && (
              <div className="flex items-center bg-secondary/10 text-secondary px-3 py-1 rounded-full text-sm">
                <Icon name="Tag" size={14} className="mr-1" />
                {categoryOptions?.find(opt => opt?.value === selectedCategory)?.label}
                <Button
                  variant="ghost"
                  size="icon"
                  className="ml-1 h-4 w-4 p-0 hover:bg-secondary/20"
                  onClick={() => onCategoryChange('all')}
                >
                  <Icon name="X" size={12} />
                </Button>
              </div>
            )}

            {selectedDifficulty !== 'all' && (
              <div className="flex items-center bg-accent/10 text-accent px-3 py-1 rounded-full text-sm">
                <Icon name="TrendingUp" size={14} className="mr-1" />
                {selectedDifficulty}
                <Button
                  variant="ghost"
                  size="icon"
                  className="ml-1 h-4 w-4 p-0 hover:bg-accent/20"
                  onClick={() => onDifficultyChange('all')}
                >
                  <Icon name="X" size={12} />
                </Button>
              </div>
            )}

            {selectedStatus !== 'all' && (
              <div className="flex items-center bg-success/10 text-success px-3 py-1 rounded-full text-sm">
                <Icon name="CheckCircle" size={14} className="mr-1" />
                {statusOptions?.find(opt => opt?.value === selectedStatus)?.label}
                <Button
                  variant="ghost"
                  size="icon"
                  className="ml-1 h-4 w-4 p-0 hover:bg-success/20"
                  onClick={() => onStatusChange('all')}
                >
                  <Icon name="X" size={12} />
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterToolbar;