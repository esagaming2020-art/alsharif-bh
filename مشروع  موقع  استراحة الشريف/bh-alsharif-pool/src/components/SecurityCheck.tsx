import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/hooks/useLanguage';
import { supabase } from '@/lib/supabase';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Shield, Lock } from 'lucide-react';

interface SecurityCheckProps {
  children: React.ReactNode;
}

export default function SecurityCheck({ children }: SecurityCheckProps) {
  const { isAdmin, isSuperAdmin } = useAuth();
  const { t, isRTL } = useLanguage();
  const navigate = useNavigate();
  const [verified, setVerified] = useState(false);
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [securitySettings, setSecuritySettings] = useState({
    security_code: '21484973',
    code_enabled: true,
  });

  useEffect(() => {
    // Only apply to admin/super_admin
    if (!isAdmin && !isSuperAdmin) {
      setVerified(true);
      return;
    }

    // Check if already verified in this session
    const sessionVerified = sessionStorage.getItem('security_verified');
    if (sessionVerified === 'true') {
      setVerified(true);
      return;
    }

    // Fetch security settings
    supabase
      .from('security_settings')
      .select('*')
      .single()
      .then((result: any) => {
        const sData = result.data;
        if (sData) {
          setSecuritySettings({
            security_code: sData.security_code,
            code_enabled: sData.code_enabled,
          });
          if (!sData.code_enabled) {
            setVerified(true);
          }
        }
      });
  }, [isAdmin, isSuperAdmin]);

  const handleVerify = () => {
    if (code === securitySettings.security_code) {
      sessionStorage.setItem('security_verified', 'true');
      setVerified(true);
      setError('');
    } else {
      setError(t('invalidCode'));
    }
  };

  // If not an admin, or already verified, or security disabled, show children
  if (verified || !isAdmin && !isSuperAdmin) {
    return <>{children}</>;
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f172a] via-[#1e3a5f] to-[#2563eb] p-4"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <Card className="w-full max-w-md border-0 shadow-2xl">
        <CardContent className="p-8">
          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-full bg-[#2563eb]/10 flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-[#2563eb]" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">
              {t('enterSecurityCode')}
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              {isRTL
                ? 'يرجى إدخال رمز الأمان للوصول إلى لوحة التحكم'
                : 'Please enter the security code to access the dashboard'}
            </p>
          </div>

          <div className="space-y-4">
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="password"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="21484973"
                maxLength={8}
                className="pl-10 h-12 text-center text-lg tracking-[0.5em] font-mono"
              />
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm text-center">
                {error}
              </div>
            )}

            <Button
              onClick={handleVerify}
              className="w-full h-12 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-medium"
            >
              {t('verify')}
            </Button>

            <Button
              variant="ghost"
              className="w-full"
              onClick={() => navigate('/')}
            >
              {t('cancel')}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
