import { useState } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Phone, Mail, MapPin, Clock, Send, Loader2, Check } from 'lucide-react';

export default function Contact() {
  const { isRTL } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);

    // Simulate sending
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setSending(false);
    setSent(true);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: isRTL ? 'الهاتف' : 'Phone',
      value: '+973 0000 0000',
      color: 'text-green-600',
      bg: 'bg-green-50',
    },
    {
      icon: Mail,
      title: isRTL ? 'البريد الإلكتروني' : 'Email',
      value: 'info@alsharifpool.com',
      color: 'text-[#2563eb]',
      bg: 'bg-blue-50',
    },
    {
      icon: MapPin,
      title: isRTL ? 'الموقع' : 'Location',
      value: isRTL ? 'المملكة العربية السعودية' : 'Kingdom of Saudi Arabia',
      color: 'text-red-600',
      bg: 'bg-red-50',
    },
    {
      icon: Clock,
      title: isRTL ? 'ساعات العمل' : 'Working Hours',
      value: '9:00 AM - 11:00 PM',
      color: 'text-purple-600',
      bg: 'bg-purple-50',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
              {isRTL ? 'اتصل بنا' : 'Contact Us'}
            </h1>
            <p className="text-gray-600 max-w-xl mx-auto">
              {isRTL
                ? 'نحن هنا لمساعدتك. تواصل معنا عبر أي من القنوات التالية'
                : 'We are here to help. Reach out to us through any of the following channels'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6 sm:p-8">
                  {sent ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                        <Check className="w-8 h-8 text-green-600" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {isRTL ? 'تم الإرسال بنجاح!' : 'Sent Successfully!'}
                      </h3>
                      <p className="text-gray-600">
                        {isRTL
                          ? 'شكراً لتواصلك معنا، سنرد عليك في أقرب وقت'
                          : 'Thank you for reaching out, we will get back to you soon'}
                      </p>
                      <Button
                        className="mt-6 bg-[#2563eb]"
                        onClick={() => setSent(false)}
                      >
                        {isRTL ? 'إرسال رسالة جديدة' : 'Send New Message'}
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <h3 className="text-lg font-semibold mb-4">
                        {isRTL ? 'أرسل لنا رسالة' : 'Send us a Message'}
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">
                            {isRTL ? 'الاسم' : 'Name'}
                          </label>
                          <Input
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            dir="auto"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">
                            {isRTL ? 'البريد الإلكتروني' : 'Email'}
                          </label>
                          <Input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            dir="auto"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium">
                          {isRTL ? 'الهاتف' : 'Phone'}
                        </label>
                        <Input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          dir="auto"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium">
                          {isRTL ? 'الرسالة' : 'Message'}
                        </label>
                        <textarea
                          required
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm min-h-[150px]"
                          dir="auto"
                        />
                      </div>

                      <Button
                        type="submit"
                        className="bg-[#2563eb] h-11"
                        disabled={sending}
                      >
                        {sending ? (
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        ) : (
                          <Send className="w-4 h-4 mr-2" />
                        )}
                        {isRTL ? 'إرسال' : 'Send'}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <Card key={index} className="border-0 shadow-sm">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center flex-shrink-0`}>
                      <item.icon className={`w-6 h-6 ${item.color}`} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">{item.title}</p>
                      <p className="font-medium text-sm">{item.value}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Map Placeholder */}
              <Card className="border-0 shadow-sm overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-[#0f172a] to-[#1e3a5f] flex items-center justify-center">
                  <div className="text-center text-white">
                    <MapPin className="w-8 h-8 mx-auto mb-2 opacity-60" />
                    <p className="text-sm opacity-60">
                      {isRTL ? 'الموقع على الخريطة' : 'Location on Map'}
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
