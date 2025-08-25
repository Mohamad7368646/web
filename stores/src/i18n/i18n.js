import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

// Translation resources
const resources = {
  en: {
    translation: {
      // Navigation
      home: "Home",
      products: "Products",
      categories: "Categories",
      about: "About",
      contact: "Contact",
      
      // Header
      searchPlaceholder: "Search products...",
      signIn: "Sign In",
      signUp: "Sign Up",
      wishlist: "Wishlist",
      profile: "Profile",
      orders: "Orders",
      settings: "Settings",
      logout: "Log out",
      
      // Homepage
      newCollection: "New Collection 2025",
      discoverStyle: "Discover Your Perfect Style",
      exploreCollection: "Explore our curated collection of premium products designed for the modern lifestyle. Quality meets innovation in every piece.",
      shopNow: "Shop Now",
      viewLookbook: "View Lookbook",
      
      // Features
      freeShipping: "Free Shipping",
      freeShippingDesc: "Free shipping on orders over $50",
      securePayment: "Secure Payment",
      securePaymentDesc: "100% secure payment processing",
      support247: "24/7 Support",
      support247Desc: "Round-the-clock customer support",
      easyReturns: "Easy Returns",
      easyReturnsDesc: "30-day hassle-free returns",
      
      // Offers
      exclusiveOffers: "Exclusive Offers",
      limitedTimeDeals: "Limited time deals you don't want to miss",
      flashSale: "Flash Sale",
      flashSaleDesc: "Flash Sale - 50% Off Electronics",
      flashSaleSubDesc: "Limited time offer on premium headphones, smartwatches, and more!",
      
      // Products
      featuredProducts: "Featured Products",
      featuredProductsDesc: "Discover our handpicked selection of premium products that combine quality, style, and innovation.",
      featured: "Featured",
      mostRequested: "Most Requested",
      mostSearched: "Most Searched",
      trending: "Trending",
      viewProduct: "View Product",
      addToCart: "Add to Cart",
      
      // Categories
      shopByCategory: "Shop by Category",
      shopByCategoryDesc: "Discover our curated collections for every style and occasion",
      electronics: "Electronics",
      electronicsDesc: "Latest gadgets and electronic devices",
      fashion: "Fashion",
      fashionDesc: "Trendy clothing and accessories",
      electricalTools: "Electrical Tools",
      electricalToolsDesc: "Professional electrical equipment",
      kitchenTools: "Kitchen Tools",
      kitchenToolsDesc: "Essential cooking and kitchen equipment",
      
      // Contact
      getInTouch: "Get in Touch",
      contactTeam: "Contact Our Team",
      contactDesc: "Have questions about our products or need assistance? We're here to help! Send us a message and we'll respond as soon as possible.",
      contactInfo: "Contact Information",
      contactInfoDesc: "Reach out to us through any of these channels. We're always happy to help!",
      email: "Email",
      emailDesc: "Send us an email anytime",
      phone: "Phone",
      phoneDesc: "Mon-Fri from 8am to 5pm",
      address: "Address",
      addressDesc: "Visit our headquarters",
      responseTime: "Response Time",
      responseTimeDesc: "Within 24 hours",
      businessHours: "Business Hours",
      sendMessage: "Send us a Message",
      sendMessageDesc: "Fill out the form below and we'll get back to you as soon as possible.",
      fullName: "Full Name",
      emailAddress: "Email Address",
      subject: "Subject",
      message: "Message",
      requiredFields: "* Required fields",
      sendMessageBtn: "Send Message",
      
      // FAQ
      faq: "Frequently Asked Questions",
      faqDesc: "Quick answers to common questions. Can't find what you're looking for? Contact us!",
      
      // Product details
      inStock: "In Stock",
      stock: "Stock",
      view: "View",
      
      // Categories page
      allCategories: "All Categories",
      allPrices: "All Prices",
      nameAZ: "Name A-Z",
      allProducts: "All Products",
      showing: "Showing",
      of: "of",
      productsText: "products",
      
      // Common
      items: "items",
      item: "item",
      avg: "Avg"
    }
  },
  ar: {
    translation: {
      // Navigation
      home: "الرئيسية",
      products: "المنتجات",
      categories: "الفئات",
      about: "حولنا",
      contact: "اتصل بنا",
      
      // Header
      searchPlaceholder: "البحث عن المنتجات...",
      signIn: "تسجيل الدخول",
      signUp: "إنشاء حساب",
      wishlist: "قائمة الأمنيات",
      profile: "الملف الشخصي",
      orders: "الطلبات",
      settings: "الإعدادات",
      logout: "تسجيل الخروج",
      
      // Homepage
      newCollection: "مجموعة جديدة 2025",
      discoverStyle: "اكتشف أسلوبك المثالي",
      exploreCollection: "استكشف مجموعتنا المختارة من المنتجات المتميزة المصممة لنمط الحياة العصري. الجودة تلتقي بالابتكار في كل قطعة.",
      shopNow: "تسوق الآن",
      viewLookbook: "عرض الكتالوج",
      
      // Features
      freeShipping: "شحن مجاني",
      freeShippingDesc: "شحن مجاني للطلبات أكثر من 50 دولار",
      securePayment: "دفع آمن",
      securePaymentDesc: "معالجة دفع آمنة 100%",
      support247: "دعم 24/7",
      support247Desc: "دعم العملاء على مدار الساعة",
      easyReturns: "إرجاع سهل",
      easyReturnsDesc: "إرجاع بدون متاعب لمدة 30 يوم",
      
      // Offers
      exclusiveOffers: "عروض حصرية",
      limitedTimeDeals: "عروض لفترة محدودة لا تريد أن تفوتها",
      flashSale: "تخفيضات سريعة",
      flashSaleDesc: "تخفيضات سريعة - خصم 50% على الإلكترونيات",
      flashSaleSubDesc: "عرض لفترة محدودة على سماعات الرأس المتميزة والساعات الذكية والمزيد!",
      
      // Products
      featuredProducts: "المنتجات المميزة",
      featuredProductsDesc: "اكتشف مجموعتنا المختارة بعناية من المنتجات المتميزة التي تجمع بين الجودة والأناقة والابتكار.",
      featured: "مميز",
      mostRequested: "الأكثر طلباً",
      mostSearched: "الأكثر بحثاً",
      trending: "الأكثر رواجاً",
      viewProduct: "عرض المنتج",
      addToCart: "أضف للسلة",
      
      // Categories
      shopByCategory: "تسوق حسب الفئة",
      shopByCategoryDesc: "اكتشف مجموعاتنا المختارة لكل أسلوب ومناسبة",
      electronics: "الإلكترونيات",
      electronicsDesc: "أحدث الأجهزة والأجهزة الإلكترونية",
      fashion: "الأزياء",
      fashionDesc: "ملابس وإكسسوارات عصرية",
      electricalTools: "أدوات كهربائية",
      electricalToolsDesc: "معدات كهربائية احترافية",
      kitchenTools: "أدوات المطبخ",
      kitchenToolsDesc: "أدوات الطبخ والمطبخ الأساسية",
      
      // Contact
      getInTouch: "تواصل معنا",
      contactTeam: "تواصل مع فريقنا",
      contactDesc: "هل لديك أسئلة حول منتجاتنا أو تحتاج مساعدة؟ نحن هنا للمساعدة! أرسل لنا رسالة وسنرد في أقرب وقت ممكن.",
      contactInfo: "معلومات الاتصال",
      contactInfoDesc: "تواصل معنا من خلال أي من هذه القنوات. نحن دائماً سعداء للمساعدة!",
      email: "البريد الإلكتروني",
      emailDesc: "أرسل لنا بريد إلكتروني في أي وقت",
      phone: "الهاتف",
      phoneDesc: "الاثنين-الجمعة من 8 صباحاً إلى 5 مساءً",
      address: "العنوان",
      addressDesc: "زر مقرنا الرئيسي",
      responseTime: "وقت الاستجابة",
      responseTimeDesc: "خلال 24 ساعة",
      businessHours: "ساعات العمل",
      sendMessage: "أرسل لنا رسالة",
      sendMessageDesc: "املأ النموذج أدناه وسنعود إليك في أقرب وقت ممكن.",
      fullName: "الاسم الكامل",
      emailAddress: "عنوان البريد الإلكتروني",
      subject: "الموضوع",
      message: "الرسالة",
      requiredFields: "* الحقول المطلوبة",
      sendMessageBtn: "إرسال الرسالة",
      
      // FAQ
      faq: "الأسئلة الشائعة",
      faqDesc: "إجابات سريعة للأسئلة الشائعة. لا تجد ما تبحث عنه؟ اتصل بنا!",
      
      // Product details
      inStock: "متوفر",
      stock: "المخزون",
      view: "عرض",
      
      // Categories page
      allCategories: "جميع الفئات",
      allPrices: "جميع الأسعار",
      nameAZ: "الاسم أ-ي",
      allProducts: "جميع المنتجات",
      showing: "عرض",
      of: "من",
      productsText: "منتجات",
      
      // Common
      items: "عناصر",
      item: "عنصر",
      avg: "متوسط"
    }
  }
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: false,
    
    interpolation: {
      escapeValue: false
    },
    
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage']
    }
  })

export default i18n

