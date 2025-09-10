import React, { useState, useRef } from 'react';
import { Upload, Video, Image, X, Eye } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Checkbox } from '../components/ui/checkbox';

const UploadPage = ({ sidebarOpen, user, onVideoUpload }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    visibility: 'public',
    category: '',
    tags: '',
    thumbnail: null,
    allowComments: true,
    allowRatings: true,
    monetization: false
  });
  
  const fileInputRef = useRef(null);
  const thumbnailInputRef = useRef(null);

  const categories = [
    'Education', 'Entertainment', 'Gaming', 'Music', 'News & Politics',
    'People & Blogs', 'Science & Technology', 'Sports', 'Travel & Events',
    'Film & Animation', 'Autos & Vehicles', 'Comedy', 'Pets & Animals'
  ];

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('video/')) {
      setSelectedFile(file);
      // Auto-generate title from filename
      const nameWithoutExt = file.name.replace(/\.[^/.]+$/, '');
      setFormData(prev => ({
        ...prev,
        title: prev.title || nameWithoutExt
      }));
    }
  };

  const handleThumbnailSelect = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setThumbnailFile(file);
      setFormData(prev => ({
        ...prev,
        thumbnail: URL.createObjectURL(file)
      }));
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    setUploadProgress(0);

    // Mock upload progress
    const progressInterval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 200);

    try {
      // Mock upload delay
      await new Promise(resolve => setTimeout(resolve, 3000));

      // Create mock video object
      const newVideo = {
        id: `video-${Date.now()}`,
        title: formData.title,
        description: formData.description,
        thumbnail: formData.thumbnail || 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=640&h=360&fit=crop',
        duration: '0:00', // Would be calculated from actual video
        views: '0',
        uploadDate: 'Just now',
        channel: {
          id: user.id,
          name: user.name,
          avatar: user.avatar,
          subscribers: '1K',
          verified: false
        },
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        likes: 0,
        dislikes: 0,
        comments: 0,
        visibility: formData.visibility,
        category: formData.category,
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(Boolean)
      };

      onVideoUpload(newVideo);
      
      // Reset form
      setSelectedFile(null);
      setThumbnailFile(null);
      setFormData({
        title: '',
        description: '',
        visibility: 'public',
        category: '',
        tags: '',
        thumbnail: null,
        allowComments: true,
        allowRatings: true,
        monetization: false
      });
      
      alert('Video uploaded successfully!');
      
    } catch (error) {
      alert('Upload failed. Please try again.');
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
      clearInterval(progressInterval);
    }
  };

  const mainContentClass = sidebarOpen 
    ? 'ml-64 transition-all duration-200' 
    : 'ml-16 transition-all duration-200';

  return (
    <div className={`${mainContentClass} p-6 max-w-6xl mx-auto`}>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Upload Video</h1>
        <p className="text-gray-600">Share your content with the world</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upload area */}
        <div className="lg:col-span-2 space-y-6">
          {/* File upload */}
          <Card>
            <CardHeader>
              <CardTitle>Select Video File</CardTitle>
            </CardHeader>
            <CardContent>
              {!selectedFile ? (
                <div
                  className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center cursor-pointer hover:border-gray-400 transition-colors"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Video className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Drag and drop video files to upload
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Your videos will be private until you publish them.
                  </p>
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    <Upload className="h-4 w-4 mr-2" />
                    Select Files
                  </Button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="video/*"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </div>
              ) : (
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <Video className="h-8 w-8 text-blue-600" />
                      <div>
                        <p className="font-medium">{selectedFile.name}</p>
                        <p className="text-sm text-gray-600">
                          {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedFile(null)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  {isUploading && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Uploading...</span>
                        <span>{Math.round(uploadProgress)}%</span>
                      </div>
                      <Progress value={uploadProgress} className="h-2" />
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Video details */}
          {selectedFile && (
            <Card>
              <CardHeader>
                <CardTitle>Video Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label htmlFor="title">Title *</Label>
                  <Input
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="Add a title that describes your video"
                    className="mt-1"
                    maxLength={100}
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    {formData.title.length}/100
                  </p>
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Tell viewers about your video"
                    className="mt-1 min-h-[120px]"
                    maxLength={5000}
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    {formData.description.length}/5000
                  </p>
                </div>

                <div>
                  <Label htmlFor="thumbnail">Thumbnail</Label>
                  <div className="mt-1 flex items-center space-x-4">
                    {formData.thumbnail ? (
                      <div className="relative">
                        <img
                          src={formData.thumbnail}
                          alt="Thumbnail"
                          className="w-32 h-18 object-cover rounded-lg"
                        />
                        <Button
                          variant="ghost"
                          size="sm"
                          className="absolute top-1 right-1 h-6 w-6 p-0 bg-black bg-opacity-50 hover:bg-opacity-70"
                          onClick={() => {
                            setThumbnailFile(null);
                            setFormData(prev => ({ ...prev, thumbnail: null }));
                          }}
                        >
                          <X className="h-3 w-3 text-white" />
                        </Button>
                      </div>
                    ) : (
                      <div
                        className="w-32 h-18 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center cursor-pointer hover:border-gray-400"
                        onClick={() => thumbnailInputRef.current?.click()}
                      >
                        <Image className="h-6 w-6 text-gray-400" />
                      </div>
                    )}
                    <Button
                      variant="outline"
                      onClick={() => thumbnailInputRef.current?.click()}
                    >
                      Upload thumbnail
                    </Button>
                    <input
                      ref={thumbnailInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleThumbnailSelect}
                      className="hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Select
                      value={formData.category}
                      onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="visibility">Visibility</Label>
                    <Select
                      value={formData.visibility}
                      onValueChange={(value) => setFormData(prev => ({ ...prev, visibility: value }))}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="public">Public</SelectItem>
                        <SelectItem value="unlisted">Unlisted</SelectItem>
                        <SelectItem value="private">Private</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="tags">Tags</Label>
                  <Input
                    id="tags"
                    name="tags"
                    value={formData.tags}
                    onChange={handleInputChange}
                    placeholder="Add tags separated by commas"
                    className="mt-1"
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    Tags help people find your video
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Preview */}
          {selectedFile && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Eye className="h-4 w-4 mr-2" />
                  Preview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
                    {formData.thumbnail ? (
                      <img
                        src={formData.thumbnail}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Video className="h-12 w-12 text-gray-400" />
                      </div>
                    )}
                  </div>
                  <h3 className="font-medium line-clamp-2">
                    {formData.title || 'Untitled Video'}
                  </h3>
                  <div className="text-sm text-gray-600">
                    <p>{user?.name}</p>
                    <p>0 views • Just now</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Settings */}
          {selectedFile && (
            <Card>
              <CardHeader>
                <CardTitle>Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="allowComments"
                    checked={formData.allowComments}
                    onCheckedChange={(checked) => 
                      setFormData(prev => ({ ...prev, allowComments: checked }))
                    }
                  />
                  <Label htmlFor="allowComments">Allow comments</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="allowRatings"
                    checked={formData.allowRatings}
                    onCheckedChange={(checked) => 
                      setFormData(prev => ({ ...prev, allowRatings: checked }))
                    }
                  />
                  <Label htmlFor="allowRatings">Allow ratings</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="monetization"
                    checked={formData.monetization}
                    onCheckedChange={(checked) => 
                      setFormData(prev => ({ ...prev, monetization: checked }))
                    }
                  />
                  <Label htmlFor="monetization">Enable monetization</Label>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Upload button */}
          {selectedFile && (
            <div className="space-y-3">
              <Button
                onClick={handleUpload}
                disabled={isUploading || !formData.title.trim()}
                className="w-full bg-blue-600 hover:bg-blue-700 h-12"
              >
                {isUploading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4 mr-2" />
                    Publish Video
                  </>
                )}
              </Button>
              
              <Button
                variant="outline"
                className="w-full"
                disabled={isUploading}
              >
                Save as Draft
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UploadPage;