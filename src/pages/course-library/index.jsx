import React, { useState, useEffect, useMemo } from 'react';
import Header from '../../components/ui/Header';
import FilterToolbar from './components/FilterToolbar';
import CourseGrid from './components/CourseGrid';
import CoursePreviewModal from './components/CoursePreviewModal';
import QuickStats from './components/QuickStats';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const CourseLibrary = () => {
  // State Management
  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedDuration, setSelectedDuration] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [sortBy, setSortBy] = useState('popularity');
  const [previewCourse, setPreviewCourse] = useState(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  // User data (mock)
  const userPackage = 'Gold';
  const coursesPerPage = 12;

  // Mock course data
  const mockCourses = [
    {
      id: 1,
      title: "Complete Digital Marketing Masterclass",
      instructor: "Priya Sharma",
      thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=225&fit=crop",
      previewVideo: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
      category: "digital-marketing",
      difficulty: "Beginner",
      duration: 180,
      lessons: 24,
      rating: 4.8,
      reviews: 1247,
      students: "12.5K",
      requiredPackage: "Silver",
      isEnrolled: true,
      progress: 65,
      description: `Master the fundamentals of digital marketing with this comprehensive course covering SEO, social media marketing, content creation, and analytics. Perfect for beginners looking to start their digital marketing journey.`,
      learningOutcomes: [
        "Understand core digital marketing concepts and strategies",
        "Create effective social media marketing campaigns",
        "Master SEO basics and keyword research techniques",
        "Analyze marketing performance using Google Analytics",
        "Develop content marketing strategies that convert"
      ],
      requirements: [
        "Basic computer skills and internet access",
        "No prior marketing experience required",
        "Willingness to learn and practice new concepts"
      ]
    },
    {
      id: 2,
      title: "Advanced Affiliate Marketing Strategies",
      instructor: "Rajesh Kumar",
      thumbnail: "https://images.unsplash.com/photo-1553484771-371a605b060b?w=400&h=225&fit=crop",
      previewVideo: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
      category: "affiliate-marketing",
      difficulty: "Advanced",
      duration: 240,
      lessons: 32,
      rating: 4.9,
      reviews: 856,
      students: "8.2K",
      requiredPackage: "Platinum",
      isEnrolled: false,
      progress: 0,
      description: `Take your affiliate marketing to the next level with advanced strategies, automation techniques, and scaling methods used by top affiliate marketers earning 6-figure incomes.`,
      learningOutcomes: [
        "Implement advanced affiliate marketing funnels",
        "Master high-converting landing page creation",
        "Automate your affiliate marketing processes",
        "Scale campaigns for maximum profitability",
        "Build long-term passive income streams"
      ],
      requirements: [
        "Basic understanding of affiliate marketing",
        "Experience with online marketing tools",
        "Budget for testing and scaling campaigns"
      ]
    },
    {
      id: 3,
      title: "Social Media Marketing for Beginners",
      instructor: "Anita Desai",
      thumbnail: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=225&fit=crop",
      previewVideo: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
      category: "social-media",
      difficulty: "Beginner",
      duration: 120,
      lessons: 18,
      rating: 4.7,
      reviews: 2134,
      students: "15.8K",
      requiredPackage: "Silver",
      isEnrolled: true,
      progress: 100,
      description: `Learn how to leverage social media platforms to grow your business, engage with customers, and drive sales through effective social media marketing strategies.`,
      learningOutcomes: [
        "Create engaging content for all major platforms",
        "Understand platform-specific best practices",
        "Build and grow your social media following",
        "Measure and analyze social media performance",
        "Develop a comprehensive social media strategy"
      ],
      requirements: [
        "Active social media accounts",
        "Basic understanding of business goals",
        "Smartphone or computer for content creation"
      ]
    },
    {
      id: 4,
      title: "Content Creation & Video Marketing",
      instructor: "Vikram Singh",
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=225&fit=crop",
      previewVideo: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
      category: "content-creation",
      difficulty: "Intermediate",
      duration: 200,
      lessons: 28,
      rating: 4.6,
      reviews: 743,
      students: "6.9K",
      requiredPackage: "Gold",
      isEnrolled: true,
      progress: 35,
      description: `Master the art of content creation and video marketing to build your personal brand and drive business growth through compelling visual storytelling.`,
      learningOutcomes: [
        "Create professional-quality video content",
        "Develop a consistent content strategy",
        "Master video editing and post-production",
        "Optimize content for different platforms",
        "Build a personal brand through content"
      ],
      requirements: [
        "Smartphone or camera for recording",
        "Basic computer skills",
        "Creative mindset and willingness to experiment"
      ]
    },
    {
      id: 5,
      title: "Email Marketing Automation",
      instructor: "Meera Patel",
      thumbnail: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=400&h=225&fit=crop",
      previewVideo: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
      category: "email-marketing",
      difficulty: "Intermediate",
      duration: 150,
      lessons: 22,
      rating: 4.8,
      reviews: 1089,
      students: "9.4K",
      requiredPackage: "Gold",
      isEnrolled: false,
      progress: 0,
      description: `Build automated email marketing systems that nurture leads, increase customer retention, and drive consistent revenue for your business.`,
      learningOutcomes: [
        "Set up automated email sequences",
        "Design high-converting email templates",
        "Segment audiences for targeted campaigns",
        "Analyze email marketing metrics",
        "Integrate email marketing with sales funnels"
      ],
      requirements: [
        "Email marketing platform account",
        "Basic understanding of marketing concepts",
        "List of potential subscribers or customers"
      ]
    },
    {
      id: 6,
      title: "SEO & Google Analytics Mastery",
      instructor: "Arjun Reddy",
      thumbnail: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=400&h=225&fit=crop",
      previewVideo: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
      category: "seo",
      difficulty: "Advanced",
      duration: 280,
      lessons: 35,
      rating: 4.9,
      reviews: 567,
      students: "4.8K",
      requiredPackage: "Platinum",
      isEnrolled: false,
      progress: 0,
      description: `Become an SEO expert and master Google Analytics to drive organic traffic, improve search rankings, and make data-driven marketing decisions.`,
      learningOutcomes: [
        "Master advanced SEO techniques and strategies",
        "Conduct comprehensive keyword research",
        "Optimize websites for search engines",
        "Set up and analyze Google Analytics data",
        "Create SEO-driven content strategies"
      ],
      requirements: [
        "Website or blog to practice on",
        "Google Analytics and Search Console access",
        "Basic understanding of HTML and web development"
      ]
    },
    {
      id: 7,
      title: "Sales Funnel Optimization",
      instructor: "Kavya Nair",
      thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=225&fit=crop",
      previewVideo: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
      category: "sales",
      difficulty: "Intermediate",
      duration: 190,
      lessons: 26,
      rating: 4.7,
      reviews: 892,
      students: "7.3K",
      requiredPackage: "Gold",
      isEnrolled: true,
      progress: 20,
      description: `Learn to build and optimize high-converting sales funnels that turn prospects into customers and maximize your revenue per visitor.`,
      learningOutcomes: [
        "Design effective sales funnel strategies",
        "Create high-converting landing pages",
        "Implement A/B testing for optimization",
        "Understand customer psychology and behavior",
        "Maximize conversion rates at every stage"
      ],
      requirements: [
        "Basic marketing knowledge",
        "Access to landing page builder",
        "Understanding of your target audience"
      ]
    },
    {
      id: 8,
      title: "Business Development Fundamentals",
      instructor: "Rohit Gupta",
      thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=225&fit=crop",
      previewVideo: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
      category: "business",
      difficulty: "Beginner",
      duration: 160,
      lessons: 20,
      rating: 4.5,
      reviews: 1456,
      students: "11.2K",
      requiredPackage: "Silver",
      isEnrolled: false,
      progress: 0,
      description: `Build a strong foundation in business development with essential skills for growth, networking, partnerships, and strategic planning.`,
      learningOutcomes: [
        "Develop effective business strategies",
        "Master networking and relationship building",
        "Create strategic partnerships",
        "Understand market analysis and research",
        "Build sustainable business growth plans"
      ],
      requirements: [
        "Business idea or existing business",
        "Basic understanding of business concepts",
        "Commitment to implementing learned strategies"
      ]
    }
  ];

  // Initialize courses
  useEffect(() => {
    const initializeCourses = async () => {
      setLoading(true);
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setCourses(mockCourses);
      setLoading(false);
    };

    initializeCourses();
  }, []);

  // Filter and sort courses
  const processedCourses = useMemo(() => {
    let filtered = [...courses];

    // Apply search filter
    if (searchQuery?.trim()) {
      const query = searchQuery?.toLowerCase();
      filtered = filtered?.filter(course =>
        course?.title?.toLowerCase()?.includes(query) ||
        course?.instructor?.toLowerCase()?.includes(query) ||
        course?.description?.toLowerCase()?.includes(query) ||
        course?.category?.toLowerCase()?.includes(query)
      );
    }

    // Apply category filter
    if (selectedCategory !== 'all') {
      filtered = filtered?.filter(course => course?.category === selectedCategory);
    }

    // Apply difficulty filter
    if (selectedDifficulty !== 'all') {
      filtered = filtered?.filter(course => course?.difficulty === selectedDifficulty);
    }

    // Apply duration filter
    if (selectedDuration !== 'all') {
      const [min, max] = selectedDuration?.split('-')?.map(Number);
      if (selectedDuration === '120+') {
        filtered = filtered?.filter(course => course?.duration >= 120);
      } else {
        filtered = filtered?.filter(course => 
          course?.duration >= min && course?.duration <= max
        );
      }
    }

    // Apply status filter
    if (selectedStatus !== 'all') {
      switch (selectedStatus) {
        case 'enrolled':
          filtered = filtered?.filter(course => course?.isEnrolled);
          break;
        case 'completed':
          filtered = filtered?.filter(course => course?.isEnrolled && course?.progress === 100);
          break;
        case 'in-progress':
          filtered = filtered?.filter(course => course?.isEnrolled && course?.progress > 0 && course?.progress < 100);
          break;
        case 'not-enrolled':
          filtered = filtered?.filter(course => !course?.isEnrolled);
          break;
      }
    }

    // Apply sorting
    switch (sortBy) {
      case 'popularity':
        filtered?.sort((a, b) => parseInt(b?.students?.replace('K', '')) - parseInt(a?.students?.replace('K', '')));
        break;
      case 'newest':
        filtered?.sort((a, b) => b?.id - a?.id);
        break;
      case 'rating':
        filtered?.sort((a, b) => b?.rating - a?.rating);
        break;
      case 'duration-asc':
        filtered?.sort((a, b) => a?.duration - b?.duration);
        break;
      case 'duration-desc':
        filtered?.sort((a, b) => b?.duration - a?.duration);
        break;
      case 'title':
        filtered?.sort((a, b) => a?.title?.localeCompare(b?.title));
        break;
    }

    return filtered;
  }, [courses, searchQuery, selectedCategory, selectedDifficulty, selectedDuration, selectedStatus, sortBy]);

  // Paginate courses
  const paginatedCourses = useMemo(() => {
    const endIndex = currentPage * coursesPerPage;
    return processedCourses?.slice(0, endIndex);
  }, [processedCourses, currentPage]);

  // Update filtered courses and pagination
  useEffect(() => {
    setFilteredCourses(paginatedCourses);
    setHasMore(paginatedCourses?.length < processedCourses?.length);
  }, [paginatedCourses, processedCourses]);

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, selectedDifficulty, selectedDuration, selectedStatus, sortBy]);

  // Calculate stats
  const stats = useMemo(() => {
    const enrolled = courses?.filter(course => course?.isEnrolled);
    const completed = enrolled?.filter(course => course?.progress === 100);
    const totalProgress = enrolled?.length > 0 
      ? Math.round(enrolled?.reduce((sum, course) => sum + course?.progress, 0) / enrolled?.length)
      : 0;
    
    const packageHierarchy = { 'Silver': 1, 'Gold': 2, 'Platinum': 3 };
    const available = courses?.filter(course => 
      packageHierarchy?.[userPackage] >= packageHierarchy?.[course?.requiredPackage]
    );

    return {
      enrolledCourses: enrolled?.length,
      completedCourses: completed?.length,
      totalProgress,
      availableCourses: available?.length
    };
  }, [courses, userPackage]);

  // Event handlers
  const handleEnroll = (course) => {
    setCourses(prev => prev?.map(c => 
      c?.id === course?.id 
        ? { ...c, isEnrolled: true, progress: 0 }
        : c
    ));
  };

  const handlePreview = (course) => {
    setPreviewCourse(course);
    setIsPreviewOpen(true);
  };

  const handleLoadMore = async () => {
    setLoadingMore(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    setCurrentPage(prev => prev + 1);
    setLoadingMore(false);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedDifficulty('all');
    setSelectedDuration('all');
    setSelectedStatus('all');
    setSortBy('popularity');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Course Library</h1>
                <p className="text-muted-foreground mt-2">
                  Discover and enroll in courses to advance your affiliate marketing skills
                </p>
              </div>
              <div className="hidden md:flex items-center space-x-4">
                <Button
                  variant="outline"
                  iconName="BookmarkPlus"
                  iconPosition="left"
                >
                  My Wishlist
                </Button>
                <Button
                  variant="outline"
                  iconName="Download"
                  iconPosition="left"
                >
                  Download App
                </Button>
              </div>
            </div>

            {/* Breadcrumb */}
            <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
              <span>Dashboard</span>
              <Icon name="ChevronRight" size={16} />
              <span className="text-foreground">Course Library</span>
            </nav>
          </div>

          {/* Quick Stats */}
          <QuickStats
            userPackage={userPackage}
            enrolledCourses={stats?.enrolledCourses}
            completedCourses={stats?.completedCourses}
            totalProgress={stats?.totalProgress}
            availableCourses={stats?.availableCourses}
          />

          {/* Filter Toolbar */}
          <FilterToolbar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            selectedDifficulty={selectedDifficulty}
            onDifficultyChange={setSelectedDifficulty}
            selectedDuration={selectedDuration}
            onDurationChange={setSelectedDuration}
            selectedStatus={selectedStatus}
            onStatusChange={setSelectedStatus}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onClearFilters={handleClearFilters}
            totalCourses={courses?.length}
            filteredCount={processedCourses?.length}
          />

          {/* Course Grid */}
          <CourseGrid
            courses={filteredCourses}
            loading={loading}
            onEnroll={handleEnroll}
            onPreview={handlePreview}
            userPackage={userPackage}
            hasMore={hasMore}
            onLoadMore={handleLoadMore}
            loadingMore={loadingMore}
          />

          {/* Course Preview Modal */}
          <CoursePreviewModal
            course={previewCourse}
            isOpen={isPreviewOpen}
            onClose={() => setIsPreviewOpen(false)}
            onEnroll={handleEnroll}
            userPackage={userPackage}
          />
        </div>
      </main>
    </div>
  );
};

export default CourseLibrary;