import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import Layout from "components/Layout";
import NotFound from "pages/NotFound";
import UserLogin from './pages/user-login';
import UserDashboard from './pages/user-dashboard';
import CommissionDashboard from './pages/commission-dashboard';
import UserRegistration from './pages/user-registration';
import CourseLibrary from './pages/course-library';
import ReferralManagement from './pages/referral-management';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Routes without mobile footer */}
        <Route path="/user-login" element={
          <Layout showMobileFooter={false}>
            <UserLogin />
          </Layout>
        } />
        <Route path="/user-registration" element={
          <Layout showMobileFooter={false}>
            <UserRegistration />
          </Layout>
        } />
        
        {/* Routes with mobile footer */}
        <Route path="/" element={
          <Layout>
            <CommissionDashboard />
          </Layout>
        } />
        <Route path="/user-dashboard" element={
          <Layout>
            <UserDashboard />
          </Layout>
        } />
        <Route path="/commission-dashboard" element={
          <Layout>
            <CommissionDashboard />
          </Layout>
        } />
        <Route path="/course-library" element={
          <Layout>
            <CourseLibrary />
          </Layout>
        } />
        <Route path="/referral-management" element={
          <Layout>
            <ReferralManagement />
          </Layout>
        } />
        
        <Route path="*" element={
          <Layout showMobileFooter={false}>
            <NotFound />
          </Layout>
        } />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;