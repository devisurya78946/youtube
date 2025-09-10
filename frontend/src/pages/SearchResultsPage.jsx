import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useVideo } from '../contexts/VideoContext';
import VideoCard from '../components/VideoCard';
import LoadingSpinner, { VideoGridSkeleton } from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';

const SearchResultsPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('search_query') || '';
  
  const { searchResults, loading, error, searchVideos, clearError } = useVideo();

  useEffect(() => {
    if (query) {
      searchVideos(query);
    }
  }, [query, searchVideos]);

  if (loading) {
    return (
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-xl font-medium text-gray-900 mb-2">
            Searching for "{query}"
          </h1>
        </div>
        <VideoGridSkeleton count={12} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <ErrorMessage 
          error={error}
          onRetry={() => searchVideos(query)}
          onDismiss={clearError}
        />
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-xl font-medium text-gray-900 mb-2">
          Search results for "{query}"
        </h1>
        <p className="text-sm text-gray-600">
          {searchResults.length} results found
        </p>
      </div>

      {searchResults.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
          {searchResults.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              onVideoClick={(video) => {
                window.location.href = `/watch?v=${video.id}`;
              }}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-medium text-gray-900 mb-2">
            No results found
          </h3>
          <p className="text-gray-600">
            Try different keywords or remove search filters.
          </p>
        </div>
      )}
    </div>
  );
};

export default SearchResultsPage;