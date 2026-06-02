import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  ar: {
    translation: {
      // Navigation
      home: 'الرئيسية',
      about: 'من نحن',
      services: 'خدماتنا',
      booking: 'الحجز',
      gallery: 'معرض الصور',
      reviews: 'التقييمات',
      contact: 'اتصل بنا',
      login: 'تسجيل الدخول',
      register: 'إنشاء حساب',
      logout: 'تسجيل الخروج',
      dashboard: 'لوحة التحكم',
      profile: 'الملف الشخصي',
      settings: 'الإعدادات',
      followersGallery: 'صور متابعينا',

      // Hero
      heroTitle: 'استمتع بأفضل تجربة استرخاء',
      heroSubtitle: 'مسابح فاخرة بتصميم عصري لأجمل الأوقات',
      bookNow: 'احجز الآن',
      explore: 'استكشف المزيد',

      // Auth
      welcomeBack: 'مرحباً بعودتك',
      loginSubtitle: 'سجل الدخول للوصول إلى حسابك',
      registerSubtitle: 'أنشئ حساباً جديداً للبدء',
      username: 'اسم المستخدم',
      email: 'البريد الإلكتروني',
      phone: 'رقم الهاتف',
      password: 'كلمة المرور',
      fullName: 'الاسم الكامل',
      forgotPassword: 'نسيت كلمة المرور؟',
      dontHaveAccount: 'ليس لديك حساب؟',
      alreadyHaveAccount: 'لديك حساب بالفعل؟',
      createAccount: 'إنشاء حساب',
      loginButton: 'تسجيل الدخول',
      registerButton: 'إنشاء حساب',
      orContinueWith: 'أو تابع باستخدام',
      loginWithUsername: 'تسجيل الدخول باسم المستخدم',
      loginWithEmail: 'تسجيل الدخول بالبريد',
      loginWithPhone: 'تسجيل الدخول بالهاتف',

      // Country
      selectCountry: 'اختر الدولة',
      country: 'الدولة',

      // Age Verification
      ageNotice: 'يجب أن يكون الحجز من شخص يبلغ من العمر 18 عاماً أو أكثر.',
      ageConfirm: 'أؤكد أنني أبلغ 18 عاماً أو أكثر',
      ageRequired: 'يجب التأكيد على بلوغ 18 عاماً للمتابعة',

      // Booking
      bookingTitle: 'حجز جديد',
      selectResort: 'اختر المنتجع',
      selectBedroom: 'اختر غرفة النوم',
      selectGamesRoom: 'اختر غرفة الألعاب',
      selectDate: 'اختر التاريخ',
      startTime: 'وقت البدء',
      endTime: 'وقت الانتهاء',
      guestCount: 'عدد الضيوف',
      notes: 'ملاحظات',
      totalPrice: 'السعر الإجمالي',
      discount: 'الخصم',
      finalPrice: 'السعر النهائي',
      applyDiscount: 'تطبيق كود الخصم',
      discountCode: 'كود الخصم',
      submitBooking: 'تأكيد الحجز',
      bookingSuccess: 'تم إنشاء الحجز بنجاح!',
      myBookings: 'حجوزاتي',
      bookingStatus: 'حالة الحجز',
      bookingDate: 'تاريخ الحجز',
      pending: 'معلق',
      confirmed: 'مؤكد',
      cancelled: 'ملغى',
      completed: 'مكتمل',

      // Reviews
      writeReview: 'كتابة تقييم',
      yourRating: 'تقييمك',
      yourComment: 'تعليقك',
      submitReview: 'إرسال التقييم',
      reviewSubmitted: 'تم إرسال التقييم وهو بانتظار الموافقة',
      allReviews: 'جميع التقييمات',

      // Gallery
      uploadPhoto: 'رفع صورة',
      photoDescription: 'وصف الصورة',
      uploadToGallery: 'رفع إلى المعرض',
      awaitingApproval: 'بانتظار الموافقة',
      approved: 'تمت الموافقة',
      rejected: 'مرفوض',

      // Dashboard
      adminDashboard: 'لوحة تحكم الإدارة',
      managerDashboard: 'لوحة تحكم المدير',
      userDashboard: 'لوحة تحكم المستخدم',
      totalBookings: 'إجمالي الحجوزات',
      totalUsers: 'إجمالي المستخدمين',
      totalReviews: 'إجمالي التقييمات',
      recentBookings: 'أحدث الحجوزات',
      manageUsers: 'إدارة المستخدمين',
      manageBookings: 'إدارة الحجوزات',
      manageReviews: 'إدارة التقييمات',
      manageGallery: 'إدارة المعرض',
      manageManagers: 'إدارة المدراء',
      manageDiscounts: 'إدارة أكواد الخصم',
      siteSettings: 'إعدادات الموقع',
      securitySettings: 'إعدادات الأمان',

      // Actions
      save: 'حفظ',
      cancel: 'إلغاء',
      delete: 'حذف',
      edit: 'تعديل',
      view: 'عرض',
      approve: 'موافقة',
      reject: 'رفض',
      create: 'إنشاء',
      update: 'تحديث',
      search: 'بحث',
      filter: 'تصفية',
      close: 'إغلاق',
      confirm: 'تأكيد',
      back: 'رجوع',
      next: 'التالي',

      // Messages
      success: 'تم بنجاح',
      error: 'خطأ',
      warning: 'تحذير',
      info: 'معلومة',
      loading: 'جاري التحميل...',
      noData: 'لا توجد بيانات',
      areYouSure: 'هل أنت متأكد؟',
      actionCannotBeUndone: 'لا يمكن التراجع عن هذا الإجراء',

      // Footer
      rights: 'جميع الحقوق محفوظة',
      quickLinks: 'روابط سريعة',
      followUs: 'تابعنا',

      // Security
      enterSecurityCode: 'أدخل رمز الأمان',
      securityCode: 'رمز الأمان',
      verify: 'تحقق',
      codeRequired: 'الرمز مطلوب',
      invalidCode: 'رمز غير صحيح',
    },
  },
  en: {
    translation: {
      // Navigation
      home: 'Home',
      about: 'About',
      services: 'Services',
      booking: 'Booking',
      gallery: 'Gallery',
      reviews: 'Reviews',
      contact: 'Contact',
      login: 'Login',
      register: 'Register',
      logout: 'Logout',
      dashboard: 'Dashboard',
      profile: 'Profile',
      settings: 'Settings',
      followersGallery: "Followers' Photos",

      // Hero
      heroTitle: 'Enjoy the Best Relaxation Experience',
      heroSubtitle: 'Luxury pools with modern design for the best times',
      bookNow: 'Book Now',
      explore: 'Explore More',

      // Auth
      welcomeBack: 'Welcome Back',
      loginSubtitle: 'Login to access your account',
      registerSubtitle: 'Create a new account to get started',
      username: 'Username',
      email: 'Email',
      phone: 'Phone Number',
      password: 'Password',
      fullName: 'Full Name',
      forgotPassword: 'Forgot Password?',
      dontHaveAccount: "Don't have an account?",
      alreadyHaveAccount: 'Already have an account?',
      createAccount: 'Create Account',
      loginButton: 'Login',
      registerButton: 'Register',
      orContinueWith: 'Or continue with',
      loginWithUsername: 'Login with Username',
      loginWithEmail: 'Login with Email',
      loginWithPhone: 'Login with Phone',

      // Country
      selectCountry: 'Select Country',
      country: 'Country',

      // Age Verification
      ageNotice: 'Bookings must be made by a person aged 18 years or older.',
      ageConfirm: 'I confirm I am 18 years or older',
      ageRequired: 'You must confirm you are 18 years or older to continue',

      // Booking
      bookingTitle: 'New Booking',
      selectResort: 'Select Resort',
      selectBedroom: 'Select Bedroom',
      selectGamesRoom: 'Select Games Room',
      selectDate: 'Select Date',
      startTime: 'Start Time',
      endTime: 'End Time',
      guestCount: 'Guest Count',
      notes: 'Notes',
      totalPrice: 'Total Price',
      discount: 'Discount',
      finalPrice: 'Final Price',
      applyDiscount: 'Apply Discount Code',
      discountCode: 'Discount Code',
      submitBooking: 'Confirm Booking',
      bookingSuccess: 'Booking created successfully!',
      myBookings: 'My Bookings',
      bookingStatus: 'Booking Status',
      bookingDate: 'Booking Date',
      pending: 'Pending',
      confirmed: 'Confirmed',
      cancelled: 'Cancelled',
      completed: 'Completed',

      // Reviews
      writeReview: 'Write a Review',
      yourRating: 'Your Rating',
      yourComment: 'Your Comment',
      submitReview: 'Submit Review',
      reviewSubmitted: 'Review submitted and awaiting approval',
      allReviews: 'All Reviews',

      // Gallery
      uploadPhoto: 'Upload Photo',
      photoDescription: 'Photo Description',
      uploadToGallery: 'Upload to Gallery',
      awaitingApproval: 'Awaiting Approval',
      approved: 'Approved',
      rejected: 'Rejected',

      // Dashboard
      adminDashboard: 'Admin Dashboard',
      managerDashboard: 'Manager Dashboard',
      userDashboard: 'User Dashboard',
      totalBookings: 'Total Bookings',
      totalUsers: 'Total Users',
      totalReviews: 'Total Reviews',
      recentBookings: 'Recent Bookings',
      manageUsers: 'Manage Users',
      manageBookings: 'Manage Bookings',
      manageReviews: 'Manage Reviews',
      manageGallery: 'Manage Gallery',
      manageManagers: 'Manage Managers',
      manageDiscounts: 'Manage Discount Codes',
      siteSettings: 'Site Settings',
      securitySettings: 'Security Settings',

      // Actions
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      view: 'View',
      approve: 'Approve',
      reject: 'Reject',
      create: 'Create',
      update: 'Update',
      search: 'Search',
      filter: 'Filter',
      close: 'Close',
      confirm: 'Confirm',
      back: 'Back',
      next: 'Next',

      // Messages
      success: 'Success',
      error: 'Error',
      warning: 'Warning',
      info: 'Info',
      loading: 'Loading...',
      noData: 'No Data',
      areYouSure: 'Are you sure?',
      actionCannotBeUndone: 'This action cannot be undone',

      // Footer
      rights: 'All Rights Reserved',
      quickLinks: 'Quick Links',
      followUs: 'Follow Us',

      // Security
      enterSecurityCode: 'Enter Security Code',
      securityCode: 'Security Code',
      verify: 'Verify',
      codeRequired: 'Code is required',
      invalidCode: 'Invalid code',
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'ar',
  fallbackLng: 'ar',
  interpolation: {
    escapeValue: false,
  },
  react: {
    useSuspense: false,
  },
});

export default i18n;
