import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { UserPlus, ArrowRight } from 'lucide-react';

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

export default function Register() {
  const { register } = useAuth();
  const { t, isRTL } = useLanguage();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    country: '',
    language: 'ar',
    ageConfirmed: false,
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (
      !formData.fullName.trim() ||
      !formData.username.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.password
    ) {
      setError(isRTL ? 'جميع الحقول مطلوبة' : 'All fields are required');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError(isRTL ? 'كلمات المرور غير متطابقة' : 'Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError(isRTL ? 'كلمة المرور يجب أن تكون 6 أحرف على الأقل' : 'Password must be at least 6 characters');
      return;
    }

    if (!formData.ageConfirmed) {
      setError(t('ageRequired'));
      return;
    }

    setLoading(true);

    const result = await register({
      fullName: formData.fullName,
      username: formData.username,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
      country: formData.country || undefined,
      language: formData.language,
    });

    setLoading(false);

    if (result.error) {
      setError(result.error);
    } else {
      navigate('/dashboard');
    }
  };

  const updateField = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-50 py-12 px-4">
      <div className="w-full max-w-lg">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-3">
            <div className="w-14 h-14 rounded-full bg-[#2563eb] flex items-center justify-center shadow-lg">
              <span className="text-white text-2xl font-bold">BH</span>
            </div>
          </Link>
          <h1 className="mt-4 text-2xl font-bold text-gray-900">{t('createAccount')}</h1>
          <p className="mt-1 text-gray-500">{t('registerSubtitle')}</p>
        </div>

        {/* Register Card */}
        <Card className="border-0 shadow-xl">
          <CardHeader className="pb-4">
            <CardTitle className="text-center text-lg">
              {t('registerButton')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div className="space-y-2">
                <Label htmlFor="fullName">{t('fullName')}</Label>
                <Input
                  id="fullName"
                  placeholder={t('fullName')}
                  value={formData.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  className="h-11"
                  dir="auto"
                />
              </div>

              {/* Username & Email Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="username">{t('username')}</Label>
                  <Input
                    id="username"
                    placeholder={t('username')}
                    value={formData.username}
                    onChange={(e) => updateField('username', e.target.value)}
                    className="h-11"
                    dir="auto"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">{t('email')}</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder={t('email')}
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    className="h-11"
                    dir="auto"
                  />
                </div>
              </div>

              {/* Phone & Country Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">{t('phone')}</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder={t('phone')}
                    value={formData.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    className="h-11"
                    dir="auto"
                  />
                </div>
                <div className="space-y-2">
                  <Label>{t('country')}</Label>
                  <Select
                    value={formData.country}
                    onValueChange={(value) => updateField('country', value)}
                  >
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder={t('selectCountry')} />
                    </SelectTrigger>
                    <SelectContent>
                      {countries.map((country) => (
                        <SelectItem key={country} value={country}>
                          {country}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Password & Confirm Password Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="password">{t('password')}</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder={t('password')}
                    value={formData.password}
                    onChange={(e) => updateField('password', e.target.value)}
                    className="h-11"
                    dir="auto"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">
                    {isRTL ? 'تأكيد كلمة المرور' : 'Confirm Password'}
                  </Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder={isRTL ? 'تأكيد كلمة المرور' : 'Confirm Password'}
                    value={formData.confirmPassword}
                    onChange={(e) => updateField('confirmPassword', e.target.value)}
                    className="h-11"
                    dir="auto"
                  />
                </div>
              </div>

              {/* Language Selection */}
              <div className="space-y-2">
                <Label>{isRTL ? 'اللغة المفضلة' : 'Preferred Language'}</Label>
                <Select
                  value={formData.language}
                  onValueChange={(value) => updateField('language', value)}
                >
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder={isRTL ? 'اختر اللغة' : 'Select Language'} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ar">
                      {isRTL ? 'العربية' : 'Arabic'}
                    </SelectItem>
                    <SelectItem value="en">
                      {isRTL ? 'الإنجليزية' : 'English'}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Age Verification */}
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-sm text-amber-800 mb-3">
                  {t('ageNotice')}
                </p>
                <div className="flex items-center space-x-2 space-x-reverse">
                  <Checkbox
                    id="ageConfirmed"
                    checked={formData.ageConfirmed}
                    onCheckedChange={(checked) =>
                      updateField('ageConfirmed', checked as boolean)
                    }
                  />
                  <Label
                    htmlFor="ageConfirmed"
                    className="text-sm text-amber-900 cursor-pointer"
                  >
                    {t('ageConfirm')}
                  </Label>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm">
                  {error}
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full h-11 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-medium"
                disabled={loading}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    {isRTL ? 'جاري التحميل...' : 'Loading...'}
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <UserPlus className="w-4 h-4" />
                    {t('registerButton')}
                  </span>
                )}
              </Button>
            </form>

            {/* Login Link */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-500">
                {t('alreadyHaveAccount')}{' '}
                <Link
                  to="/login"
                  className="text-[#2563eb] hover:underline font-medium inline-flex items-center gap-1"
                >
                  {t('loginButton')}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
