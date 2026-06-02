import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/hooks/useLanguage';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Calendar, Clock, Users, Tag, Check, AlertTriangle } from 'lucide-react';

interface Resort {
  id: string;
  name: string;
  name_en: string | null;
  base_price: number;
}

interface Bedroom {
  id: string;
  resort_id: string;
  name: string;
  name_en: string | null;
  price: number;
}

interface GamesRoom {
  id: string;
  resort_id: string;
  name: string;
  name_en: string | null;
  price: number;
}

export default function Booking() {
  const { user, isAuthenticated } = useAuth();
  const { t, isRTL } = useLanguage();
  const navigate = useNavigate();

  const [resorts, setResorts] = useState<Resort[]>([]);
  const [bedrooms, setBedrooms] = useState<Bedroom[]>([]);
  const [gamesRooms, setGamesRooms] = useState<GamesRoom[]>([]);
  const [selectedResort, setSelectedResort] = useState('');
  const [selectedBedroom, setSelectedBedroom] = useState('');
  const [selectedGamesRoom, setSelectedGamesRoom] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [guestCount, setGuestCount] = useState(1);
  const [discountCode, setDiscountCode] = useState('');
  const [notes, setNotes] = useState('');
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [totalPrice, setTotalPrice] = useState(0);
  const [finalPrice, setFinalPrice] = useState(0);
  const [discountAmount, setDiscountAmount] = useState(0);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    fetchResorts();
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    calculatePrice();
  }, [selectedResort, selectedBedroom, selectedGamesRoom]);

  const fetchResorts = async () => {
    const { data } = await supabase.from('resorts').select('*').eq('is_active', true);
    if (data) setResorts(data);
  };

  const fetchBedrooms = async (resortId: string) => {
    const { data } = await supabase.from('bedrooms').select('*').eq('resort_id', resortId).eq('is_active', true);
    setBedrooms(data || []);
  };

  const fetchGamesRooms = async (resortId: string) => {
    const { data } = await supabase.from('games_rooms').select('*').eq('resort_id', resortId).eq('is_active', true);
    setGamesRooms(data || []);
  };

  const handleResortChange = (resortId: string) => {
    setSelectedResort(resortId);
    setSelectedBedroom('');
    setSelectedGamesRoom('');
    fetchBedrooms(resortId);
    fetchGamesRooms(resortId);
  };

  const calculatePrice = () => {
    let price = 0;
    const resort = resorts.find((r) => r.id === selectedResort);
    if (resort) price += resort.base_price;
    const bedroom = bedrooms.find((b) => b.id === selectedBedroom);
    if (bedroom) price += bedroom.price;
    const gamesRoom = gamesRooms.find((g) => g.id === selectedGamesRoom);
    if (gamesRoom) price += gamesRoom.price;
    setTotalPrice(price);
    setFinalPrice(price - discountAmount);
  };

  const applyDiscount = async () => {
    if (!discountCode.trim()) return;
    const { data } = await supabase
      .from('discount_codes')
      .select('*')
      .eq('code', discountCode)
      .eq('is_active', true)
      .single();

    if (!data) {
      setError(isRTL ? 'كود الخصم غير صالح' : 'Invalid discount code');
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const dData = data as any;

    if (dData.expiry_date && new Date(dData.expiry_date) < new Date()) {
      setError(isRTL ? 'كود الخصم منتهي الصلاحية' : 'Discount code expired');
      return;
    }

    if (dData.usage_limit && dData.usage_count >= dData.usage_limit) {
      setError(isRTL ? 'تم استنفاذ استخدامات الكود' : 'Discount code usage limit reached');
      return;
    }

    let discount = 0;
    if (dData.type === 'percentage') {
      discount = (totalPrice * dData.value) / 100;
    } else {
      discount = dData.value;
    }

    setDiscountAmount(discount);
    setFinalPrice(totalPrice - discount);
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!selectedResort || !bookingDate || !startTime || !endTime) {
      setError(isRTL ? 'جميع الحقول المطلوبة يجب ملؤها' : 'All required fields must be filled');
      return;
    }

    if (!ageConfirmed) {
      setError(t('ageRequired'));
      return;
    }

    setLoading(true);

    const { error: bookingError } = await supabase.from('bookings').insert({
      user_id: user?.id,
      resort_id: selectedResort,
      bedroom_id: selectedBedroom || null,
      games_room_id: selectedGamesRoom || null,
      booking_date: bookingDate,
      start_time: startTime,
      end_time: endTime,
      guest_count: guestCount,
      total_price: totalPrice,
      discount_code: discountCode || null,
      discount_amount: discountAmount,
      final_price: finalPrice,
      notes: notes || null,
      status: 'pending',
      payment_status: 'pending',
    } as any);

    setLoading(false);

    if (bookingError) {
      setError(bookingError.message);
    } else {
      setSuccess(true);
      // Reset form
      setSelectedResort('');
      setSelectedBedroom('');
      setSelectedGamesRoom('');
      setBookingDate('');
      setStartTime('');
      setEndTime('');
      setGuestCount(1);
      setDiscountCode('');
      setNotes('');
      setAgeConfirmed(false);
      setTotalPrice(0);
      setFinalPrice(0);
      setDiscountAmount(0);
    }
  };

  if (!isAuthenticated) return null;

  return (
    <div className="min-h-screen bg-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
              {t('bookingTitle')}
            </h1>
            <p className="text-gray-600">
              {isRTL
                ? 'املأ النموذج أدناه لحجز موعدك'
                : 'Fill out the form below to book your appointment'}
            </p>
          </div>

          {success ? (
            <Card className="border-0 shadow-xl">
              <CardContent className="py-16 text-center">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                  <Check className="w-10 h-10 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  {t('bookingSuccess')}
                </h2>
                <p className="text-gray-600 mb-6">
                  {isRTL
                    ? 'تم إنشاء حجزك بنجاح وهو بانتظار التأكيد'
                    : 'Your booking has been created successfully and is awaiting confirmation'}
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button onClick={() => setSuccess(false)} className="bg-[#2563eb]">
                    {isRTL ? 'حجز جديد' : 'New Booking'}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => navigate('/dashboard')}
                  >
                    {t('dashboard')}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <form onSubmit={handleSubmit}>
              <Card className="border-0 shadow-xl">
                <CardContent className="p-6 sm:p-8 space-y-6">
                  {/* Resort Selection */}
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#2563eb]" />
                      {t('selectResort')}
                    </Label>
                    <select
                      value={selectedResort}
                      onChange={(e) => handleResortChange(e.target.value)}
                      className="w-full h-11 rounded-md border border-input bg-background px-3 text-sm"
                    >
                      <option value="">
                        {isRTL ? 'اختر المنتجع' : 'Select a resort'}
                      </option>
                      {resorts.map((resort) => (
                        <option key={resort.id} value={resort.id}>
                          {isRTL ? resort.name : resort.name_en || resort.name} - {resort.base_price} BHD
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Bedroom & Games Room */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>{t('selectBedroom')}</Label>
                      <select
                        value={selectedBedroom}
                        onChange={(e) => setSelectedBedroom(e.target.value)}
                        className="w-full h-11 rounded-md border border-input bg-background px-3 text-sm"
                        disabled={!selectedResort}
                      >
                        <option value="">
                          {isRTL ? 'اختر غرفة النوم (اختياري)' : 'Select bedroom (optional)'}
                        </option>
                        {bedrooms.map((bedroom) => (
                          <option key={bedroom.id} value={bedroom.id}>
                            {isRTL ? bedroom.name : bedroom.name_en || bedroom.name} - {bedroom.price} BHD
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label>{t('selectGamesRoom')}</Label>
                      <select
                        value={selectedGamesRoom}
                        onChange={(e) => setSelectedGamesRoom(e.target.value)}
                        className="w-full h-11 rounded-md border border-input bg-background px-3 text-sm"
                        disabled={!selectedResort}
                      >
                        <option value="">
                          {isRTL ? 'اختر غرفة الألعاب (اختياري)' : 'Select games room (optional)'}
                        </option>
                        {gamesRooms.map((room) => (
                          <option key={room.id} value={room.id}>
                            {isRTL ? room.name : room.name_en || room.name} - {room.price} BHD
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Date & Time */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-[#2563eb]" />
                        {t('selectDate')}
                      </Label>
                      <Input
                        type="date"
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        className="h-11"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#2563eb]" />
                        {t('startTime')}
                      </Label>
                      <Input
                        type="time"
                        value={startTime}
                        onChange={(e) => setStartTime(e.target.value)}
                        className="h-11"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#2563eb]" />
                        {t('endTime')}
                      </Label>
                      <Input
                        type="time"
                        value={endTime}
                        onChange={(e) => setEndTime(e.target.value)}
                        className="h-11"
                      />
                    </div>
                  </div>

                  {/* Guest Count & Notes */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-[#2563eb]" />
                        {t('guestCount')}
                      </Label>
                      <Input
                        type="number"
                        min={1}
                        max={20}
                        value={guestCount}
                        onChange={(e) => setGuestCount(parseInt(e.target.value) || 1)}
                        className="h-11"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>{t('notes')}</Label>
                      <Input
                        placeholder={isRTL ? 'أي ملاحظات خاصة...' : 'Any special notes...'}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="h-11"
                      />
                    </div>
                  </div>

                  {/* Discount Code */}
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <Tag className="w-4 h-4 text-[#2563eb]" />
                      {t('discountCode')}
                    </Label>
                    <div className="flex gap-2">
                      <Input
                        placeholder={isRTL ? 'أدخل كود الخصم' : 'Enter discount code'}
                        value={discountCode}
                        onChange={(e) => setDiscountCode(e.target.value)}
                        className="h-11 flex-1"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        onClick={applyDiscount}
                        className="h-11 px-6"
                      >
                        {t('applyDiscount')}
                      </Button>
                    </div>
                  </div>

                  {/* Price Summary */}
                  {totalPrice > 0 && (
                    <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">{t('totalPrice')}</span>
                        <span className="font-medium">{totalPrice.toFixed(2)} BHD</span>
                      </div>
                      {discountAmount > 0 && (
                        <div className="flex justify-between text-sm text-green-600">
                          <span>{t('discount')}</span>
                          <span className="font-medium">-{discountAmount.toFixed(2)} BHD</span>
                        </div>
                      )}
                      <div className="flex justify-between text-lg font-bold border-t pt-2">
                        <span>{t('finalPrice')}</span>
                        <span className="text-[#2563eb]">{finalPrice.toFixed(2)} BHD</span>
                      </div>
                    </div>
                  )}

                  {/* Age Verification */}
                  <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-amber-800 mb-2">{t('ageNotice')}</p>
                      <div className="flex items-center gap-2">
                        <Checkbox
                          id="ageConfirm"
                          checked={ageConfirmed}
                          onCheckedChange={(checked) => setAgeConfirmed(checked as boolean)}
                        />
                        <Label htmlFor="ageConfirm" className="text-sm text-amber-900 cursor-pointer">
                          {t('ageConfirm')}
                        </Label>
                      </div>
                    </div>
                  </div>

                  {/* Error */}
                  {error && (
                    <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm">
                      {error}
                    </div>
                  )}

                  {/* Submit */}
                  <Button
                    type="submit"
                    className="w-full h-12 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-medium text-lg"
                    disabled={loading}
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        {isRTL ? 'جاري الحفظ...' : 'Saving...'}
                      </span>
                    ) : (
                      t('submitBooking')
                    )}
                  </Button>
                </CardContent>
              </Card>
            </form>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
