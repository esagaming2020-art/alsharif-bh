import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/hooks/useLanguage';
import { supabase } from '@/lib/supabase';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Globe, Lock, Loader2, Check } from 'lucide-react';

const countries = [
  'Saudi Arabia',
  'UAE',
  'Kuwait',
  'Qatar',
  'Bahrain',
  'Oman',
  'Egypt',
  'Jordan',
  'Iraq',
  'Other',
];

export default function SettingsPage() {
  const { user, isAuthenticated } = useAuth();
  const { t, isRTL, i18n } = useLanguage();
  const navigate = useNavigate();

  const [profileData, setProfileData] = useState({
    fullName: '',
    username: '',
    email: '',
    phone: '',
    country: '',
    language: 'ar' as 'ar' | 'en',
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    if (user) {
      setProfileData({
        fullName: user.full_name || '',
        username: user.username || '',
        email: user.email || '',
        phone: user.phone || '',
        country: user.country || '',
        language: (user.language as 'ar' | 'en') || 'ar',
      });
    }
  }, [isAuthenticated, user, navigate]);

  const handleProfileSave = async () => {
    if (!user) return;
    setSaving(true);
    setSaved(false);

    const { error } = await supabase
      .from('users')
      .update({
        full_name: profileData.fullName,
        username: profileData.username,
        email: profileData.email,
        phone: profileData.phone || null,
        country: profileData.country || null,
        language: profileData.language,
      } as any)
      .eq('id', user!.id);

    setSaving(false);

    if (!error) {
      setSaved(true);
      i18n.changeLanguage(profileData.language);
      const updatedUser = { ...user, language: profileData.language };
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  const handlePasswordChange = async () => {
    setPasswordError('');
    setPasswordSuccess(false);

    if (!passwordData.newPassword || passwordData.newPassword.length < 6) {
      setPasswordError(isRTL ? 'كلمة المرور يجب أن تكون 6 أحرف على الأقل' : 'Password must be at least 6 characters');
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordError(isRTL ? 'كلمات المرور غير متطابقة' : 'Passwords do not match');
      return;
    }

    setPasswordSaving(true);

    const { error } = await supabase
      .from('users')
      .update({ password_hash: passwordData.newPassword } as any)
      .eq('id', user!.id);

    setPasswordSaving(false);

    if (error) {
      setPasswordError(error.message);
    } else {
      setPasswordSuccess(true);
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    }
  };

  if (!isAuthenticated) return null;

  return (
    <div className="min-h-screen bg-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">{t('settings')}</h1>

          {/* Profile Settings */}
          <Card className="border-0 shadow-lg mb-6">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Globe className="w-5 h-5 text-[#2563eb]" />
                {isRTL ? 'إعدادات الملف الشخصي' : 'Profile Settings'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>{t('fullName')}</Label>
                  <Input
                    value={profileData.fullName}
                    onChange={(e) => setProfileData({ ...profileData, fullName: e.target.value })}
                    dir="auto"
                  />
                </div>
                <div className="space-y-2">
                  <Label>{t('username')}</Label>
                  <Input
                    value={profileData.username}
                    onChange={(e) => setProfileData({ ...profileData, username: e.target.value })}
                    dir="auto"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>{t('email')}</Label>
                  <Input
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                    dir="auto"
                  />
                </div>
                <div className="space-y-2">
                  <Label>{t('phone')}</Label>
                  <Input
                    value={profileData.phone}
                    onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                    dir="auto"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>{t('country')}</Label>
                  <Select
                    value={profileData.country}
                    onValueChange={(value) => setProfileData({ ...profileData, country: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={t('selectCountry')} />
                    </SelectTrigger>
                    <SelectContent>
                      {countries.map((country) => (
                        <SelectItem key={country} value={country}>{country}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>{isRTL ? 'اللغة' : 'Language'}</Label>
                  <Select
                    value={profileData.language}
                    onValueChange={(value: 'ar' | 'en') => setProfileData({ ...profileData, language: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ar">{isRTL ? 'العربية' : 'Arabic'}</SelectItem>
                      <SelectItem value="en">{isRTL ? 'الإنجليزية' : 'English'}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="pt-2">
                {saved && (
                  <div className="flex items-center gap-2 text-green-600 text-sm mb-3">
                    <Check className="w-4 h-4" />
                    {isRTL ? 'تم الحفظ بنجاح' : 'Saved successfully'}
                  </div>
                )}
                <Button
                  onClick={handleProfileSave}
                  disabled={saving}
                  className="bg-[#2563eb]"
                >
                  {saving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                  {t('save')}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Password Settings */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Lock className="w-5 h-5 text-[#2563eb]" />
                {isRTL ? 'تغيير كلمة المرور' : 'Change Password'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-2">
                <Label>{t('password')} {isRTL ? 'الجديدة' : 'New'}</Label>
                <Input
                  type="password"
                  value={passwordData.newPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                  placeholder={isRTL ? 'أدخل كلمة المرور الجديدة' : 'Enter new password'}
                />
              </div>

              <div className="space-y-2">
                <Label>{isRTL ? 'تأكيد كلمة المرور' : 'Confirm Password'}</Label>
                <Input
                  type="password"
                  value={passwordData.confirmPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                  placeholder={isRTL ? 'أكد كلمة المرور' : 'Confirm password'}
                />
              </div>

              {passwordError && (
                <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm">
                  {passwordError}
                </div>
              )}

              {passwordSuccess && (
                <div className="flex items-center gap-2 text-green-600 text-sm">
                  <Check className="w-4 h-4" />
                  {isRTL ? 'تم تغيير كلمة المرور بنجاح' : 'Password changed successfully'}
                </div>
              )}

              <Button
                onClick={handlePasswordChange}
                disabled={passwordSaving}
                className="bg-[#2563eb]"
              >
                {passwordSaving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                {isRTL ? 'تحديث كلمة المرور' : 'Update Password'}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
}
