import React, { createContext, useContext, useReducer } from 'react';
import { videoAPI } from '../services/api';

const VideoContext = createContext();

const initialState = {
  videos: [],
  currentVideo: null,
  searchResults: [],
  loading: false,
  error: null,
  searchQuery: '',
  filters: {
    category: 'All',
    sortBy: 'recent',
  },
};

const videoReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'SET_VIDEOS':
      return { ...state, videos: action.payload, loading: false };
    case 'ADD_VIDEO':
      return { ...state, videos: [action.payload, ...state.videos] };
    case 'UPDATE_VIDEO':
      return {
        ...state,
        videos: state.videos.map(video =>
          video.id === action.payload.id ? action.payload : video
        ),
        currentVideo: state.currentVideo?.id === action.payload.id 
          ? action.payload 
          : state.currentVideo,
      };
    case 'SET_CURRENT_VIDEO':
      return { ...state, currentVideo: action.payload };
    case 'SET_SEARCH_RESULTS':
      return { ...state, searchResults: action.payload, loading: false };
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload };
    case 'SET_FILTER':
      return { 
        ...state, 
        filters: { ...state.filters, [action.payload.key]: action.payload.value } 
      };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    default:
      return state;
  }
};

export const VideoProvider = ({ children }) => {
  const [state, dispatch] = useReducer(videoReducer, initialState);

  const fetchVideos = async (params = {}) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const videos = await videoAPI.getVideos(params);
      dispatch({ type: 'SET_VIDEOS', payload: videos });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
    }
  };

  const searchVideos = async (query) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'SET_SEARCH_QUERY', payload: query });
      const results = await videoAPI.searchVideos(query);
      dispatch({ type: 'SET_SEARCH_RESULTS', payload: results });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
    }
  };

  const getVideoById = async (id) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const video = await videoAPI.getVideoById(id);
      dispatch({ type: 'SET_CURRENT_VIDEO', payload: video });
      return video;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
    }
  };

  const uploadVideo = async (videoData) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const newVideo = await videoAPI.uploadVideo(videoData);
      dispatch({ type: 'ADD_VIDEO', payload: newVideo });
      return newVideo;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
      throw error;
    }
  };

  const likeVideo = async (videoId) => {
    try {
      const updatedVideo = await videoAPI.likeVideo(videoId);
      dispatch({ type: 'UPDATE_VIDEO', payload: updatedVideo });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
    }
  };

  const unlikeVideo = async (videoId) => {
    try {
      const updatedVideo = await videoAPI.unlikeVideo(videoId);
      dispatch({ type: 'UPDATE_VIDEO', payload: updatedVideo });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
    }
  };

  const setFilter = (key, value) => {
    dispatch({ type: 'SET_FILTER', payload: { key, value } });
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const value = {
    ...state,
    fetchVideos,
    searchVideos,
    getVideoById,
    uploadVideo,
    likeVideo,
    unlikeVideo,
    setFilter,
    clearError,
  };

  return (
    <VideoContext.Provider value={value}>
      {children}
    </VideoContext.Provider>
  );
};

export const useVideo = () => {
  const context = useContext(VideoContext);
  if (!context) {
    throw new Error('useVideo must be used within a VideoProvider');
  }
  return context;
};