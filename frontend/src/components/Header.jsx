import React, { useState, useEffect } from 'react';
import { Search, Menu, Video, Bell, User } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { mockUser, mockSearchResults } from '../mockData';

const Header = ({ onToggleSidebar, onSearch, user = mockUser }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
  const [searchSuggestions, setSearchSuggestions] = useState([]);

  useEffect(() => {
    if (searchQuery.length > 0) {
      // Mock search suggestions
      const suggestions = mockSearchResults
        .filter(video => 
          video.title.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 5)
        .map(video => video.title);
      setSearchSuggestions(suggestions);
      setShowSearchSuggestions(true);
    } else {
      setShowSearchSuggestions(false);
    }
  }, [searchQuery]);

  const handleSearch = (query = searchQuery) => {
    if (query.trim()) {
      onSearch(query);
      setShowSearchSuggestions(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 px-4 py-2">
      <div className="flex items-center justify-between">
        {/* Left section */}
        <div className="flex items-center space-x-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={onToggleSidebar}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <Menu className="h-5 w-5" />
          </Button>
          
          <div className="flex items-center space-x-1">
            <div className="bg-red-600 text-white px-2 py-1 rounded text-sm font-bold">
              YouTube
            </div>
          </div>
        </div>

        {/* Center section - Search */}
        <div className="flex-1 max-w-2xl mx-4 relative">
          <div className="flex">
            <div className="relative flex-1">
              <Input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                onFocus={() => searchQuery && setShowSearchSuggestions(true)}
                className="pr-12 border-gray-300 rounded-l-full rounded-r-none border-r-0 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              
              {/* Search suggestions dropdown */}
              {showSearchSuggestions && searchSuggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg mt-1 z-50">
                  {searchSuggestions.map((suggestion, index) => (
                    <div
                      key={index}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center space-x-3"
                      onClick={() => handleSearch(suggestion)}
                    >
                      <Search className="h-4 w-4 text-gray-400" />
                      <span className="text-sm">{suggestion}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            <Button 
              onClick={() => handleSearch()}
              className="bg-gray-50 hover:bg-gray-100 border border-l-0 border-gray-300 rounded-r-full px-6 text-gray-600"
            >
              <Search className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Right section */}
        <div className="flex items-center space-x-2">
          <Button 
            variant="ghost" 
            size="sm"
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <Video className="h-5 w-5" />
          </Button>
          
          <Button 
            variant="ghost" 
            size="sm"
            className="p-2 hover:bg-gray-100 rounded-full relative"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
              3
            </span>
          </Button>
          
          <div className="flex items-center space-x-2 cursor-pointer hover:bg-gray-100 rounded-full p-1">
            <Avatar className="h-8 w-8">
              <AvatarImage src={user?.avatar} alt={user?.name || 'User'} />
              <AvatarFallback>
                <User className="h-4 w-4" />
              </AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;