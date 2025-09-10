import React, { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import ErrorBoundary from '../common/ErrorBoundary';
import { useAuth } from '../../contexts/AuthContext';

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { user } = useAuth();

  const handleToggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-white">
        <Header 
          onToggleSidebar={handleToggleSidebar}
          user={user}
          sidebarOpen={sidebarOpen}
        />
        
        <Sidebar 
          isOpen={sidebarOpen}
          user={user}
        />

        <main className={`pt-16 transition-all duration-200 ${
          sidebarOpen ? 'ml-64' : 'ml-16'
        }`}>
          {children}
        </main>
      </div>
    </ErrorBoundary>
  );
};

export default Layout;