import { Link } from 'react-router';
import { useLanguage } from '@/hooks/useLanguage';
import { Home, Calendar, Image, Star, Phone } from 'lucide-react';

export default function Footer() {
  const { t, isRTL } = useLanguage();

  const quickLinks = [
    { to: '/', label: t('home'), icon: Home },
    { to: '/booking', label: t('booking'), icon: Calendar },
    { to: '/gallery', label: t('gallery'), icon: Image },
    { to: '/reviews', label: t('reviews'), icon: Star },
    { to: '/contact', label: t('contact'), icon: Phone },
  ];

  return (
    <footer className="bg-gradient-to-b from-[#0f172a] to-[#1e293b] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#2563eb] flex items-center justify-center">
                <span className="text-white font-bold">BH</span>
              </div>
              <span className="text-xl font-bold">Alsharif Pool</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              {isRTL
                ? 'نقدم لك أفضل تجربة استجمام مع مسابح فاخرة وخدمات متميزة في بيئة مريحة وعصرية.'
                : 'We offer the best relaxation experience with luxury pools and premium services in a comfortable, modern environment.'}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#2563eb]">
              {t('quickLinks')}
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-gray-400 hover:text-white text-sm transition-colors flex items-center gap-2"
                  >
                    <link.icon className="w-4 h-4" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#2563eb]">
              {t('contact')}
            </h3>
            <div className="space-y-3 text-sm text-gray-400">
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#2563eb]" />
                +973 0000 0000
              </p>
              <p className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-[#2563eb]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                info@alsharifpool.com
              </p>
              <p className="flex items-start gap-2">
                    <svg className="w-4 h-4 text-[#2563eb] mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                <span>
                  {isRTL
                    ? 'المملكة العربية السعودية'
                    : 'Kingdom of Saudi Arabia'}
                </span>
              </p>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#2563eb]">
              {isRTL ? 'ساعات العمل' : 'Working Hours'}
            </h3>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex justify-between">
                <span>{isRTL ? 'السبت - الخميس' : 'Sat - Thu'}</span>
                <span>9:00 AM - 11:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>{isRTL ? 'الجمعة' : 'Friday'}</span>
                <span>2:00 PM - 11:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} BH Alsharif Pool. {t('rights')}.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-gray-500 text-sm">
                {isRTL ? 'صنع بإتقان' : 'Crafted with care'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
