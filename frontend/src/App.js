import React, { useState, useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import HomePage from "./pages/HomePage";
import VideoPlayerPage from "./pages/VideoPlayerPage";
import UploadPage from "./pages/UploadPage";
import AuthModal from "./components/AuthModal";
import { mockUser, mockVideos } from "./mockData";
import { Toaster } from "./components/ui/toaster";

const AppContent = () => {
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedVideoId, setSelectedVideoId] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [uploadedVideos, setUploadedVideos] = useState([]);
  
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Set current page based on route
    const path = location.pathname;
    if (path === '/') {
      setCurrentPage('home');
    } else if (path.startsWith('/watch')) {
      setCurrentPage('watch');
      const videoId = new URLSearchParams(location.search).get('v');
      setSelectedVideoId(videoId);
    } else if (path === '/upload') {
      setCurrentPage('upload');
    } else {
      setCurrentPage(path.substring(1));
    }
  }, [location]);

  const handleToggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (currentPage !== 'home') {
      navigate('/');
    }
  };

  const handleVideoClick = (video) => {
    navigate(`/watch?v=${video.id}`);
  };

  const handleNavigate = (pageId) => {
    if (pageId === 'home') {
      navigate('/');
      setSearchQuery('');
    } else if (pageId === 'upload') {
      if (!user) {
        setShowAuthModal(true);
        return;
      }
      navigate('/upload');
    } else {
      // Handle other navigation items
      setCurrentPage(pageId);
    }
  };

  const handleAuth = (userData) => {
    setUser(userData);
    setShowAuthModal(false);
  };

  const handleVideoUpload = (newVideo) => {
    setUploadedVideos(prev => [newVideo, ...prev]);
    navigate('/'); // Redirect to home after upload
  };

  // Mock login for demo purposes
  useEffect(() => {
    // Auto-login with mock user for demo
    const timer = setTimeout(() => {
      setUser(mockUser);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const allVideos = [...uploadedVideos, ...mockVideos];

  return (
    <div className="min-h-screen bg-white">
      <Header 
        onToggleSidebar={handleToggleSidebar}
        onSearch={handleSearch}
        user={user}
      />
      
      <Sidebar 
        isOpen={sidebarOpen}
        currentPage={currentPage}
        onNavigate={handleNavigate}
        user={user}
      />

      <main className="pt-16"> {/* Account for fixed header */}
        <Routes>
          <Route 
            path="/" 
            element={
              <HomePage 
                searchQuery={searchQuery}
                onVideoClick={handleVideoClick}
                sidebarOpen={sidebarOpen}
                videos={allVideos}
              />
            } 
          />
          <Route 
            path="/watch" 
            element={
              <VideoPlayerPage 
                videoId={selectedVideoId}
                onVideoClick={handleVideoClick}
                sidebarOpen={sidebarOpen}
                user={user}
              />
            } 
          />
          <Route 
            path="/upload" 
            element={
              user ? (
                <UploadPage 
                  sidebarOpen={sidebarOpen}
                  user={user}
                  onVideoUpload={handleVideoUpload}
                />
              ) : (
                <div className={`${sidebarOpen ? 'ml-64' : 'ml-16'} p-6 transition-all duration-200`}>
                  <div className="text-center py-16">
                    <h2 className="text-2xl font-medium text-gray-900 mb-4">Sign in to upload videos</h2>
                    <p className="text-gray-600 mb-6">You need to be signed in to upload content to YouTube.</p>
                    <button
                      onClick={() => setShowAuthModal(true)}
                      className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Sign In
                    </button>
                  </div>
                </div>
              )
            } 
          />
          {/* Placeholder routes for other sidebar items */}
          <Route 
            path="/subscriptions" 
            element={
              <div className={`${sidebarOpen ? 'ml-64' : 'ml-16'} p-6 transition-all duration-200`}>
                <h1 className="text-2xl font-bold mb-4">Subscriptions</h1>
                <p className="text-gray-600">Your subscribed channels will appear here.</p>
              </div>
            } 
          />
          <Route 
            path="/history" 
            element={
              <div className={`${sidebarOpen ? 'ml-64' : 'ml-16'} p-6 transition-all duration-200`}>
                <h1 className="text-2xl font-bold mb-4">Watch History</h1>
                <p className="text-gray-600">Videos you've watched will appear here.</p>
              </div>
            } 
          />
          <Route 
            path="/liked-videos" 
            element={
              <div className={`${sidebarOpen ? 'ml-64' : 'ml-16'} p-6 transition-all duration-200`}>
                <h1 className="text-2xl font-bold mb-4">Liked Videos</h1>
                <p className="text-gray-600">Videos you've liked will appear here.</p>
              </div>
            } 
          />
        </Routes>
      </main>

      {/* Authentication Modal */}
      <AuthModal 
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onAuth={handleAuth}
      />

      <Toaster />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </div>
  );
}

export default App;
