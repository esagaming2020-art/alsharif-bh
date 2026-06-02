import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/hooks/useLanguage';
import { supabase } from '@/lib/supabase';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Calendar,
  Star,
  CheckCircle,
  XCircle,
  Clock3,
  Loader2,
  ArrowRight,
} from 'lucide-react';

interface Booking {
  id: string;
  booking_date: string;
  start_time: string;
  end_time: string;
  total_price: number;
  final_price: number;
  status: string;
  created_at: string;
}

interface Review {
  id: string;
  rating: number;
  comment: string;
  status: string;
  created_at: string;
}

export default function Dashboard() {
  const { user, isAuthenticated } = useAuth();
  const { t, isRTL } = useLanguage();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [stats, setStats] = useState({ bookings: 0, reviews: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    fetchData();
  }, [isAuthenticated, navigate]);

  const fetchData = async () => {
    setLoading(true);

    // Fetch user bookings
    const { data: bookingData } = await supabase
      .from('bookings')
      .select('*')
      .eq('user_id', user!.id)
      .order('created_at', { ascending: false })
      .limit(10);

    if (bookingData) {
      setBookings(bookingData);
      setStats((prev) => ({ ...prev, bookings: bookingData.length }));
    }

    // Fetch user reviews
    const { data: reviewData } = await supabase
      .from('reviews')
      .select('*')
      .eq('user_id', user!.id)
      .order('created_at', { ascending: false })
      .limit(10);

    if (reviewData) {
      setReviews(reviewData);
      setStats((prev) => ({ ...prev, reviews: reviewData.length }));
    }

    setLoading(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
      case 'approved':
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'cancelled':
      case 'rejected':
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return <Clock3 className="w-4 h-4 text-yellow-500" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return isRTL ? 'معلق' : 'Pending';
      case 'confirmed':
        return isRTL ? 'مؤكد' : 'Confirmed';
      case 'cancelled':
        return isRTL ? 'ملغى' : 'Cancelled';
      case 'completed':
        return isRTL ? 'مكتمل' : 'Completed';
      case 'approved':
        return isRTL ? 'معتمد' : 'Approved';
      case 'rejected':
        return isRTL ? 'مرفوض' : 'Rejected';
      default:
        return status;
    }
  };

  if (!isAuthenticated) return null;

  return (
    <div className="min-h-screen bg-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-1">
              {t('userDashboard')}
            </h1>
            <p className="text-gray-500">
              {isRTL
                ? `مرحباً ${user?.full_name}، إليك نظرة عامة على نشاطك`
                : `Welcome ${user?.full_name}, here is an overview of your activity`}
            </p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-[#2563eb]" />
            </div>
          ) : (
            <>
              {/* Stats Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                <Card className="border-0 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-500">{t('myBookings')}</p>
                        <p className="text-3xl font-bold text-gray-900 mt-1">
                          {stats.bookings}
                        </p>
                      </div>
                      <div className="w-12 h-12 rounded-xl bg-[#2563eb]/10 flex items-center justify-center">
                        <Calendar className="w-6 h-6 text-[#2563eb]" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-500">{t('allReviews')}</p>
                        <p className="text-3xl font-bold text-gray-900 mt-1">
                          {stats.reviews}
                        </p>
                      </div>
                      <div className="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center">
                        <Star className="w-6 h-6 text-yellow-600" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Bookings Table */}
              <Card className="border-0 shadow-sm mb-8">
                <CardHeader className="flex flex-row items-center justify-between pb-4">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#2563eb]" />
                    {t('myBookings')}
                  </CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate('/booking')}
                    className="text-[#2563eb]"
                  >
                    {isRTL ? 'حجز جديد' : 'New Booking'}
                    <ArrowRight className="w-4 h-4 mr-1" />
                  </Button>
                </CardHeader>
                <CardContent>
                  {bookings.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <Calendar className="w-10 h-10 mx-auto mb-2 text-gray-300" />
                      <p>{isRTL ? 'لا توجد حجوزات' : 'No bookings yet'}</p>
                      <Button
                        variant="link"
                        onClick={() => navigate('/booking')}
                        className="text-[#2563eb] mt-1"
                      >
                        {t('bookNow')}
                      </Button>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b text-sm text-gray-500">
                            <th className="text-left py-3 px-2">{t('bookingDate')}</th>
                            <th className="text-left py-3 px-2">{t('startTime')}</th>
                            <th className="text-left py-3 px-2">{t('endTime')}</th>
                            <th className="text-left py-3 px-2">{t('finalPrice')}</th>
                            <th className="text-left py-3 px-2">{t('bookingStatus')}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {bookings.map((booking) => (
                            <tr key={booking.id} className="border-b text-sm">
                              <td className="py-3 px-2">
                                {new Date(booking.booking_date).toLocaleDateString()}
                              </td>
                              <td className="py-3 px-2">{booking.start_time}</td>
                              <td className="py-3 px-2">{booking.end_time}</td>
                              <td className="py-3 px-2 font-medium">
                                {booking.final_price.toFixed(2)} BHD
                              </td>
                              <td className="py-3 px-2">
                                <div className="flex items-center gap-1">
                                  {getStatusIcon(booking.status)}
                                  <span>{getStatusText(booking.status)}</span>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Reviews Section */}
              <Card className="border-0 shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between pb-4">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-500" />
                    {t('allReviews')}
                  </CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate('/reviews')}
                    className="text-[#2563eb]"
                  >
                    {t('writeReview')}
                    <ArrowRight className="w-4 h-4 mr-1" />
                  </Button>
                </CardHeader>
                <CardContent>
                  {reviews.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <Star className="w-10 h-10 mx-auto mb-2 text-gray-300" />
                      <p>{isRTL ? 'لا توجد تقييمات' : 'No reviews yet'}</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {reviews.map((review) => (
                        <div
                          key={review.id}
                          className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg"
                        >
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`w-4 h-4 ${
                                  star <= review.rating
                                    ? 'text-yellow-400 fill-yellow-400'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm text-gray-700">{review.comment}</p>
                            <div className="flex items-center gap-2 mt-2">
                              {getStatusIcon(review.status)}
                              <span className="text-xs text-gray-500">
                                {getStatusText(review.status)}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
