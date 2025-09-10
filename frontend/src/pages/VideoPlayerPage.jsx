import React, { useState, useEffect } from 'react';
import { ThumbsUp, ThumbsDown, Share, Download, MoreHorizontal, Bell, Flag } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { Textarea } from '../components/ui/textarea';
import VideoCard from '../components/VideoCard';
import { mockVideos, mockComments, mockUser } from '../mockData';

const VideoPlayerPage = ({ videoId, onVideoClick, sidebarOpen, user = mockUser }) => {
  const [video, setVideo] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [isDisliked, setIsDisliked] = useState(false);
  const [showDescription, setShowDescription] = useState(false);
  const [relatedVideos, setRelatedVideos] = useState([]);

  useEffect(() => {
    // Find the video by ID
    const foundVideo = mockVideos.find(v => v.id === videoId);
    if (foundVideo) {
      setVideo(foundVideo);
      setIsLiked(user.likedVideos?.includes(videoId) || false);
      setIsSubscribed(user.subscribedChannels?.includes(foundVideo.channel.id) || false);
      
      // Get related videos (excluding current video)
      const related = mockVideos.filter(v => v.id !== videoId).slice(0, 10);
      setRelatedVideos(related);
      
      // Get comments for this video
      const videoComments = mockComments.filter(c => c.videoId === videoId);
      setComments(videoComments);
    }
  }, [videoId, user]);

  const handleLike = () => {
    setIsLiked(!isLiked);
    if (isDisliked) setIsDisliked(false);
  };

  const handleDislike = () => {
    setIsDisliked(!isDisliked);
    if (isLiked) setIsLiked(false);
  };

  const handleSubscribe = () => {
    setIsSubscribed(!isSubscribed);
  };

  const handleAddComment = () => {
    if (newComment.trim()) {
      const comment = {
        id: `c${Date.now()}`,
        videoId: videoId,
        user: {
          name: user.name,
          avatar: user.avatar
        },
        text: newComment,
        timestamp: 'Just now',
        likes: 0,
        replies: []
      };
      setComments([comment, ...comments]);
      setNewComment('');
    }
  };

  const mainContentClass = sidebarOpen 
    ? 'ml-64 transition-all duration-200' 
    : 'ml-16 transition-all duration-200';

  if (!video) {
    return (
      <div className={`${mainContentClass} p-6`}>
        <div className="text-center py-16">
          <h2 className="text-2xl font-medium text-gray-900">Video not found</h2>
          <p className="text-gray-600 mt-2">The video you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`${mainContentClass} flex gap-6 p-6`}>
      {/* Main video content */}
      <div className="flex-1 max-w-5xl">
        {/* Video player */}
        <div className="relative mb-4">
          <div className="aspect-video bg-black rounded-xl overflow-hidden">
            <iframe
              src={video.videoUrl}
              title={video.title}
              className="w-full h-full"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* Video info */}
        <div className="mb-6">
          <h1 className="text-xl font-medium text-gray-900 mb-3">
            {video.title}
          </h1>
          
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <Avatar className="h-10 w-10">
                <AvatarImage src={video.channel.avatar} alt={video.channel.name} />
                <AvatarFallback>{video.channel.name[0]}</AvatarFallback>
              </Avatar>
              
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="font-medium text-gray-900">{video.channel.name}</h3>
                  {video.channel.verified && (
                    <div className="h-4 w-4 bg-gray-400 rounded-full"></div>
                  )}
                </div>
                <p className="text-sm text-gray-600">{video.channel.subscribers} subscribers</p>
              </div>
              
              <Button
                onClick={handleSubscribe}
                className={`ml-6 ${
                  isSubscribed 
                    ? 'bg-gray-200 text-gray-700 hover:bg-gray-300' 
                    : 'bg-red-600 text-white hover:bg-red-700'
                }`}
              >
                <Bell className="h-4 w-4 mr-2" />
                {isSubscribed ? 'Subscribed' : 'Subscribe'}
              </Button>
            </div>
            
            <div className="flex items-center space-x-2">
              <div className="flex items-center bg-gray-100 rounded-full">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLike}
                  className={`rounded-l-full px-4 ${
                    isLiked ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-200'
                  }`}
                >
                  <ThumbsUp className="h-4 w-4 mr-2" />
                  {parseInt(video.likes?.replace('K', '000').replace('M', '000000') || '0') + (isLiked ? 1 : 0)}
                </Button>
                <div className="w-px h-6 bg-gray-300"></div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleDislike}
                  className={`rounded-r-full px-4 ${
                    isDisliked ? 'bg-red-100 text-red-600' : 'hover:bg-gray-200'
                  }`}
                >
                  <ThumbsDown className="h-4 w-4" />
                </Button>
              </div>
              
              <Button variant="secondary" size="sm" className="rounded-full">
                <Share className="h-4 w-4 mr-2" />
                Share
              </Button>
              
              <Button variant="secondary" size="sm" className="rounded-full">
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
              
              <Button variant="ghost" size="sm" className="rounded-full">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          {/* Video stats */}
          <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
            <span>{video.views} views</span>
            <span>•</span>
            <span>{video.uploadDate}</span>
          </div>
          
          {/* Description */}
          <div className="bg-gray-100 rounded-xl p-4">
            <p className={`text-sm ${showDescription ? '' : 'line-clamp-3'}`}>
              {video.description}
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowDescription(!showDescription)}
              className="mt-2 p-0 h-auto text-gray-600 hover:text-gray-800"
            >
              {showDescription ? 'Show less' : 'Show more'}
            </Button>
          </div>
        </div>

        {/* Comments section */}
        <div className="border-t pt-6">
          <div className="flex items-center space-x-8 mb-6">
            <h3 className="text-lg font-medium">{comments.length} Comments</h3>
            <Button variant="ghost" size="sm" className="text-gray-600">
              Sort by
            </Button>
          </div>
          
          {/* Add comment */}
          <div className="flex space-x-4 mb-6">
            <Avatar className="h-10 w-10">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback>{user.name[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <Textarea
                placeholder="Add a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="min-h-[60px] border-0 border-b-2 border-gray-200 focus:border-blue-500 rounded-none resize-none"
              />
              <div className="flex justify-end space-x-2 mt-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setNewComment('')}
                >
                  Cancel
                </Button>
                <Button
                  size="sm"
                  onClick={handleAddComment}
                  disabled={!newComment.trim()}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Comment
                </Button>
              </div>
            </div>
          </div>
          
          {/* Comments list */}
          <div className="space-y-6">
            {comments.map((comment) => (
              <div key={comment.id} className="flex space-x-4">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={comment.user.avatar} alt={comment.user.name} />
                  <AvatarFallback>{comment.user.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-sm">{comment.user.name}</span>
                    <span className="text-xs text-gray-500">{comment.timestamp}</span>
                  </div>
                  <p className="text-sm text-gray-900 mb-2">{comment.text}</p>
                  <div className="flex items-center space-x-4">
                    <Button variant="ghost" size="sm" className="p-0 h-auto">
                      <ThumbsUp className="h-4 w-4 mr-1" />
                      {comment.likes}
                    </Button>
                    <Button variant="ghost" size="sm" className="p-0 h-auto">
                      <ThumbsDown className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="p-0 h-auto text-gray-600">
                      Reply
                    </Button>
                  </div>
                  
                  {/* Replies */}
                  {comment.replies && comment.replies.length > 0 && (
                    <div className="mt-4 space-y-4">
                      {comment.replies.map((reply) => (
                        <div key={reply.id} className="flex space-x-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={reply.user.avatar} alt={reply.user.name} />
                            <AvatarFallback>{reply.user.name[0]}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="font-medium text-sm">{reply.user.name}</span>
                              <span className="text-xs text-gray-500">{reply.timestamp}</span>
                            </div>
                            <p className="text-sm text-gray-900 mb-2">{reply.text}</p>
                            <div className="flex items-center space-x-4">
                              <Button variant="ghost" size="sm" className="p-0 h-auto">
                                <ThumbsUp className="h-4 w-4 mr-1" />
                                {reply.likes}
                              </Button>
                              <Button variant="ghost" size="sm" className="p-0 h-auto">
                                <ThumbsDown className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sidebar with related videos */}
      <div className="w-96 space-y-4">
        <h3 className="font-medium text-gray-900 mb-4">Up next</h3>
        {relatedVideos.map((video) => (
          <VideoCard
            key={video.id}
            video={video}
            onVideoClick={onVideoClick}
            layout="list"
          />
        ))}
      </div>
    </div>
  );
};

export default VideoPlayerPage;