import React, { useState } from 'react';
import { MoreVertical, Clock, Eye } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Button } from './ui/button';

const VideoCard = ({ video, onVideoClick, layout = 'grid' }) => {
  const [showMenu, setShowMenu] = useState(false);

  const formatDuration = (duration) => {
    return duration;
  };

  const formatViews = (views) => {
    return views;
  };

  const formatDate = (date) => {
    return date;
  };

  if (layout === 'list') {
    return (
      <div 
        className="flex space-x-4 p-4 hover:bg-gray-50 cursor-pointer transition-colors"
        onClick={() => onVideoClick(video)}
      >
        <div className="relative flex-shrink-0">
          <img
            src={video.thumbnail}
            alt={video.title}
            className="w-40 h-24 object-cover rounded-lg"
          />
          <div className="absolute bottom-1 right-1 bg-black bg-opacity-80 text-white text-xs px-1 py-0.5 rounded">
            {formatDuration(video.duration)}
          </div>
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-medium text-gray-900 line-clamp-2 mb-1">
            {video.title}
          </h3>
          
          <div className="flex items-center text-sm text-gray-500 mb-2">
            <span>{formatViews(video.views)} views</span>
            <span className="mx-1">•</span>
            <span>{formatDate(video.uploadDate)}</span>
          </div>
          
          <div className="flex items-center space-x-2 mb-2">
            <Avatar className="h-6 w-6">
              <AvatarImage src={video.channel.avatar} alt={video.channel.name} />
              <AvatarFallback>{video.channel.name[0]}</AvatarFallback>
            </Avatar>
            <span className="text-sm text-gray-600">{video.channel.name}</span>
            {video.channel.verified && (
              <div className="h-3 w-3 bg-gray-400 rounded-full"></div>
            )}
          </div>
          
          <p className="text-sm text-gray-500 line-clamp-2">
            {video.description}
          </p>
        </div>
        
        <div className="relative">
          <Button
            variant="ghost"
            size="sm"
            className="p-1 hover:bg-gray-200 rounded-full"
            onClick={(e) => {
              e.stopPropagation();
              setShowMenu(!showMenu);
            }}
          >
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="cursor-pointer group"
      onClick={() => onVideoClick(video)}
    >
      <div className="relative mb-3">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full aspect-video object-cover rounded-xl group-hover:rounded-lg transition-all duration-200"
        />
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-2 py-1 rounded">
          {formatDuration(video.duration)}
        </div>
      </div>
      
      <div className="flex space-x-3">
        <Avatar className="h-9 w-9 flex-shrink-0">
          <AvatarImage src={video.channel.avatar} alt={video.channel.name} />
          <AvatarFallback>{video.channel.name[0]}</AvatarFallback>
        </Avatar>
        
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-medium text-gray-900 line-clamp-2 mb-1 group-hover:text-blue-600 transition-colors">
            {video.title}
          </h3>
          
          <div className="text-sm text-gray-600 mb-1">
            <div className="flex items-center">
              <span>{video.channel.name}</span>
              {video.channel.verified && (
                <div className="ml-1 h-3 w-3 bg-gray-400 rounded-full"></div>
              )}
            </div>
          </div>
          
          <div className="flex items-center text-sm text-gray-500">
            <Eye className="h-3 w-3 mr-1" />
            <span>{formatViews(video.views)}</span>
            <span className="mx-2">•</span>
            <Clock className="h-3 w-3 mr-1" />
            <span>{formatDate(video.uploadDate)}</span>
          </div>
        </div>
        
        <div className="relative opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="ghost"
            size="sm"
            className="p-1 hover:bg-gray-200 rounded-full"
            onClick={(e) => {
              e.stopPropagation();
              setShowMenu(!showMenu);
            }}
          >
            <MoreVertical className="h-4 w-4" />
          </Button>
          
          {showMenu && (
            <div className="absolute right-0 top-8 bg-white border border-gray-200 rounded-lg shadow-lg py-2 w-48 z-10">
              <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100">
                Add to queue
              </button>
              <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100">
                Save to playlist
              </button>
              <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100">
                Not interested
              </button>
              <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100">
                Don't recommend channel
              </button>
              <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100">
                Report
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoCard;