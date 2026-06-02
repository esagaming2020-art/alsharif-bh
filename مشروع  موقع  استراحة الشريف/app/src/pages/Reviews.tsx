import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/hooks/useLanguage';
import { supabase } from '@/lib/supabase';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Send, Loader2, User } from 'lucide-react';

interface Review {
  id: string;
  user_name: string;
  rating: number;
  comment: string;
  admin_reply: string | null;
  created_at: string;
}

export default function Reviews() {
  const { isAuthenticated } = useAuth();
  const { t, isRTL } = useLanguage();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [name, setName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('reviews')
      .select('*')
      .eq('status', 'approved')
      .order('created_at', { ascending: false });
    setReviews(data || []);
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rating || !comment.trim()) return;

    setSubmitting(true);

    await supabase.from('reviews').insert({
      user_id: isAuthenticated ? 'user' : 'anonymous',
      user_name: name.trim() || 'Anonymous',
      rating,
      comment: comment.trim(),
      status: 'pending',
    } as any);

    setSubmitting(false);
    setSubmitted(true);
    setRating(0);
    setComment('');
    setName('');
  };

  const averageRating = reviews.length > 0
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 0;

  return (
    <div className="min-h-screen bg-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
              {t('allReviews')}
            </h1>
            <p className="text-gray-600">
              {isRTL
                ? 'آراء وتقييمات عملائنا الكرام'
                : 'Opinions and reviews from our valued customers'}
            </p>

            {reviews.length > 0 && (
              <div className="mt-6 inline-flex items-center gap-4 bg-white rounded-2xl px-6 py-3 shadow-sm">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-5 h-5 ${
                        star <= Math.round(averageRating)
                          ? 'text-yellow-400 fill-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-lg font-bold text-gray-900">
                  {averageRating.toFixed(1)}
                </span>
                <span className="text-gray-500 text-sm">
                  ({reviews.length} {isRTL ? 'تقييم' : 'reviews'})
                </span>
              </div>
            )}
          </div>

          {/* Write Review Button */}
          {!showForm && !submitted && (
            <div className="text-center mb-10">
              <Button
                onClick={() => setShowForm(true)}
                className="bg-[#2563eb] h-12 px-8"
              >
                <Send className="w-4 h-4 mr-2" />
                {t('writeReview')}
              </Button>
            </div>
          )}

          {/* Review Form */}
          {showForm && !submitted && (
            <Card className="mb-10 border-0 shadow-lg max-w-2xl mx-auto">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">{t('writeReview')}</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  {!isAuthenticated && (
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        {isRTL ? 'الاسم (اختياري)' : 'Name (optional)'}
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={isRTL ? 'أدخل اسمك' : 'Enter your name'}
                        className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {t('yourRating')}
                    </label>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="focus:outline-none"
                        >
                          <Star
                            className={`w-8 h-8 transition-colors ${
                              star <= rating
                                ? 'text-yellow-400 fill-yellow-400'
                                : 'text-gray-300 hover:text-yellow-200'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {t('yourComment')}
                    </label>
                    <textarea
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder={isRTL ? 'شاركنا تجربتك...' : 'Share your experience...'}
                      className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm min-h-[120px]"
                      required
                    />
                  </div>

                  <div className="flex gap-3">
                    <Button
                      type="submit"
                      disabled={!rating || !comment.trim() || submitting}
                      className="bg-[#2563eb] flex-1"
                    >
                      {submitting ? (
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      ) : (
                        <Send className="w-4 h-4 mr-2" />
                      )}
                      {t('submitReview')}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setShowForm(false)}
                    >
                      {t('cancel')}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {/* Success Message */}
          {submitted && (
            <div className="text-center mb-10 p-6 bg-green-50 rounded-2xl max-w-2xl mx-auto">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
                <Star className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-green-800">
                {t('reviewSubmitted')}
              </h3>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => {
                  setSubmitted(false);
                  setShowForm(false);
                }}
              >
                {t('writeReview')}
              </Button>
            </div>
          )}

          {/* Reviews List */}
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-[#2563eb]" />
            </div>
          ) : reviews.length === 0 ? (
            <div className="text-center py-20">
              <Star className="w-16 h-16 mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500 text-lg">
                {isRTL ? 'لا توجد تقييمات حالياً' : 'No reviews yet'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {reviews.map((review) => (
                <Card key={review.id} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#2563eb]/10 flex items-center justify-center">
                          <User className="w-5 h-5 text-[#2563eb]" />
                        </div>
                        <div>
                          <p className="font-medium text-sm">{review.user_name}</p>
                          <p className="text-xs text-gray-400">
                            {new Date(review.created_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-4 h-4 ${
                              star <= review.rating
                                ? 'text-yellow-400 fill-yellow-400'
                                : 'text-gray-200'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {review.comment}
                    </p>
                    {review.admin_reply && (
                      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                        <p className="text-xs text-[#2563eb] font-medium mb-1">
                          {isRTL ? 'رد الإدارة' : 'Admin Reply'}
                        </p>
                        <p className="text-sm text-gray-700">{review.admin_reply}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
