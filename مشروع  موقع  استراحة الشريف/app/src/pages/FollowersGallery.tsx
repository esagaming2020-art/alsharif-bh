import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/hooks/useLanguage';
import { supabase } from '@/lib/supabase';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Upload, Loader2, Image, User } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

interface GalleryPost {
  id: string;
  user_name: string;
  image_url: string;
  description: string | null;
  description_en: string | null;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
}

export default function FollowersGallery() {
  const { user, isAuthenticated } = useAuth();
  const { t, isRTL } = useLanguage();
  const [posts, setPosts] = useState<GalleryPost[]>([]);
  const [myPosts, setMyPosts] = useState<GalleryPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [description, setDescription] = useState('');
  const [descriptionEn, setDescriptionEn] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'my'>('all');

  useEffect(() => {
    if (isAuthenticated) {
      fetchPosts();
    }
  }, [isAuthenticated]);

  const fetchPosts = async () => {
    setLoading(true);
    // Fetch approved posts
    const { data: approved } = await supabase
      .from('gallery_posts')
      .select('*')
      .eq('status', 'approved')
      .order('created_at', { ascending: false });

    if (approved) setPosts(approved);

    // Fetch my posts
    if (user?.id) {
      const { data: mine } = await supabase
        .from('gallery_posts')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      if (mine) setMyPosts(mine);
    }

    setLoading(false);
  };

  const handleUpload = async () => {
    if (!file || !user) return;
    setUploading(true);

    const fileExt = file.name.split('.').pop();
    const fileName = `${user.id}/${Date.now()}.${fileExt}`;

    // Upload to Supabase Storage
    const { error: uploadError } = await supabase.storage
      .from('gallery')
      .upload(fileName, file);

    if (uploadError) {
      setUploading(false);
      return;
    }

    const { data: urlData } = supabase.storage.from('gallery').getPublicUrl(fileName);

    // Create gallery post record
    await supabase.from('gallery_posts').insert({
      user_id: user.id,
      user_name: user.full_name,
      image_url: urlData.publicUrl,
      description: description || null,
      description_en: descriptionEn || null,
      status: 'pending',
    } as any);

    setUploading(false);
    setUploadOpen(false);
    setDescription('');
    setDescriptionEn('');
    setFile(null);
    fetchPosts();
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return (
          <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
            {t('approved')}
          </span>
        );
      case 'pending':
        return (
          <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full">
            {t('awaitingApproval')}
          </span>
        );
      case 'rejected':
        return (
          <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full">
            {t('rejected')}
          </span>
        );
      default:
        return null;
    }
  };

  const displayPosts = activeTab === 'all' ? posts : myPosts;

  return (
    <div className="min-h-screen bg-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
                {t('followersGallery')}
              </h1>
              <p className="text-gray-600">
                {isRTL
                  ? 'شاركنا أجمل لحظاتك'
                  : 'Share your best moments with us'}
              </p>
            </div>
            <Dialog open={uploadOpen} onOpenChange={setUploadOpen}>
              <DialogTrigger asChild>
                <Button className="bg-[#2563eb]">
                  <Upload className="w-4 h-4 mr-2" />
                  {t('uploadPhoto')}
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>{t('uploadToGallery')}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {isRTL ? 'اختر صورة' : 'Choose Image'}
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setFile(e.target.files?.[0] || null)}
                      className="w-full text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {isRTL ? 'الوصف (عربي)' : 'Description (Arabic)'}
                    </label>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm min-h-[80px]"
                      dir="rtl"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {isRTL ? 'الوصف (إنجليزي)' : 'Description (English)'}
                    </label>
                    <textarea
                      value={descriptionEn}
                      onChange={(e) => setDescriptionEn(e.target.value)}
                      className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm min-h-[80px]"
                      dir="ltr"
                    />
                  </div>
                  <Button
                    onClick={handleUpload}
                    disabled={!file || uploading}
                    className="w-full bg-[#2563eb]"
                  >
                    {uploading ? (
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                      <Upload className="w-4 h-4 mr-2" />
                    )}
                    {t('uploadToGallery')}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-8">
            <Button
              variant={activeTab === 'all' ? 'default' : 'outline'}
              onClick={() => setActiveTab('all')}
              className={activeTab === 'all' ? 'bg-[#2563eb]' : ''}
              size="sm"
            >
              {isRTL ? 'الكل' : 'All'}
            </Button>
            <Button
              variant={activeTab === 'my' ? 'default' : 'outline'}
              onClick={() => setActiveTab('my')}
              className={activeTab === 'my' ? 'bg-[#2563eb]' : ''}
              size="sm"
            >
              {isRTL ? 'صوري' : 'My Photos'}
            </Button>
          </div>

          {/* Gallery Grid */}
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-[#2563eb]" />
            </div>
          ) : displayPosts.length === 0 ? (
            <div className="text-center py-20">
              <Image className="w-16 h-16 mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500 text-lg">
                {activeTab === 'all'
                  ? isRTL
                    ? 'لا توجد صور معتمدة حالياً'
                    : 'No approved photos yet'
                  : isRTL
                  ? 'لم تقم برفع أي صور'
                  : 'You have not uploaded any photos'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayPosts.map((post) => (
                <Card
                  key={post.id}
                  className="border-0 shadow-sm hover:shadow-md transition-all overflow-hidden cursor-pointer"
                  onClick={() => setSelectedImage(post.image_url)}
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={post.image_url}
                      alt="Gallery"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-[#2563eb]/10 flex items-center justify-center">
                          <User className="w-3.5 h-3.5 text-[#2563eb]" />
                        </div>
                        <span className="text-sm font-medium">{post.user_name}</span>
                      </div>
                      {activeTab === 'my' && getStatusBadge(post.status)}
                    </div>
                    {post.description && (
                      <p className="text-sm text-gray-500 line-clamp-2">
                        {isRTL ? post.description : post.description_en || post.description}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt="Full view"
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
          />
          <button
            className="absolute top-4 right-4 text-white/80 hover:text-white text-2xl"
            onClick={() => setSelectedImage(null)}
          >
            &times;
          </button>
        </div>
      )}

      <Footer />
    </div>
  );
}
