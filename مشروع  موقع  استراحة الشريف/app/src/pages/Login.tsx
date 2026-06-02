import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LogIn, User, Mail, Phone, ArrowRight } from 'lucide-react';

export default function Login() {
  const { login } = useAuth();
  const { t, isRTL } = useLanguage();
  const navigate = useNavigate();
  const [loginMethod, setLoginMethod] = useState<'username' | 'email' | 'phone'>('username');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!identifier.trim() || !password.trim()) {
      setError(isRTL ? 'جميع الحقول مطلوبة' : 'All fields are required');
      setLoading(false);
      return;
    }

    const result = await login(identifier, password);
    setLoading(false);

    if (result.error) {
      setError(result.error);
    } else {
      navigate('/dashboard');
    }
  };

  const getPlaceholder = () => {
    switch (loginMethod) {
      case 'email':
        return t('email');
      case 'phone':
        return t('phone');
      default:
        return t('username');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-50 py-12 px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-3">
            <div className="w-14 h-14 rounded-full bg-[#2563eb] flex items-center justify-center shadow-lg">
              <span className="text-white text-2xl font-bold">BH</span>
            </div>
          </Link>
          <h1 className="mt-4 text-2xl font-bold text-gray-900">{t('welcomeBack')}</h1>
          <p className="mt-1 text-gray-500">{t('loginSubtitle')}</p>
        </div>

        {/* Login Card */}
        <Card className="border-0 shadow-xl">
          <CardHeader className="pb-4">
            <CardTitle className="text-center text-lg">
              {t('loginButton')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Login Method Tabs */}
              <Tabs
                value={loginMethod}
                onValueChange={(v) => {
                  setLoginMethod(v as 'username' | 'email' | 'phone');
                  setIdentifier('');
                }}
                className="w-full"
              >
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="username">
                    <User className="w-3.5 h-3.5 sm:mr-1" />
                    <span className="hidden sm:inline text-xs">{t('username')}</span>
                  </TabsTrigger>
                  <TabsTrigger value="email">
                    <Mail className="w-3.5 h-3.5 sm:mr-1" />
                    <span className="hidden sm:inline text-xs">{t('email')}</span>
                  </TabsTrigger>
                  <TabsTrigger value="phone">
                    <Phone className="w-3.5 h-3.5 sm:mr-1" />
                    <span className="hidden sm:inline text-xs">{t('phone')}</span>
                  </TabsTrigger>
                </TabsList>
              </Tabs>

              {/* Identifier Input */}
              <div className="space-y-2">
                <Label htmlFor="identifier">{getPlaceholder()}</Label>
                <Input
                  id="identifier"
                  type={loginMethod === 'email' ? 'email' : 'text'}
                  placeholder={getPlaceholder()}
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  className="h-11"
                  dir="auto"
                />
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">{t('password')}</Label>
                  <Link
                    to="/forgot-password"
                    className="text-xs text-[#2563eb] hover:underline"
                  >
                    {t('forgotPassword')}
                  </Link>
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder={t('password')}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11"
                  dir="auto"
                />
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
                    <LogIn className="w-4 h-4" />
                    {t('loginButton')}
                  </span>
                )}
              </Button>
            </form>

            {/* Register Link */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-500">
                {t('dontHaveAccount')}{' '}
                <Link
                  to="/register"
                  className="text-[#2563eb] hover:underline font-medium inline-flex items-center gap-1"
                >
                  {t('createAccount')}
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
