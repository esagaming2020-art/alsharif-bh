import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/hooks/useLanguage';
import { supabase } from '@/lib/supabase';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Calendar,
  Users,
  Star,
  Image,
  Tag,
  Shield,
  UserPlus,
  Loader2,
  CheckCircle,
  XCircle,
  Trash2,
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

interface Booking {
  id: string;
  user_id: string;
  booking_date: string;
  start_time: string;
  final_price: number;
  status: string;
  created_at: string;
  users: { full_name: string; email: string } | null;
}

interface Review {
  id: string;
  user_name: string;
  rating: number;
  comment: string;
  status: string;
  created_at: string;
}

interface GalleryPost {
  id: string;
  user_name: string;
  image_url: string;
  description: string | null;
  status: string;
  created_at: string;
}

interface Manager {
  id: string;
  full_name: string;
  username: string;
  email: string;
  phone: string | null;
  is_active: boolean;
}

interface DiscountCode {
  id: string;
  code: string;
  type: string;
  value: number;
  expiry_date: string | null;
  is_active: boolean;
  usage_count: number;
}

export default function AdminDashboard() {
  const { user, isAuthenticated, isAdmin, isSuperAdmin } = useAuth();
  const { t, isRTL } = useLanguage();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('bookings');
  const [loading, setLoading] = useState(true);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [galleryPosts, setGalleryPosts] = useState<GalleryPost[]>([]);
  const [managers, setManagers] = useState<Manager[]>([]);
  const [discountCodes, setDiscountCodes] = useState<DiscountCode[]>([]);
  const [stats, setStats] = useState({
    totalBookings: 0,
    totalUsers: 0,
    totalReviews: 0,
    totalGallery: 0,
    pendingBookings: 0,
    pendingReviews: 0,
    pendingGallery: 0,
  });

  // Manager form
  const [managerForm, setManagerForm] = useState({
    fullName: '',
    username: '',
    email: '',
    phone: '',
    password: '',
  });
  const [managerDialogOpen, setManagerDialogOpen] = useState(false);

  // Discount form
  const [discountForm, setDiscountForm] = useState({
    code: '',
    type: 'percentage' as 'percentage' | 'fixed',
    value: 0,
    expiryDate: '',
    usageLimit: 0,
    maxUsers: 0,
  });
  const [discountDialogOpen, setDiscountDialogOpen] = useState(false);

  // Security code
  const [securityCode, setSecurityCode] = useState('');
  const [newSecurityCode, setNewSecurityCode] = useState('');
  const [securityEnabled, setSecurityEnabled] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    if (!isAdmin && !isSuperAdmin) {
      navigate('/dashboard');
      return;
    }
    fetchAllData();
  }, [isAuthenticated, isAdmin, isSuperAdmin, navigate]);

  const fetchAllData = async () => {
    setLoading(true);

    // Fetch bookings with user info
    const { data: bookingsData } = await supabase
      .from('bookings')
      .select('*, users(full_name, email)')
      .order('created_at', { ascending: false })
      .limit(50);
    if (bookingsData) setBookings(bookingsData as unknown as Booking[]);

    // Fetch reviews
    const { data: reviewsData } = await supabase
      .from('reviews')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50);
    if (reviewsData) setReviews(reviewsData);

    // Fetch gallery
    const { data: galleryData } = await supabase
      .from('gallery_posts')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50);
    if (galleryData) setGalleryPosts(galleryData);

    // Fetch managers
    const { data: managersData } = await supabase
      .from('users')
      .select('*')
      .eq('role', 'manager')
      .order('created_at', { ascending: false });
    if (managersData) setManagers(managersData);

    // Fetch discount codes
    const { data: discountsData } = await supabase
      .from('discount_codes')
      .select('*')
      .order('created_at', { ascending: false });
    if (discountsData) setDiscountCodes(discountsData);

    // Fetch stats
    const { count: bookingsCount } = await supabase.from('bookings').select('*', { count: 'exact', head: true });
    const { count: usersCount } = await supabase.from('users').select('*', { count: 'exact', head: true });
    const { count: reviewsCount } = await supabase.from('reviews').select('*', { count: 'exact', head: true });
    const { count: galleryCount } = await supabase.from('gallery_posts').select('*', { count: 'exact', head: true });
    const { count: pendingBookings } = await supabase.from('bookings').select('*', { count: 'exact', head: true }).eq('status', 'pending');
    const { count: pendingReviews } = await supabase.from('reviews').select('*', { count: 'exact', head: true }).eq('status', 'pending');
    const { count: pendingGallery } = await supabase.from('gallery_posts').select('*', { count: 'exact', head: true }).eq('status', 'pending');

    setStats({
      totalBookings: bookingsCount || 0,
      totalUsers: usersCount || 0,
      totalReviews: reviewsCount || 0,
      totalGallery: galleryCount || 0,
      pendingBookings: pendingBookings || 0,
      pendingReviews: pendingReviews || 0,
      pendingGallery: pendingGallery || 0,
    });

    // Fetch security settings
    const { data: securityData } = await supabase.from('security_settings').select('*').single();
    if (securityData) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const sd = securityData as any;
      setSecurityCode(sd.security_code);
      setSecurityEnabled(sd.code_enabled);
    }

    setLoading(false);
  };

  const updateBookingStatus = async (id: string, status: string) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await supabase.from('bookings').update({ status } as any).eq('id', id);
    fetchAllData();
  };

  const updateReviewStatus = async (id: string, status: string) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await supabase.from('reviews').update({ status } as any).eq('id', id);
    fetchAllData();
  };

  const updateGalleryStatus = async (id: string, status: string) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await supabase.from('gallery_posts').update({ status } as any).eq('id', id);
    fetchAllData();
  };

  const deleteBooking = async (id: string) => {
    if (!confirm(t('areYouSure'))) return;
    await supabase.from('bookings').delete().eq('id', id);
    fetchAllData();
  };

  const deleteReview = async (id: string) => {
    if (!confirm(t('areYouSure'))) return;
    await supabase.from('reviews').delete().eq('id', id);
    fetchAllData();
  };

  const deleteGalleryPost = async (id: string) => {
    if (!confirm(t('areYouSure'))) return;
    await supabase.from('gallery_posts').delete().eq('id', id);
    fetchAllData();
  };

  const createManager = async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await supabase.from('users').insert({
      full_name: managerForm.fullName,
      username: managerForm.username,
      email: managerForm.email,
      phone: managerForm.phone || null,
      password_hash: managerForm.password,
      role: 'manager',
      is_active: true,
    } as any);
    setManagerDialogOpen(false);
    setManagerForm({ fullName: '', username: '', email: '', phone: '', password: '' });
    fetchAllData();
  };

  const toggleManagerStatus = async (id: string, currentStatus: boolean) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await supabase.from('users').update({ is_active: !currentStatus } as any).eq('id', id);
    fetchAllData();
  };

  const createDiscountCode = async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await supabase.from('discount_codes').insert({
      code: discountForm.code,
      type: discountForm.type,
      value: discountForm.value,
      expiry_date: discountForm.expiryDate || null,
      usage_limit: discountForm.usageLimit || null,
      max_users: discountForm.maxUsers || null,
      is_active: true,
      created_by: user?.id,
    } as any);
    setDiscountDialogOpen(false);
    setDiscountForm({ code: '', type: 'percentage', value: 0, expiryDate: '', usageLimit: 0, maxUsers: 0 });
    fetchAllData();
  };

  const updateSecurityCode = async () => {
    if (!newSecurityCode.match(/^\d{8}$/)) {
      alert(isRTL ? 'الرمز يجب أن يكون 8 أرقام' : 'Code must be 8 digits');
      return;
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await supabase.from('security_settings').update({
      security_code: newSecurityCode,
      code_enabled: securityEnabled,
      updated_by: user?.id,
    } as any).eq('id', '1');
    setSecurityCode(newSecurityCode);
    setNewSecurityCode('');
    alert(isRTL ? 'تم تحديث الرمز بنجاح' : 'Code updated successfully');
  };

  const getStatusBadge = (status: string) => {
    const baseClass = 'px-2 py-0.5 rounded-full text-xs font-medium';
    switch (status) {
      case 'confirmed':
      case 'approved':
      case 'completed':
        return <span className={`${baseClass} bg-green-100 text-green-700`}>{isRTL ? 'مؤكد' : status}</span>;
      case 'pending':
        return <span className={`${baseClass} bg-yellow-100 text-yellow-700`}>{isRTL ? 'معلق' : status}</span>;
      case 'cancelled':
      case 'rejected':
        return <span className={`${baseClass} bg-red-100 text-red-700`}>{isRTL ? 'ملغى' : status}</span>;
      default:
        return <span className={`${baseClass} bg-gray-100 text-gray-700`}>{status}</span>;
    }
  };

  if (!isAuthenticated || (!isAdmin && !isSuperAdmin)) return null;

  return (
    <div className="min-h-screen bg-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-1">
              {isSuperAdmin ? t('adminDashboard') : t('managerDashboard')}
            </h1>
            <p className="text-gray-500">
              {isRTL ? 'إدارة الحجوزات والمستخدمين والتقييمات' : 'Manage bookings, users, and reviews'}
            </p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-[#2563eb]" />
            </div>
          ) : (
            <>
              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                <Card className="border-0 shadow-sm">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-gray-500">{t('totalBookings')}</p>
                        <p className="text-2xl font-bold">{stats.totalBookings}</p>
                      </div>
                      <Calendar className="w-8 h-8 text-[#2563eb]" />
                    </div>
                    {stats.pendingBookings > 0 && (
                      <p className="text-xs text-yellow-600 mt-2">
                        {stats.pendingBookings} {isRTL ? 'معلق' : 'pending'}
                      </p>
                    )}
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-sm">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-gray-500">{t('totalUsers')}</p>
                        <p className="text-2xl font-bold">{stats.totalUsers}</p>
                      </div>
                      <Users className="w-8 h-8 text-green-500" />
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-sm">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-gray-500">{t('totalReviews')}</p>
                        <p className="text-2xl font-bold">{stats.totalReviews}</p>
                      </div>
                      <Star className="w-8 h-8 text-yellow-500" />
                    </div>
                    {stats.pendingReviews > 0 && (
                      <p className="text-xs text-yellow-600 mt-2">
                        {stats.pendingReviews} {isRTL ? 'بانتظار الموافقة' : 'awaiting approval'}
                      </p>
                    )}
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-sm">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-gray-500">{t('manageGallery')}</p>
                        <p className="text-2xl font-bold">{stats.totalGallery}</p>
                      </div>
                      <Image className="w-8 h-8 text-purple-500" />
                    </div>
                    {stats.pendingGallery > 0 && (
                      <p className="text-xs text-yellow-600 mt-2">
                        {stats.pendingGallery} {isRTL ? 'بانتظار الموافقة' : 'awaiting approval'}
                      </p>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Tabs */}
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="mb-6 flex flex-wrap h-auto gap-1">
                  <TabsTrigger value="bookings" className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span className="hidden sm:inline">{t('manageBookings')}</span>
                  </TabsTrigger>
                  <TabsTrigger value="reviews" className="flex items-center gap-1">
                    <Star className="w-4 h-4" />
                    <span className="hidden sm:inline">{t('manageReviews')}</span>
                  </TabsTrigger>
                  <TabsTrigger value="gallery" className="flex items-center gap-1">
                    <Image className="w-4 h-4" />
                    <span className="hidden sm:inline">{t('manageGallery')}</span>
                  </TabsTrigger>
                  {isSuperAdmin && (
                    <TabsTrigger value="managers" className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span className="hidden sm:inline">{t('manageManagers')}</span>
                    </TabsTrigger>
                  )}
                  {isSuperAdmin && (
                    <TabsTrigger value="discounts" className="flex items-center gap-1">
                      <Tag className="w-4 h-4" />
                      <span className="hidden sm:inline">{t('manageDiscounts')}</span>
                    </TabsTrigger>
                  )}
                  {isSuperAdmin && (
                    <TabsTrigger value="security" className="flex items-center gap-1">
                      <Shield className="w-4 h-4" />
                      <span className="hidden sm:inline">{t('securitySettings')}</span>
                    </TabsTrigger>
                  )}
                </TabsList>

                {/* Bookings Tab */}
                <TabsContent value="bookings">
                  <Card className="border-0 shadow-sm">
                    <CardHeader>
                      <CardTitle className="text-lg">{t('manageBookings')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="border-b">
                              <th className="text-left py-3 px-2">{isRTL ? 'التاريخ' : 'Date'}</th>
                              <th className="text-left py-3 px-2">{isRTL ? 'العميل' : 'Customer'}</th>
                              <th className="text-left py-3 px-2">{t('finalPrice')}</th>
                              <th className="text-left py-3 px-2">{t('bookingStatus')}</th>
                              <th className="text-left py-3 px-2">{isRTL ? 'إجراءات' : 'Actions'}</th>
                            </tr>
                          </thead>
                          <tbody>
                            {bookings.map((booking) => (
                              <tr key={booking.id} className="border-b">
                                <td className="py-3 px-2 whitespace-nowrap">
                                  {new Date(booking.booking_date).toLocaleDateString()}
                                  <br />
                                  <span className="text-xs text-gray-400">
                                    {booking.start_time}
                                  </span>
                                </td>
                                <td className="py-3 px-2">
                                  {booking.users?.full_name || 'N/A'}
                                  <br />
                                  <span className="text-xs text-gray-400">
                                    {booking.users?.email}
                                  </span>
                                </td>
                                <td className="py-3 px-2 font-medium">
                                  {booking.final_price.toFixed(2)} BHD
                                </td>
                                <td className="py-3 px-2">{getStatusBadge(booking.status)}</td>
                                <td className="py-3 px-2">
                                  <div className="flex gap-1">
                                    {booking.status === 'pending' && (
                                      <>
                                        <Button
                                          size="icon"
                                          variant="ghost"
                                          className="h-8 w-8 text-green-600"
                                          onClick={() => updateBookingStatus(booking.id, 'confirmed')}
                                          title="Confirm"
                                        >
                                          <CheckCircle className="w-4 h-4" />
                                        </Button>
                                        <Button
                                          size="icon"
                                          variant="ghost"
                                          className="h-8 w-8 text-red-600"
                                          onClick={() => updateBookingStatus(booking.id, 'cancelled')}
                                          title="Cancel"
                                        >
                                          <XCircle className="w-4 h-4" />
                                        </Button>
                                      </>
                                    )}
                                    <Button
                                      size="icon"
                                      variant="ghost"
                                      className="h-8 w-8 text-red-600"
                                      onClick={() => deleteBooking(booking.id)}
                                      title="Delete"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </Button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Reviews Tab */}
                <TabsContent value="reviews">
                  <Card className="border-0 shadow-sm">
                    <CardHeader>
                      <CardTitle className="text-lg">{t('manageReviews')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {reviews.map((review) => (
                          <div key={review.id} className="p-4 bg-gray-50 rounded-lg">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <span className="font-medium text-sm">{review.user_name}</span>
                                  <div className="flex items-center gap-0.5">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                      <Star
                                        key={star}
                                        className={`w-3.5 h-3.5 ${
                                          star <= review.rating
                                            ? 'text-yellow-400 fill-yellow-400'
                                            : 'text-gray-300'
                                        }`}
                                      />
                                    ))}
                                  </div>
                                  {getStatusBadge(review.status)}
                                </div>
                                <p className="text-sm text-gray-600 mb-3">{review.comment}</p>
                                <div className="flex gap-1">
                                  {review.status === 'pending' && (
                                    <>
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-7 text-xs text-green-600 border-green-200"
                                        onClick={() => updateReviewStatus(review.id, 'approved')}
                                      >
                                        <CheckCircle className="w-3 h-3 mr-1" />
                                        {t('approve')}
                                      </Button>
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-7 text-xs text-red-600 border-red-200"
                                        onClick={() => updateReviewStatus(review.id, 'rejected')}
                                      >
                                        <XCircle className="w-3 h-3 mr-1" />
                                        {t('reject')}
                                      </Button>
                                    </>
                                  )}
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    className="h-7 text-xs text-red-600"
                                    onClick={() => deleteReview(review.id)}
                                  >
                                    <Trash2 className="w-3 h-3 mr-1" />
                                    {t('delete')}
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Gallery Tab */}
                <TabsContent value="gallery">
                  <Card className="border-0 shadow-sm">
                    <CardHeader>
                      <CardTitle className="text-lg">{t('manageGallery')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {galleryPosts.map((post) => (
                          <div key={post.id} className="bg-white rounded-lg overflow-hidden shadow-sm">
                            <div className="aspect-[4/3] overflow-hidden">
                              <img
                                src={post.image_url}
                                alt="Gallery"
                                className="w-full h-full object-cover"
                                loading="lazy"
                              />
                            </div>
                            <div className="p-3">
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium">{post.user_name}</span>
                                {getStatusBadge(post.status)}
                              </div>
                              <p className="text-xs text-gray-500 mb-3 line-clamp-2">
                                {post.description}
                              </p>
                              <div className="flex gap-1">
                                {post.status === 'pending' && (
                                  <>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      className="h-7 text-xs text-green-600"
                                      onClick={() => updateGalleryStatus(post.id, 'approved')}
                                    >
                                      <CheckCircle className="w-3 h-3 mr-1" />
                                      {t('approve')}
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      className="h-7 text-xs text-red-600"
                                      onClick={() => updateGalleryStatus(post.id, 'rejected')}
                                    >
                                      <XCircle className="w-3 h-3 mr-1" />
                                      {t('reject')}
                                    </Button>
                                  </>
                                )}
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="h-7 text-xs text-red-600"
                                  onClick={() => deleteGalleryPost(post.id)}
                                >
                                  <Trash2 className="w-3 h-3" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Managers Tab */}
                {isSuperAdmin && (
                  <TabsContent value="managers">
                    <Card className="border-0 shadow-sm">
                      <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-lg">{t('manageManagers')}</CardTitle>
                        <Dialog open={managerDialogOpen} onOpenChange={setManagerDialogOpen}>
                          <DialogTrigger asChild>
                            <Button size="sm" className="bg-[#2563eb]">
                              <UserPlus className="w-4 h-4 mr-1" />
                              {isRTL ? 'إضافة مدير' : 'Add Manager'}
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>{isRTL ? 'إضافة مدير جديد' : 'Add New Manager'}</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                              <Input
                                placeholder={t('fullName')}
                                value={managerForm.fullName}
                                onChange={(e) => setManagerForm({ ...managerForm, fullName: e.target.value })}
                              />
                              <Input
                                placeholder={t('username')}
                                value={managerForm.username}
                                onChange={(e) => setManagerForm({ ...managerForm, username: e.target.value })}
                              />
                              <Input
                                type="email"
                                placeholder={t('email')}
                                value={managerForm.email}
                                onChange={(e) => setManagerForm({ ...managerForm, email: e.target.value })}
                              />
                              <Input
                                placeholder={t('phone')}
                                value={managerForm.phone}
                                onChange={(e) => setManagerForm({ ...managerForm, phone: e.target.value })}
                              />
                              <Input
                                type="password"
                                placeholder={t('password')}
                                value={managerForm.password}
                                onChange={(e) => setManagerForm({ ...managerForm, password: e.target.value })}
                              />
                              <Button onClick={createManager} className="w-full bg-[#2563eb]">
                                {t('create')}
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </CardHeader>
                      <CardContent>
                        <div className="overflow-x-auto">
                          <table className="w-full text-sm">
                            <thead>
                              <tr className="border-b">
                                <th className="text-left py-3 px-2">{t('fullName')}</th>
                                <th className="text-left py-3 px-2">{t('username')}</th>
                                <th className="text-left py-3 px-2">{t('email')}</th>
                                <th className="text-left py-3 px-2">{t('phone')}</th>
                                <th className="text-left py-3 px-2">{isRTL ? 'الحالة' : 'Status'}</th>
                                <th className="text-left py-3 px-2">{isRTL ? 'إجراءات' : 'Actions'}</th>
                              </tr>
                            </thead>
                            <tbody>
                              {managers.map((manager) => (
                                <tr key={manager.id} className="border-b">
                                  <td className="py-3 px-2">{manager.full_name}</td>
                                  <td className="py-3 px-2">{manager.username}</td>
                                  <td className="py-3 px-2">{manager.email}</td>
                                  <td className="py-3 px-2">{manager.phone || '-'}</td>
                                  <td className="py-3 px-2">
                                    {manager.is_active ? (
                                      <span className="text-green-600 text-xs">{isRTL ? 'نشط' : 'Active'}</span>
                                    ) : (
                                      <span className="text-red-600 text-xs">{isRTL ? 'معطل' : 'Inactive'}</span>
                                    )}
                                  </td>
                                  <td className="py-3 px-2">
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      className="h-7 text-xs"
                                      onClick={() => toggleManagerStatus(manager.id, manager.is_active)}
                                    >
                                      {manager.is_active
                                        ? (isRTL ? 'تعطيل' : 'Disable')
                                        : (isRTL ? 'تفعيل' : 'Enable')}
                                    </Button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                )}

                {/* Discounts Tab */}
                {isSuperAdmin && (
                  <TabsContent value="discounts">
                    <Card className="border-0 shadow-sm">
                      <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-lg">{t('manageDiscounts')}</CardTitle>
                        <Dialog open={discountDialogOpen} onOpenChange={setDiscountDialogOpen}>
                          <DialogTrigger asChild>
                            <Button size="sm" className="bg-[#2563eb]">
                              <Tag className="w-4 h-4 mr-1" />
                              {isRTL ? 'إضافة كود' : 'Add Code'}
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>{isRTL ? 'إضافة كود خصم' : 'Add Discount Code'}</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                              <Input
                                placeholder={isRTL ? 'الكود' : 'Code'}
                                value={discountForm.code}
                                onChange={(e) => setDiscountForm({ ...discountForm, code: e.target.value })}
                              />
                              <select
                                value={discountForm.type}
                                onChange={(e) => setDiscountForm({ ...discountForm, type: e.target.value as 'percentage' | 'fixed' })}
                                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                              >
                                <option value="percentage">{isRTL ? 'نسبة %' : 'Percentage %'}</option>
                                <option value="fixed">{isRTL ? 'مبلغ ثابت' : 'Fixed Amount'}</option>
                              </select>
                              <Input
                                type="number"
                                placeholder={isRTL ? 'القيمة' : 'Value'}
                                value={discountForm.value}
                                onChange={(e) => setDiscountForm({ ...discountForm, value: parseFloat(e.target.value) || 0 })}
                              />
                              <Input
                                type="date"
                                placeholder={isRTL ? 'تاريخ الانتهاء' : 'Expiry Date'}
                                value={discountForm.expiryDate}
                                onChange={(e) => setDiscountForm({ ...discountForm, expiryDate: e.target.value })}
                              />
                              <Input
                                type="number"
                                placeholder={isRTL ? 'حد الاستخدام' : 'Usage Limit'}
                                value={discountForm.usageLimit}
                                onChange={(e) => setDiscountForm({ ...discountForm, usageLimit: parseInt(e.target.value) || 0 })}
                              />
                              <Input
                                type="number"
                                placeholder={isRTL ? 'الحد الأقصى للمستخدمين' : 'Max Users'}
                                value={discountForm.maxUsers}
                                onChange={(e) => setDiscountForm({ ...discountForm, maxUsers: parseInt(e.target.value) || 0 })}
                              />
                              <Button onClick={createDiscountCode} className="w-full bg-[#2563eb]">
                                {t('create')}
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </CardHeader>
                      <CardContent>
                        <div className="overflow-x-auto">
                          <table className="w-full text-sm">
                            <thead>
                              <tr className="border-b">
                                <th className="text-left py-3 px-2">{isRTL ? 'الكود' : 'Code'}</th>
                                <th className="text-left py-3 px-2">{isRTL ? 'النوع' : 'Type'}</th>
                                <th className="text-left py-3 px-2">{isRTL ? 'القيمة' : 'Value'}</th>
                                <th className="text-left py-3 px-2">{isRTL ? 'مرات الاستخدام' : 'Usage'}</th>
                                <th className="text-left py-3 px-2">{t('bookingStatus')}</th>
                              </tr>
                            </thead>
                            <tbody>
                              {discountCodes.map((code) => (
                                <tr key={code.id} className="border-b">
                                  <td className="py-3 px-2 font-mono">{code.code}</td>
                                  <td className="py-3 px-2">{code.type}</td>
                                  <td className="py-3 px-2">
                                    {code.type === 'percentage' ? `${code.value}%` : `${code.value} BHD`}
                                  </td>
                                  <td className="py-3 px-2">{code.usage_count}</td>
                                  <td className="py-3 px-2">
                                    {code.is_active ? (
                                      <span className="text-green-600 text-xs">{isRTL ? 'نشط' : 'Active'}</span>
                                    ) : (
                                      <span className="text-red-600 text-xs">{isRTL ? 'معطل' : 'Inactive'}</span>
                                    )}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                )}

                {/* Security Tab */}
                {isSuperAdmin && (
                  <TabsContent value="security">
                    <Card className="border-0 shadow-sm">
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Shield className="w-5 h-5 text-[#2563eb]" />
                          {t('securitySettings')}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-6 max-w-md">
                        <div>
                          <label className="block text-sm font-medium mb-2">
                            {isRTL ? 'رمز الأمان الحالي' : 'Current Security Code'}
                          </label>
                          <Input
                            value={securityCode}
                            readOnly
                            className="font-mono bg-gray-50"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">
                            {isRTL ? 'رمز الأمان الجديد (8 أرقام)' : 'New Security Code (8 digits)'}
                          </label>
                          <Input
                            type="password"
                            value={newSecurityCode}
                            onChange={(e) => setNewSecurityCode(e.target.value)}
                            placeholder="21484973"
                            maxLength={8}
                            className="font-mono"
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={securityEnabled}
                            onChange={(e) => setSecurityEnabled(e.target.checked)}
                            className="rounded"
                          />
                          <label className="text-sm">
                            {isRTL ? 'تفعيل رمز الأمان' : 'Enable Security Code'}
                          </label>
                        </div>
                        <Button onClick={updateSecurityCode} className="bg-[#2563eb]">
                          {t('save')}
                        </Button>
                      </CardContent>
                    </Card>
                  </TabsContent>
                )}
              </Tabs>
            </>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
