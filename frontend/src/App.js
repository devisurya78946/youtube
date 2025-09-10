import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { VideoProvider } from "./contexts/VideoContext";
import Layout from "./components/layout/Layout";
import HomePage from "./pages/HomePage";
import VideoPlayerPage from "./pages/VideoPlayerPage";
import UploadPage from "./pages/UploadPage";
import SearchResultsPage from "./pages/SearchResultsPage";
import { Toaster } from "./components/ui/toaster";
import ErrorBoundary from "./components/common/ErrorBoundary";

function App() {
  return (
    <ErrorBoundary>
      <div className="App">
        <BrowserRouter>
          <AuthProvider>
            <VideoProvider>
              <Layout>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/watch" element={<VideoPlayerPage />} />
                  <Route path="/upload" element={<UploadPage />} />
                  <Route path="/results" element={<SearchResultsPage />} />
                  
                  {/* Placeholder routes */}
                  <Route path="/feed/subscriptions" element={<div className="p-6"><h1 className="text-2xl font-bold">Subscriptions</h1><p className="text-gray-600">Your subscribed channels will appear here.</p></div>} />
                  <Route path="/feed/history" element={<div className="p-6"><h1 className="text-2xl font-bold">Watch History</h1><p className="text-gray-600">Videos you've watched will appear here.</p></div>} />
                  <Route path="/playlist/LL" element={<div className="p-6"><h1 className="text-2xl font-bold">Liked Videos</h1><p className="text-gray-600">Videos you've liked will appear here.</p></div>} />
                  <Route path="/settings" element={<div className="p-6"><h1 className="text-2xl font-bold">Settings</h1><p className="text-gray-600">Manage your account settings.</p></div>} />
                </Routes>
              </Layout>
              <Toaster />
            </VideoProvider>
          </AuthProvider>
        </BrowserRouter>
      </div>
    </ErrorBoundary>
  );
}

export default App;
