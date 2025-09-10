import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Home, 
  Compass, 
  PlaySquare, 
  Clock, 
  ThumbsUp, 
  Download, 
  User,
  Settings,
  HelpCircle,
  Flag,
  TrendingUp,
  Music,
  Gamepad2,
  Newspaper,
  Trophy
} from 'lucide-react';
import { Button } from '../ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import { useAuth } from '../../contexts/AuthContext';

const Sidebar = ({ isOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated } = useAuth();

  const mainMenuItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Compass, label: 'Explore', path: '/explore' },
    { icon: PlaySquare, label: 'Subscriptions', path: '/feed/subscriptions' },
  ];

  const libraryItems = [
    { icon: Clock, label: 'History', path: '/feed/history' },
    { icon: PlaySquare, label: 'Your videos', path: '/channel' },
    { icon: Clock, label: 'Watch later', path: '/playlist/WL' },
    { icon: ThumbsUp, label: 'Liked videos', path: '/playlist/LL' },
    { icon: Download, label: 'Downloads', path: '/downloads' },
  ];

  const exploreItems = [
    { icon: TrendingUp, label: 'Trending', path: '/feed/trending' },
    { icon: Music, label: 'Music', path: '/channel/music' },
    { icon: Gamepad2, label: 'Gaming', path: '/gaming' },
    { icon: Newspaper, label: 'News', path: '/channel/news' },
    { icon: Trophy, label: 'Sports', path: '/channel/sports' },
  ];

  const subscriptionsChannels = [
    { 
      id: '1',
      name: 'Tech Academy', 
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&face=center', 
      online: true 
    },
    { 
      id: '2',
      name: 'Code Masters', 
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b332c2dd?w=32&h=32&fit=crop&face=center', 
      online: false 
    },
    { 
      id: '3',
      name: 'Backend Guru', 
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&face=center', 
      online: true 
    },
  ];

  const MenuItem = ({ icon: Icon, label, path, active }) => (
    <Button
      variant="ghost"
      className={`w-full justify-start px-3 py-2 h-10 ${
        active ? 'bg-gray-100 font-medium' : 'hover:bg-gray-100'
      }`}
      onClick={() => navigate(path)}
    >
      <Icon className="h-5 w-5 mr-6" />
      <span className="text-sm">{label}</span>
    </Button>
  );

  const ChannelItem = ({ id, name, avatar, online }) => (
    <Button
      variant="ghost"
      className="w-full justify-start px-3 py-1.5 h-8 hover:bg-gray-100"
      onClick={() => navigate(`/channel/${id}`)}
    >
      <div className="relative mr-6">
        <Avatar className="h-6 w-6">
          <AvatarImage src={avatar} alt={name} />
          <AvatarFallback>
            <User className="h-3 w-3" />
          </AvatarFallback>
        </Avatar>
        {online && (
          <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 bg-green-500 border-2 border-white rounded-full"></div>
        )}
      </div>
      <span className="text-sm truncate">{name}</span>
    </Button>
  );

  if (!isOpen) {
    return (
      <div className="w-16 bg-white border-r border-gray-200 fixed left-0 top-16 h-[calc(100vh-64px)] z-40">
        <div className="flex flex-col items-center py-4 space-y-6">
          {mainMenuItems.map((item) => (
            <Button
              key={item.path}
              variant="ghost"
              size="sm"
              className={`flex flex-col items-center h-16 w-16 p-0 ${
                location.pathname === item.path ? 'bg-gray-100' : 'hover:bg-gray-100'
              }`}
              onClick={() => navigate(item.path)}
            >
              <item.icon className="h-5 w-5 mb-1" />
              <span className="text-xs">{item.label}</span>
            </Button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-64 bg-white border-r border-gray-200 fixed left-0 top-16 h-[calc(100vh-64px)] overflow-y-auto z-40">
      <div className="py-2">
        {/* Main menu */}
        <div className="px-3 mb-2">
          {mainMenuItems.map((item) => (
            <MenuItem
              key={item.path}
              icon={item.icon}
              label={item.label}
              path={item.path}
              active={location.pathname === item.path}
            />
          ))}
        </div>

        <hr className="my-2" />

        {/* Library - only show if authenticated */}
        {isAuthenticated && (
          <>
            <div className="px-3 mb-2">
              <div className="px-3 py-2">
                <h3 className="text-sm font-medium text-gray-600">Library</h3>
              </div>
              {libraryItems.map((item) => (
                <MenuItem
                  key={item.path}
                  icon={item.icon}
                  label={item.label}
                  path={item.path}
                  active={location.pathname === item.path}
                />
              ))}
            </div>

            <hr className="my-2" />

            {/* Subscriptions */}
            <div className="px-3 mb-2">
              <div className="px-3 py-2">
                <h3 className="text-sm font-medium text-gray-600">Subscriptions</h3>
              </div>
              {subscriptionsChannels.map((channel) => (
                <ChannelItem
                  key={channel.id}
                  id={channel.id}
                  name={channel.name}
                  avatar={channel.avatar}
                  online={channel.online}
                />
              ))}
            </div>

            <hr className="my-2" />
          </>
        )}

        {/* Explore */}
        <div className="px-3 mb-2">
          <div className="px-3 py-2">
            <h3 className="text-sm font-medium text-gray-600">Explore</h3>
          </div>
          {exploreItems.map((item) => (
            <MenuItem
              key={item.path}
              icon={item.icon}
              label={item.label}
              path={item.path}
              active={location.pathname === item.path}
            />
          ))}
        </div>

        <hr className="my-2" />

        {/* More options */}
        <div className="px-3">
          <MenuItem 
            icon={Settings} 
            label="Settings" 
            path="/settings"
            active={location.pathname === '/settings'}
          />
          <MenuItem 
            icon={HelpCircle} 
            label="Help" 
            path="/help"
            active={location.pathname === '/help'}
          />
          <MenuItem 
            icon={Flag} 
            label="Send feedback" 
            path="/feedback"
            active={location.pathname === '/feedback'}
          />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;