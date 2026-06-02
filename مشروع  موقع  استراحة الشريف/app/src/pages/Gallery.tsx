import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/hooks/useLanguage';
import { supabase } from '@/lib/supabase';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Image, Upload, Loader2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

interface GalleryItem {
  id: string;
  user_name: string;
  image_url: string;
  description: string | null;
  description_en: string | null;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
}

export default function Gallery() {
  const { isAuthenticated: _auth } = useAuth();
  void _auth;
  const { t, isRTL } = useLanguage();
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploadDescription, setUploadDescription] = useState('');
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('gallery_posts')
      .select('*')
      .eq('status', 'approved')
      .order('created_at', { ascending: false });
    setItems(data || []);
    setLoading(false);
  };

  const handleUpload = async () => {
    if (!uploadFile) return;
    setUploading(true);

    const fileExt = uploadFile.name.split('.').pop();
    const fileName = `${Date.now()}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from('gallery')
      .upload(fileName, uploadFile);

    if (uploadError) {
      setUploading(false);
      return;
    }

    const { data: urlData } = supabase.storage.from('gallery').getPublicUrl(fileName);

    await supabase.from('gallery_posts').insert({
      user_id: 'anonymous',
      user_name: 'Guest',
      image_url: urlData.publicUrl,
      description: uploadDescription,
      status: 'pending',
    } as any);

    setUploading(false);
    setUploadOpen(false);
    setUploadDescription('');
    setUploadFile(null);
  };

  return (
    <div className="min-h-screen bg-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
                {t('gallery')}
              </h1>
              <p className="text-gray-600">
                {isRTL
                  ? 'استعرض أجمل الصور من منتجعنا'
                  : 'Browse the best photos from our resort'}
              </p>
            </div>
            <Dialog open={uploadOpen} onOpenChange={setUploadOpen}>
              <DialogTrigger asChild>
                <Button className="bg-[#2563eb]">
                  <Upload className="w-4 h-4 mr-2" />
                  {t('uploadPhoto')}
                </Button>
              </DialogTrigger>
              <DialogContent>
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
                      onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {t('photoDescription')}
                    </label>
                    <textarea
                      value={uploadDescription}
                      onChange={(e) => setUploadDescription(e.target.value)}
                      className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm min-h-[100px]"
                      placeholder={isRTL ? 'أضف وصفاً للصورة...' : 'Add a description...'}
                    />
                  </div>
                  <Button
                    onClick={handleUpload}
                    disabled={!uploadFile || uploading}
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

          {/* Gallery Grid */}
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-[#2563eb]" />
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-20">
              <Image className="w-16 h-16 mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500 text-lg">
                {isRTL ? 'لا توجد صور حالياً' : 'No photos available yet'}
              </p>
              <p className="text-gray-400 text-sm mt-1">
                {isRTL
                  ? 'كن أول من يرفع صورة!'
                  : 'Be the first to upload a photo!'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer"
                  onClick={() => setSelectedImage(item.image_url)}
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={item.image_url}
                      alt="Gallery"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>
                  {item.description && (
                    <div className="p-4">
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {isRTL ? item.description : item.description_en || item.description}
                      </p>
                      <p className="text-xs text-gray-400 mt-2">
                        {item.user_name} - {new Date(item.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Image Lightbox */}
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
