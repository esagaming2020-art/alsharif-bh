import { Link } from 'react-router';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import { Home } from 'lucide-react';

export default function NotFound() {
  const { isRTL } = useLanguage();

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-gray-50"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="text-center">
        <div className="w-24 h-24 rounded-full bg-[#2563eb]/10 flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl font-bold text-[#2563eb]">404</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          {isRTL ? 'الصفحة غير موجودة' : 'Page Not Found'}
        </h1>
        <p className="text-gray-500 mb-6">
          {isRTL
            ? 'الصفحة التي تبحث عنها غير موجودة'
            : 'The page you are looking for does not exist'}
        </p>
        <Link to="/">
          <Button className="bg-[#2563eb]">
            <Home className="w-4 h-4 mr-2" />
            {isRTL ? 'العودة للرئيسية' : 'Back to Home'}
          </Button>
        </Link>
      </div>
    </div>
  );
}
