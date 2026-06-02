import { useNavigate } from 'react-router';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  Waves,
  Shield,
  Clock,
  Star,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Users,
  Sparkles,
  Phone,
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  const { t, isRTL } = useLanguage();
  const navigate = useNavigate();

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  };

  const features = [
    {
      icon: Waves,
      title: isRTL ? 'مسابح فاخرة' : 'Luxury Pools',
      description: isRTL
        ? 'مسابح بتصميم عصري وفاخر لأفضل تجربة استجمام'
        : 'Pools with modern luxury design for the best relaxation experience',
    },
    {
      icon: Shield,
      title: isRTL ? 'أمان تام' : 'Full Security',
      description: isRTL
        ? 'نظام أمان متكامل لحماية خصوصيتك وأمانك'
        : 'Complete security system to protect your privacy and safety',
    },
    {
      icon: Clock,
      title: isRTL ? '24/7 خدمة' : '24/7 Service',
      description: isRTL
        ? 'خدمة على مدار الساعة لتلبية جميع احتياجاتك'
        : 'Round-the-clock service to meet all your needs',
    },
    {
      icon: Star,
      title: isRTL ? 'تجربة فريدة' : 'Unique Experience',
      description: isRTL
        ? 'تجربة لا تنسى مع أفضل المرافق والخدمات'
        : 'An unforgettable experience with the best facilities and services',
    },
  ];

  const services = [
    {
      icon: Calendar,
      title: isRTL ? 'حجز سهل' : 'Easy Booking',
      description: isRTL
        ? 'احجز موعدك بكل سهولة ويسر'
        : 'Book your appointment easily and conveniently',
    },
    {
      icon: Users,
      title: isRTL ? 'مناسب للعائلات' : 'Family Friendly',
      description: isRTL
        ? 'بيئة آمنة ومريحة للعائلات والأطفال'
        : 'A safe and comfortable environment for families and children',
    },
    {
      icon: Sparkles,
      title: isRTL ? 'خدمات متميزة' : 'Premium Services',
      description: isRTL
        ? 'خدمات عالية الجودة لضمان رضاكم'
        : 'High-quality services to ensure your satisfaction',
    },
  ];

  return (
    <div className="min-h-screen bg-white" dir={isRTL ? 'rtl' : 'ltr'}>
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#1e3a5f] to-[#2563eb]">
          {/* Animated circles */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full border border-white/10"
                style={{
                  width: 200 + i * 150,
                  height: 200 + i * 150,
                  left: `${10 + i * 15}%`,
                  top: `${20 + i * 10}%`,
                }}
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.1, 0.3, 0.1],
                }}
                transition={{
                  duration: 4 + i,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white/90 text-sm mb-6">
              <Star className="w-4 h-4 text-yellow-400" />
              <span>{isRTL ? 'تجربة استجمام فاخرة' : 'Luxury Relaxation Experience'}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              {t('heroTitle')}
            </h1>

            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10">
              {t('heroSubtitle')}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                onClick={() => navigate('/booking')}
                className="h-14 px-8 text-lg bg-white text-[#2563eb] hover:bg-white/90 rounded-full font-semibold shadow-xl"
              >
                {t('bookNow')}
                {isRTL ? (
                  <ArrowLeft className="w-5 h-5 mr-2" />
                ) : (
                  <ArrowRight className="w-5 h-5 ml-2" />
                )}
              </Button>
              <Button
                onClick={() => navigate('/gallery')}
                variant="outline"
                className="h-14 px-8 text-lg border-white/30 text-white hover:bg-white/10 rounded-full font-semibold"
              >
                {t('explore')}
              </Button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {[
              { value: '500+', label: isRTL ? 'حجز ناجح' : 'Successful Bookings' },
              { value: '1000+', label: isRTL ? 'عميل سعيد' : 'Happy Clients' },
              { value: '4.9', label: isRTL ? 'تقييم' : 'Rating' },
              { value: '24/7', label: isRTL ? 'دعم فني' : 'Support' },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center p-4 rounded-2xl bg-white/10 backdrop-blur-sm"
              >
                <div className="text-2xl sm:text-3xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-sm text-white/70 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {isRTL ? 'لماذا تختارنا؟' : 'Why Choose Us?'}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {isRTL
                ? 'نقدم لك أفضل الخدمات والمرافق لضمان تجربة لا تنسى'
                : 'We offer you the best services and facilities to ensure an unforgettable experience'}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="w-14 h-14 rounded-xl bg-[#2563eb]/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-7 h-7 text-[#2563eb]" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {isRTL ? 'خدماتنا' : 'Our Services'}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {isRTL
                ? 'مجموعة متكاملة من الخدمات لتلبية جميع احتياجاتكم'
                : 'A comprehensive set of services to meet all your needs'}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="group relative bg-gradient-to-br from-[#0f172a] to-[#1e3a5f] rounded-2xl p-8 text-white overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="absolute inset-0 bg-[#2563eb]/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-xl bg-white/10 flex items-center justify-center mb-6">
                    <service.icon className="w-8 h-8 text-[#60a5fa]" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#0f172a] to-[#1e3a5f]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              {isRTL ? 'مستعد للبدء؟' : 'Ready to Get Started?'}
            </h2>
            <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
              {isRTL
                ? 'احجز موعدك الآن واستمتع بأفضل تجربة استجمام'
                : 'Book your appointment now and enjoy the best relaxation experience'}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                onClick={() => navigate('/booking')}
                className="h-14 px-10 text-lg bg-white text-[#2563eb] hover:bg-white/90 rounded-full font-semibold shadow-xl"
              >
                <Calendar className="w-5 h-5 mr-2" />
                {t('bookNow')}
              </Button>
              <Button
                onClick={() => navigate('/contact')}
                variant="outline"
                className="h-14 px-10 text-lg border-white/30 text-white hover:bg-white/10 rounded-full font-semibold"
              >
                <Phone className="w-5 h-5 mr-2" />
                {t('contact')}
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
