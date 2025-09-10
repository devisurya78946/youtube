import React, { useState, useEffect } from 'react';
import { Filter } from 'lucide-react';
import { Button } from '../components/ui/button';
import VideoCard from '../components/VideoCard';
import { mockVideos } from '../mockData';

const HomePage = ({ searchQuery, onVideoClick, sidebarOpen, videos: propVideos = mockVideos }) => {
  const [videos, setVideos] = useState(propVideos);
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [loading, setLoading] = useState(false);

  const filters = [
    'All', 'Music', 'Gaming', 'News', 'Live', 'Sports', 'Learning', 
    'Fashion', 'Comedy', 'Tech', 'Cooking', 'Travel', 'Science'
  ];

  useEffect(() => {
    setVideos(propVideos);
  }, [propVideos]);

  useEffect(() => {
    if (searchQuery) {
      setLoading(true);
      // Mock search functionality
      setTimeout(() => {
        const filteredVideos = propVideos.filter(video =>
          video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          video.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          video.channel.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setVideos(filteredVideos);
        setLoading(false);
      }, 500);
    } else {
      setVideos(propVideos);
    }
  }, [searchQuery, propVideos]);

  const handleFilterClick = (filter) => {
    setSelectedFilter(filter);
    setLoading(true);
    
    // Mock filter functionality
    setTimeout(() => {
      if (filter === 'All') {
        setVideos(mockVideos);
      } else {
        // Mock filtering - in real app this would filter by category
        const shuffled = [...mockVideos].sort(() => Math.random() - 0.5);
        setVideos(shuffled);
      }
      setLoading(false);
    }, 300);
  };

  const mainContentClass = sidebarOpen 
    ? 'ml-64 transition-all duration-200' 
    : 'ml-16 transition-all duration-200';

  return (
    <div className={`${mainContentClass} p-6`}>
      {/* Filter bar */}
      <div className="mb-6 sticky top-0 bg-white z-10 pb-4">
        <div className="flex items-center space-x-3 overflow-x-auto scrollbar-hide">
          <Button
            variant="ghost"
            size="sm"
            className="flex-shrink-0 border border-gray-300 hover:bg-gray-100"
          >
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
          
          {filters.map((filter) => (
            <Button
              key={filter}
              variant={selectedFilter === filter ? "default" : "secondary"}
              size="sm"
              className={`flex-shrink-0 whitespace-nowrap ${
                selectedFilter === filter 
                  ? 'bg-gray-900 text-white hover:bg-gray-800' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              onClick={() => handleFilterClick(filter)}
            >
              {filter}
            </Button>
          ))}
        </div>
      </div>

      {/* Search results header */}
      {searchQuery && (
        <div className="mb-6">
          <h2 className="text-xl font-medium text-gray-900 mb-2">
            Search results for "{searchQuery}"
          </h2>
          <p className="text-sm text-gray-600">
            {videos.length} results found
          </p>
        </div>
      )}

      {/* Loading state */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, index) => (
            <div key={index} className="animate-pulse">
              <div className="bg-gray-300 w-full aspect-video rounded-xl mb-3"></div>
              <div className="flex space-x-3">
                <div className="bg-gray-300 h-9 w-9 rounded-full flex-shrink-0"></div>
                <div className="flex-1">
                  <div className="bg-gray-300 h-4 rounded mb-2"></div>
                  <div className="bg-gray-300 h-3 rounded w-2/3 mb-2"></div>
                  <div className="bg-gray-300 h-3 rounded w-1/2"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Videos grid */}
      {!loading && (
        <>
          {videos.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
              {videos.map((video) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  onVideoClick={onVideoClick}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">😕</div>
              <h3 className="text-xl font-medium text-gray-900 mb-2">
                No videos found
              </h3>
              <p className="text-gray-600">
                Try adjusting your search terms or browse our trending videos.
              </p>
              <Button 
                className="mt-4"
                onClick={() => window.location.reload()}
              >
                Explore Trending
              </Button>
            </div>
          )}
        </>
      )}

      {/* Load more button */}
      {!loading && videos.length > 0 && (
        <div className="text-center mt-12">
          <Button 
            variant="outline"
            className="px-8 py-2"
            onClick={() => {
              // Mock load more functionality
              setLoading(true);
              setTimeout(() => {
                setVideos(prev => [...prev, ...mockVideos.slice(0, 4)]);
                setLoading(false);
              }, 1000);
            }}
          >
            Load More Videos
          </Button>
        </div>
      )}
    </div>
  );
};

export default HomePage;