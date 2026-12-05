import React, { useState, useEffect, useMemo } from 'react';
import {
  Ticket,
  Calendar,
  MapPin,
  Clock,
  Globe,
  Sun,
  Moon,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  CreditCard,
  Smartphone,
  CheckCircle2,
  X,
  Trophy,
  Sparkles,
  QrCode,
  ArrowLeft,
  ArrowRight,
  Search,
  Eye,
  LayoutDashboard,
  ScanLine,
  Send,
  WifiOff,
  TrendingUp,
  Users,
  AlertTriangle,
  Zap,
  Compass,
  RefreshCw,
  Check,
  Ban,
  Bot,
  Accessibility,
  Split,
  Navigation,
  Radio,
  Copy,
  Contrast,
  Crown,
  Utensils,
  Bell,
  MessageSquare,
  RotateCcw,
  Plus,
  Minus,
  Award,
  ShieldAlert,
  Flame,
  Coffee,
  PackageCheck
} from 'lucide-react';

// ==========================================
// 1. MULTI-LANGUAGE DICTIONARY (AR / EN / FR)
// ==========================================
const TRANSLATIONS = {
  ar: {
    dir: 'rtl',
    brand: 'ستاديا باس',
    brandSub: 'منظومة التذاكر ويوم المباراة (A+)',
    navMatches: 'المباريات',
    navMyTickets: 'محفظة التذاكر',
    navAdmin: 'لوحة المنظمين والبوابات',
    offlineReady: 'جاهز بدون إنترنت (PWA)',
    highContrastLabel: 'تباين عالي',
    loyaltyTierGold: 'ذهبي • خصم 10%',
    loyaltyTierSilver: 'فضي • خصم 5%',
    loyaltyTierBronze: 'برونزي',
    loyaltyPts: 'نقطة',
    loyaltyModalTitle: 'برنامج الولاء ومكافآت المشجعين',
    loyaltyModalDesc: 'اجمع النقاط مع كل حجز مباراة أو وجبة للحصول على خصومات تلقائية وأولوية الحجز المبكر.',
    loyaltyCurrentPts: 'رصيدك الحالي',
    heroBadge: 'نهائي البطولة القارية • إقبال مرتفع',
    heroTitle: 'عِش شغف المدرجات من قلب الحدث',
    heroSubtitle: 'خريطة استاد تفاعلية، مرشح مقاعد ذكي، طلب الوجبات لمقعدك، وتذاكر رقمية تعمل بدون إنترنت.',
    bookNow: 'احجز تذكرتك الآن',
    days: 'يوم',
    hours: 'ساعة',
    mins: 'دقيقة',
    secs: 'ثانية',
    upcomingTitle: 'المباريات المتاحة للحجز',
    filterAll: 'الكل',
    filterChampions: 'دوري الأبطال',
    filterLeague: 'الدوري الممتاز',
    filterCup: 'كأس النخبة',
    searchPlaceholder: 'ابحث باسم الفريق أو الاستاد...',
    startingFrom: 'تبدأ من',
    currency: 'ج.م',
    available: 'متاح',
    almostFull: 'إقبال مرتفع',
    soldOut: 'نفذت التذاكر',
    selectSeatsBtn: 'اختيار المقاعد',
    joinWaitlistBtn: 'نبهني عند توفر تذاكر',
    waitlistJoined: 'مسجل بقائمة الإشعارات ✓',
    backToMatches: 'العودة للمباريات',
    // Virtual Waiting Room
    queueTitle: 'غرفة الانتظار الافتراضية الذكية',
    queueSub: 'نظراً للإقبال الكثيف، يتم تنظيم الدخول لحماية الخوادم ومنع تضارب حجز المقاعد في نفس اللحظة.',
    queuePositionLabel: 'ترتيبك الحالي في الطابور',
    queueEstWait: 'الوقت المتوقع للدخول',
    queueSeconds: 'ثوانٍ',
    queueSkipBtn: 'تخطي الانتظار (وضع عرض المناقشة)',
    queueTechNote: 'ملاحظة هندسية: يحمي نظام الطابور الافتراضي قاعدة البيانات من الضغط المفاجئ (Traffic Spikes) ويمنع تضارب الحجوزات (Race Condition).',
    // AI Smart Seat Recommender
    aiTitle: 'المساعد الذكي لاختيار المقاعد (AI Recommender)',
    aiSubtitle: 'اختر طبيعة حضورك وسيقوم النظام بترشيح وتحديد أفضل المقاعد المتاحة تلقائياً:',
    aiPrefFamily: 'عائلة وأطفال (هادئ وقريب من المداخل)',
    aiPrefUltras: 'أجواء حماسية وألتراس (خلف المرمى)',
    aiPrefValue: 'أفضل رؤية مقابل السعر (زاوية بانورامية)',
    aiPrefWheelchair: 'ذوي الهمم + مرافق (مقاعد مجهزة)',
    aiReasonFamily: 'تم اختيار مقاعد متجاورة في الدرجة الأولى يمين (صف A) لقربها من بوابات الدخول ودورات المياه وبُعدها عن مناطق التكدس.',
    aiReasonUltras: 'تم اختيار مقاعد في التالتة شمال (صف B) لتعيش الحماس الجماهيري الكامل خلف المرمى بأفضل سعر.',
    aiReasonValue: 'تم اختيار مقاعد في الدرجة الثانية العلوية (صف A) لأنها تمنحك رؤية تكتيكية شاملة للملعب بسعر اقتصادي.',
    aiReasonWheelchair: 'تم اختيار مقعد مجهز للكراسي المتحركة مع مقعد مرافق بخصم 50% في الصف الأول بمسار بدون سلالم.',
    // Interactive Stadium & View From Seat
    stadiumMapTitle: 'مخطط الاستاد التفاعلي',
    stadiumMapHint: 'اختر المدرج من الخريطة لاستعراض المقاعد أو معاينة زاوية الرؤية',
    viewFromSeatBtn: 'معاينة الرؤية من المقعد',
    viewModalTitle: 'محاكاة زاوية الرؤية من مقعدك',
    viewDistance: 'المسافة لأقرب مرمى',
    viewElevation: 'زاوية الارتفاع',
    viewVisibility: 'جودة الرؤية',
    viewExcellent: 'ممتازة (بانورامية)',
    viewGreat: 'جيدة جداً (خلف المرمى)',
    pitchLabel: 'أرضية الملعب',
    row: 'صف',
    seat: 'كرسي',
    legendAvailable: 'متاح',
    legendSelected: 'مختار',
    legendOccupied: 'محجوز',
    legendLiveLock: 'قيد الحجز (مستخدم آخر)',
    legendWheelchair: 'ذوي الهمم',
    liveSocketBadge: 'مزامنة حية (WebSockets)',
    cartTitle: 'ملخص الحجز المؤقت',
    noSeatsSelected: 'اختر مقعداً واحداً على الأقل من خريطة الاستاد أو استخدم المساعد الذكي.',
    serviceFee: 'رسوم الخدمة والتأمين',
    loyaltyDiscountLabel: 'خصم عضوية الولاء الذهبية (-10%)',
    surgeLabel: 'تسعير الذروة نشط (+15%)',
    totalAmount: 'الإجمالي المستحق',
    proceedCheckout: 'متابعة لإصدار التذاكر',
    // Checkout, Categorized F&B Pre-Order, Protection & Split Bill
    checkoutTitle: 'بيانات المشجع وخدمات يوم المباراة',
    fanNameLabel: 'اسم المشجع الكامل',
    fanNamePlaceholder: 'أحمد محمد علي',
    fanIdLabel: 'رقم بطاقة المشجع (Fan ID)',
    fanIdPlaceholder: 'EG-948201',
    fbSectionTitle: 'الطلب المسبق للوجبات لمقعدك (In-Seat F&B)',
    fbSectionDesc: 'تجنب طوابير الكافيتريا! اطلب وجبتك لتصلك مباشرة لرقم صفك وكرسيك.',
    fbCatAll: 'الكل',
    fbCatMeals: 'وجبات',
    fbCatSnacks: 'سناكس',
    fbCatDrinks: 'مشروبات',
    fbTimingLabel: 'موعد التوصيل للمقعد:',
    fbTimingKickoff: 'قبل صافرة البداية',
    fbTimingHalftime: 'بين الشوطين (Halftime)',
    fbBurger: 'كومبو برجر الاستاد + بطاطس',
    fbHotdog: 'هوت دوج مشوي + مشروب',
    fbChicken: 'وجبة دجاج كريسبي + صوص',
    fbPopcorn: 'فشار عائلي + ناتشوز جبنة',
    fbNachos: 'رقائق تورتيلا مكسيكية حارة',
    fbDrinks: '2 مشروب غازي بارد + مياه',
    fbEspresso: 'قهوة إسبريسو ساخنة',
    fbWater: 'عبوة مياه معدنية مثلجة',
    calUnit: 'سعرة',
    protectionTitle: 'تأمين الإلغاء المرن (Refund Protection)',
    protectionDesc: 'استرد 90% من قيمة التذكرة فوراً في حال اعتذارك قبل المباراة بـ 24 ساعة (+35 ج.م).',
    paymentMethod: 'وسيلة الدفع',
    payCard: 'بطاقة بنكية',
    payWallet: 'محفظة إلكترونية',
    splitBillToggle: 'تقسيم الفاتورة مع الأصدقاء (Group Split-Bill)',
    splitBillDesc: 'توليد رابط دفع منفصل لكل مقعد لإرساله لأصدقائك خلال 10 دقائق.',
    copyLink: 'نسخ الرابط',
    copied: 'تم النسخ!',
    confirmBooking: 'تأكيد الدفع وإصدار التذاكر',
    bookingSuccessTitle: 'تم إصدار تذاكرك بنجاح!',
    bookingSuccessSub: 'تمت إضافة نقاط الولاء وحفظ التذاكر للعمل بدون إنترنت.',
    viewMyTickets: 'عرض محفظة التذاكر',
    // My Tickets Wallet & Live F&B Delivery Tracker
    myTicketsTitle: 'محفظة التذاكر الرقمية (Offline Wallet)',
    noTicketsYet: 'لا توجد تذاكر في محفظتك حالياً.',
    browseMatches: 'استكشاف المباريات',
    gate: 'البوابة',
    stand: 'المدرج',
    verifiedPass: 'تذكرة نشطة • جاهزة للمسح',
    usedPass: 'تم استخدام التذكرة للدخول',
    transferredBadge: 'محوّلة إلكترونياً',
    wheelchairBadge: 'مقعد ذوي الهمم',
    insuredBadge: 'مؤمّنة للاسترداد',
    fbOrderBadge: 'طلب وجبات للمقعد',
    fbAddPostBtn: 'أضف وجبة لمقعدك (+)',
    fbPostModalTitle: 'إضافة وجبات ومشروبات للمقعد',
    fbConfirmPostBtn: 'تأكيد إضافة الطلب للمقعد',
    fbTrackerTitle: 'التتبع الحي لتوصيل الطلب للمقعد',
    fbStep1: 'تم الاستلام',
    fbStep2: 'جاري التحضير',
    fbStep3: 'في الطريق لمقعدك',
    fbStep4: 'تم التسليم',
    fbSimulateNextBtn: 'تحديث الحالة (عرض حي) ←',
    transferBtn: 'تحويل لصديق',
    refundBtn: 'إلغاء واسترداد (90%)',
    refundSuccessToast: 'تم إلغاء التذكرة وإيداع 90% من قيمتها في محفظتك بنجاح.',
    smartRoutingTitle: 'التوجيه الذكي لمنع التكدس',
    bestArrivalLabel: 'أفضل وقت للوصول',
    gateRouteLabel: 'مسار البوابة',
    transferModalTitle: 'تحويل ملكية التذكرة لصديق',
    transferDesc: 'أدخل بيانات المشجع المستلم. سيتم إلغاء رمز QR القديم وتوليد رمز جديد مشفر باسمه فوراً لمنع السوق السوداء.',
    newFanName: 'اسم المشجع الجديد',
    newFanId: 'رقم Fan ID للمستلم',
    confirmTransfer: 'تأكيد التحويل وتحديث الـ QR',
    // Stands
    vipBox: 'المقصورة الرئيسية (VIP)',
    cat1West: 'الدرجة الأولى - يمين',
    cat1East: 'الدرجة الأولى - يسار',
    cat2North: 'الدرجة الثانية - علوية',
    cat3North: 'الدرجة الثالثة - شمال',
    cat3South: 'الدرجة الثالثة - يمين',
    // Admin Dashboard & Gate Scanner
    adminTitle: 'مركز تحكم المنظمين وأمن البوابات',
    adminSub: 'مراقبة الإيرادات، مبيعات الوجبات، تدفق البوابات، التسعير الديناميكي، ومحاكاة مسح التذاكر.',
    statRevenue: 'إجمالي الإيرادات',
    statFbRevenue: 'مبيعات الكافيتريا (F&B)',
    statOccupancy: 'نسبة إشغال الاستاد',
    statCheckedIn: 'المشجعون داخل الاستاد',
    dynamicPricingTitle: 'التسعير الديناميكي الذكي (Dynamic Pricing)',
    dynamicPricingDesc: 'رفع أسعار المدرجات ذات الإقبال العالي تلقائياً بنسبة 15% لتعظيم العائد.',
    surgeActive: 'مفعّل (+15%)',
    surgeInactive: 'السعر الأساسي',
    heatmapTitle: 'الخريطة الحرارية لإشغال المدرجات',
    crowdFlowTitle: 'مراقبة التكدس وتدفق البوابات الحي',
    crowdLow: 'سيولة ممتازة',
    crowdMed: 'متوسط',
    crowdHigh: 'مزدحم • توجيه لبوابة بديلة',
    scannerTitle: 'محاكي ماسح البوابات الأمني (Gate QR Scanner)',
    scannerDesc: 'اختر تذكرة من المحفظة أو أدخل كود التذكرة لمحاكاة الفحص عند بوابة الاستاد.',
    quickFillBtn: 'تعبئة سريعة لتذكرة صالحة',
    selectTicketToScan: 'اختر تذكرة للاختبار السريع...',
    orEnterCode: 'أو أدخل كود التذكرة يدوياً (مثال: STAD-884920)',
    scanNowBtn: 'فحص التذكرة الآن (Scan QR)',
    scanGrantedTitle: 'تم السماح بالدخول (ENTRY GRANTED)',
    scanGrantedMsg: 'التذكرة صحيحة ومطابقة لبيانات المشجع. تم تسجيل الدخول ومنع إعادة استخدام الكود.',
    scanDeniedUsedTitle: 'مرفوض: تذكرة مستخدمة مسبقاً!',
    scanDeniedUsedMsg: 'تنبيه أمني: تم مسح هذه التذكرة والدخول بها من قبل. محاولة دخول مكررة!',
    scanDeniedInvalidTitle: 'مرفوض: كود تذكرة غير صالح!',
    scanDeniedInvalidMsg: 'لم يتم العور على هذا الكود في قاعدة بيانات المباراة.',
    // AI Chatbot Concierge
    chatTitle: 'مساعد ستاديا الذكي',
    chatSubtitle: 'اسألني عن البوابات، الممنوعات، أو أرخص التذاكر',
    chatWelcome: 'أهلاً بك في ستاديا باس! أنا مساعدك الذكي ليوم المباراة. كيف أساعدك؟',
    chatQ1: 'ما هي الممنوعات في الاستاد؟',
    chatQ2: 'كيف أصل لبوابة 3؟',
    chatQ3: 'ما هي أرخص مباراة متاحة؟',
    chatQ4: 'كيف أحول تذكرتي لصديق؟',
    chatA1: 'يُمنع دخول الشماريخ، العبوات الزجاجية أو المعدنية، الشواحن المحمولة الكبيرة (Power Banks)، واللافتات المسيئة. يُسمح بزجاجات المياه البلاستيكية بدون غطاء.',
    chatA2: 'للوصول لبوابة 3 (الدرجة الثالثة شمال): استخدم محطة مترو الاستاد - مخرج 2، ثم اتجه شمالاً نحو ساحة المشجعين (North Fan Zone). يُنصح بالحضور قبل المباراة بساعة ونصف.',
    chatA3: 'أرخص تذكرة متاحة حالياً تبدأ من 100 ج.م في مباراة نصف نهائي كأس النخبة (المصري والاتحاد).',
    chatA4: 'افتح "محفظة التذاكر" من الشريط العلوي، اضغط على زر "تحويل لصديق" أسفل التذكرة، وأدخل الـ Fan ID الخاص به ليتم إلغاء كودك وتوليد QR جديد له فوراً.',
    chatJumpCheapestBtn: 'الانتقال لأرخص مباراة متاحة ←',
    chatInputPlaceholder: 'اكتب سؤالك هنا...',
    validationError: 'يرجى إدخال الاسم ورقم Fan ID بشكل صحيح.',
    maxSeatsAlert: 'الحد الأقصى 6 تذاكر لكل عملية حجز.'
  },
  en: {
    dir: 'ltr',
    brand: 'STADIA PASS',
    brandSub: 'Complete Matchday Ecosystem (A+)',
    navMatches: 'Matches',
    navMyTickets: 'Ticket Wallet',
    navAdmin: 'Organizer & Gate Control',
    offlineReady: 'Offline Ready (PWA)',
    highContrastLabel: 'High Contrast',
    loyaltyTierGold: 'Gold Tier • 10% Off',
    loyaltyTierSilver: 'Silver Tier • 5% Off',
    loyaltyTierBronze: 'Bronze Tier',
    loyaltyPts: 'pts',
    loyaltyModalTitle: 'Fan Loyalty & Gamification Tiers',
    loyaltyModalDesc: 'Earn points on every match ticket and in-seat meal order to unlock automatic discounts and early access.',
    loyaltyCurrentPts: 'Current Balance',
    heroBadge: 'Continental Final • High Demand',
    heroTitle: 'Feel the Roar Live From the Stands',
    heroSubtitle: 'Interactive stadium bowl, AI seat recommender, in-seat food pre-order, and offline-ready QR passes.',
    bookNow: 'Book Tickets Now',
    days: 'Days',
    hours: 'Hours',
    mins: 'Mins',
    secs: 'Secs',
    upcomingTitle: 'Upcoming Fixtures',
    filterAll: 'All',
    filterChampions: 'Champions Cup',
    filterLeague: 'Premier League',
    filterCup: 'Super Cup',
    searchPlaceholder: 'Search team or stadium...',
    startingFrom: 'From',
    currency: 'EGP',
    available: 'Available',
    almostFull: 'High Demand',
    soldOut: 'Sold Out',
    selectSeatsBtn: 'Select Seats',
    joinWaitlistBtn: 'Auto-Notify Waitlist',
    waitlistJoined: 'Waitlist Subscribed ✓',
    backToMatches: 'Back to Matches',
    // Virtual Waiting Room
    queueTitle: 'Smart Virtual Waiting Room',
    queueSub: 'Due to extreme demand, traffic is metered to protect servers and prevent concurrent seat double-booking.',
    queuePositionLabel: 'Your Position in Queue',
    queueEstWait: 'Estimated Entry Time',
    queueSeconds: 'sec',
    queueSkipBtn: 'Skip Queue (Demo Presentation Mode)',
    queueTechNote: 'Architecture Note: Virtual queuing absorbs sudden traffic spikes and prevents Race Conditions on concurrent seat locks.',
    // AI Smart Seat Recommender
    aiTitle: 'AI Smart Seat Recommender',
    aiSubtitle: 'Pick your matchday preference and our engine will auto-select optimal available seats:',
    aiPrefFamily: 'Family & Kids (Calm & Near Exits)',
    aiPrefUltras: 'Ultras & Atmosphere (Behind Goal)',
    aiPrefValue: 'Best Value / Tactical View',
    aiPrefWheelchair: 'Wheelchair + Companion (Step-Free)',
    aiReasonFamily: 'Selected adjacent seats in Cat 1 Right (Row A) close to entry gates and facilities, away from high-noise zones.',
    aiReasonUltras: 'Selected seats in North Curve (Row B) for maximum supporter atmosphere behind the goal at the best price.',
    aiReasonValue: 'Selected Upper Tier Cat 2 (Row A) seats offering an elevated panoramic tactical view of the entire pitch.',
    aiReasonWheelchair: 'Selected a dedicated Wheelchair-Accessible bay plus a 50% off companion seat on Row A with step-free access.',
    // Interactive Stadium & View From Seat
    stadiumMapTitle: 'Interactive Stadium Bowl',
    stadiumMapHint: 'Click any stand to inspect available rows or preview your pitch sightline',
    viewFromSeatBtn: 'View From Seat',
    viewModalTitle: 'First-Person Pitch Sightline Preview',
    viewDistance: 'Distance to Goal',
    viewElevation: 'Elevation Angle',
    viewVisibility: 'Sightline Rating',
    viewExcellent: 'Panoramic (Midfield)',
    viewGreat: 'Goal-End Atmosphere',
    pitchLabel: 'PITCH',
    row: 'Row',
    seat: 'Seat',
    legendAvailable: 'Available',
    legendSelected: 'Selected',
    legendOccupied: 'Sold',
    legendLiveLock: 'Locked by Fan (Live)',
    legendWheelchair: 'Wheelchair',
    liveSocketBadge: 'Live Sync (WebSockets)',
    cartTitle: 'Seat-Lock Summary',
    noSeatsSelected: 'Select at least one seat from the stadium map or use the AI Recommender.',
    serviceFee: 'Service & Security Fee',
    loyaltyDiscountLabel: 'Gold Loyalty Tier Discount (-10%)',
    surgeLabel: 'Surge Pricing Active (+15%)',
    totalAmount: 'Total Payable',
    proceedCheckout: 'Proceed to Checkout',
    // Checkout, Categorized F&B Pre-Order, Protection & Split Bill
    checkoutTitle: 'Fan Verification & Matchday Add-ons',
    fanNameLabel: 'Full Name (As on ID)',
    fanNamePlaceholder: 'Ahmed Mohamed Ali',
    fanIdLabel: 'Official Fan ID',
    fanIdPlaceholder: 'EG-948201',
    fbSectionTitle: 'In-Seat Food & Beverage Pre-Order',
    fbSectionDesc: 'Skip halftime queues! Have snacks & drinks delivered directly to your row and seat.',
    fbCatAll: 'All',
    fbCatMeals: 'Meals',
    fbCatSnacks: 'Snacks',
    fbCatDrinks: 'Drinks',
    fbTimingLabel: 'Seat Delivery Slot:',
    fbTimingKickoff: 'Before Kickoff',
    fbTimingHalftime: 'At Half-Time',
    fbBurger: 'Stadium Burger Combo + Fries',
    fbHotdog: 'Grilled Hot Dog + Drink',
    fbChicken: 'Crispy Chicken Box + Dip',
    fbPopcorn: 'Family Popcorn + Cheese Nachos',
    fbNachos: 'Spicy Mexican Tortilla Chips',
    fbDrinks: '2 Chilled Colas + Water',
    fbEspresso: 'Hot Double Espresso',
    fbWater: 'Chilled Mineral Water',
    calUnit: 'kcal',
    protectionTitle: 'Flexible Cancellation Protection',
    protectionDesc: 'Get an instant 90% refund if you cancel up to 24 hours before kickoff (+35 EGP).',
    paymentMethod: 'Payment Method',
    payCard: 'Credit / Debit Card',
    payWallet: 'Mobile Wallet',
    splitBillToggle: 'Split Payment with Friends (Group Split-Bill)',
    splitBillDesc: 'Generate individual payment links per seat to share with friends within the 10-minute seat lock.',
    copyLink: 'Copy Link',
    copied: 'Copied!',
    confirmBooking: 'Confirm & Issue Tickets',
    bookingSuccessTitle: 'Tickets Issued Successfully!',
    bookingSuccessSub: 'Loyalty points credited and tickets cached locally for offline gate access.',
    viewMyTickets: 'Open Ticket Wallet',
    // My Tickets Wallet & Live F&B Delivery Tracker
    myTicketsTitle: 'Digital Ticket Wallet (Offline Ready)',
    noTicketsYet: 'No tickets in your wallet yet.',
    browseMatches: 'Browse Matches',
    gate: 'Gate',
    stand: 'Stand',
    verifiedPass: 'Active Pass • Ready to Scan',
    usedPass: 'Checked-In / Used',
    transferredBadge: 'Transferred Pass',
    wheelchairBadge: 'Wheelchair Accessible',
    insuredBadge: 'Refund Protected',
    fbOrderBadge: 'In-Seat Meal Order',
    fbAddPostBtn: 'Add Food/Drinks (+)',
    fbPostModalTitle: 'Order Food & Drinks to Your Seat',
    fbConfirmPostBtn: 'Confirm In-Seat Order',
    fbTrackerTitle: 'Live In-Seat Delivery Tracker',
    fbStep1: 'Order Received',
    fbStep2: 'Preparing',
    fbStep3: 'On the Way',
    fbStep4: 'Delivered',
    fbSimulateNextBtn: 'Simulate Next Step →',
    transferBtn: 'Transfer to Friend',
    refundBtn: 'Cancel & Refund (90%)',
    refundSuccessToast: 'Ticket cancelled and 90% refund credited to your payment method.',
    smartRoutingTitle: 'Smart Anti-Congestion Routing',
    bestArrivalLabel: 'Optimal Arrival Window',
    gateRouteLabel: 'Turnstile Route',
    transferModalTitle: 'Secure Peer-to-Peer Ticket Transfer',
    transferDesc: 'Enter the recipient Fan ID. Your current QR code will be revoked and a new encrypted pass will be generated immediately.',
    newFanName: 'Recipient Full Name',
    newFanId: 'Recipient Fan ID',
    confirmTransfer: 'Transfer & Regenerate QR',
    // Stands
    vipBox: 'VIP Royal Box',
    cat1West: 'First Class - Right',
    cat1East: 'First Class - Left',
    cat2North: 'Second Class - Upper',
    cat3North: 'Third Class - North',
    cat3South: 'Third Class - South',
    // Admin Dashboard & Gate Scanner
    adminTitle: 'Organizer Command & Gate Security',
    adminSub: 'Monitor live ticket & F&B revenue, gate crowd flow, dynamic surge pricing, and simulate QR validation.',
    statRevenue: 'Total Ticket Revenue',
    statFbRevenue: 'In-Seat F&B Sales',
    statOccupancy: 'Stadium Occupancy',
    statCheckedIn: 'Fans Checked-In',
    dynamicPricingTitle: 'AI Dynamic Surge Pricing',
    dynamicPricingDesc: 'Automatically apply +15% demand surge across stadium tiers during peak traffic.',
    surgeActive: 'Active (+15%)',
    surgeInactive: 'Standard Rate',
    heatmapTitle: 'Stand Occupancy Heatmap',
    crowdFlowTitle: 'Live Gate Crowd Flow Monitor',
    crowdLow: 'Smooth Flow',
    crowdMed: 'Moderate',
    crowdHigh: 'Congested • Rerouting Active',
    scannerTitle: 'Stadium Turnstile QR Scanner Simulator',
    scannerDesc: 'Select a wallet ticket or paste a ticket code to simulate security gate validation.',
    quickFillBtn: 'Quick Fill Valid Ticket',
    selectTicketToScan: 'Quick-select a ticket to scan...',
    orEnterCode: 'Or enter Ticket Code (e.g. STAD-884920)',
    scanNowBtn: 'Scan Ticket QR',
    scanGrantedTitle: 'ENTRY GRANTED',
    scanGrantedMsg: 'Valid pass verified. Fan checked-in and QR code locked against duplicate entry.',
    scanDeniedUsedTitle: 'ACCESS DENIED: ALREADY USED',
    scanDeniedUsedMsg: 'Security Alert: This QR pass has already been scanned at the gate!',
    scanDeniedInvalidTitle: 'ACCESS DENIED: INVALID CODE',
    scanDeniedInvalidMsg: 'Ticket code not found in match manifest.',
    // AI Chatbot Concierge
    chatTitle: 'Stadia AI Concierge',
    chatSubtitle: 'Ask about gates, prohibited items, or cheapest seats',
    chatWelcome: 'Welcome to STADIA PASS! I am your Matchday AI Concierge. How can I assist you today?',
    chatQ1: 'What items are prohibited?',
    chatQ2: 'How do I reach Gate 3?',
    chatQ3: 'Find the cheapest available match',
    chatQ4: 'How do I transfer my ticket?',
    chatA1: 'Flares, glass/metal bottles, large power banks, laser pointers, and offensive banners are strictly prohibited. Uncapped plastic water bottles are allowed.',
    chatA2: 'To reach Gate 3 (North Curve): Take Stadium Metro Exit 2 and follow the North Fan Zone walkway. Arrive 90 minutes before kickoff to avoid queues.',
    chatA3: 'The lowest starting fare is 100 EGP for the Elite Super Cup Semi-Final (Al Masry vs Al Ittihad).',
    chatA4: 'Open "Ticket Wallet" in the top bar, click "Transfer to Friend" on your pass, and enter their Fan ID to immediately revoke your QR and issue theirs.',
    chatJumpCheapestBtn: 'Jump to Cheapest Match →',
    chatInputPlaceholder: 'Ask a matchday question...',
    validationError: 'Please enter a valid Fan Name and Fan ID.',
    maxSeatsAlert: 'Maximum 6 seats allowed per transaction.'
  },
  fr: {
    dir: 'ltr',
    brand: 'STADIA PASS',
    brandSub: 'Écosystème Billetterie & Stade (A+)',
    navMatches: 'Matchs',
    navMyTickets: 'Mes Billets',
    navAdmin: 'Organisateur & Portes',
    offlineReady: 'Mode Hors-Ligne (PWA)',
    highContrastLabel: 'Contraste Élevé',
    loyaltyTierGold: 'Niveau Or • -10%',
    loyaltyTierSilver: 'Niveau Argent • -5%',
    loyaltyTierBronze: 'Niveau Bronze',
    loyaltyPts: 'pts',
    loyaltyModalTitle: 'Programme de Fidélité Supporter',
    loyaltyModalDesc: 'Cumulez des points à chaque billet ou commande repas pour débloquer des remises automatiques.',
    loyaltyCurrentPts: 'Solde Actuel',
    heroBadge: 'Finale Continentale • Forte Demande',
    heroTitle: 'Vivez l’Émotion au Cœur du Stade',
    heroSubtitle: 'Plan interactif, recommandation IA, commande repas au siège et billets QR accessibles hors-ligne.',
    bookNow: 'Réserver Maintenant',
    days: 'Jours',
    hours: 'Heures',
    mins: 'Min',
    secs: 'Sec',
    upcomingTitle: 'Prochains Matchs',
    filterAll: 'Tous',
    filterChampions: 'Ligue des Champions',
    filterLeague: 'Championnat',
    filterCup: 'Super Coupe',
    searchPlaceholder: 'Rechercher équipe ou stade...',
    startingFrom: 'Dès',
    currency: 'EGP',
    available: 'Disponible',
    almostFull: 'Forte Demande',
    soldOut: 'Complet',
    selectSeatsBtn: 'Choisir Places',
    joinWaitlistBtn: 'Alerte Disponibilité',
    waitlistJoined: 'Inscrit aux Alertes ✓',
    backToMatches: 'Retour aux Matchs',
    // Virtual Waiting Room
    queueTitle: 'Salle d’Attente Virtuelle Intelligente',
    queueSub: 'En raison de la forte affluence, l’accès est régulé pour protéger les serveurs et éviter les doubles réservations.',
    queuePositionLabel: 'Votre Position dans la File',
    queueEstWait: 'Temps d’Attente Estimé',
    queueSeconds: 'sec',
    queueSkipBtn: 'Passer l’Attente (Mode Soutenance)',
    queueTechNote: 'Note Technique : La file virtuelle absorbe les pics de trafic et empêche les conflits d’accès (Race Conditions).',
    // AI Smart Seat Recommender
    aiTitle: 'Recommandation IA de Sièges',
    aiSubtitle: 'Choisissez votre préférence et notre algorithme sélectionne automatiquement les meilleurs sièges :',
    aiPrefFamily: 'Famille & Enfants (Calme & Proche Accès)',
    aiPrefUltras: 'Ambiance Ultras (Virage Nord)',
    aiPrefValue: 'Meilleur Rapport Vue / Prix',
    aiPrefWheelchair: 'Accès PMR / Fauteuil + Accompagnant',
    aiReasonFamily: 'Sièges côte à côte sélectionnés en Première Classe Droite (Rang A), proches des accès.',
    aiReasonUltras: 'Sièges sélectionnés en Virage Nord (Rang B) pour une ambiance maximale derrière le but au meilleur tarif.',
    aiReasonValue: 'Sièges sélectionnés en Deuxième Classe (Rang A) offrant une vue tactique panoramique du terrain.',
    aiReasonWheelchair: 'Emplacement PMR réservé avec siège accompagnant (-50%) au Rang A et accès direct sans escalier.',
    // Interactive Stadium & View From Seat
    stadiumMapTitle: 'Plan Interactif du Stade',
    stadiumMapHint: 'Cliquez sur une tribune pour voir les sièges ou prévisualiser la vue',
    viewFromSeatBtn: 'Vue Depuis le Siège',
    viewModalTitle: 'Simulation de Vue Depuis Votre Siège',
    viewDistance: 'Distance du But',
    viewElevation: 'Angle d’Élévation',
    viewVisibility: 'Qualité de Visibilité',
    viewExcellent: 'Panoramique (Milieu)',
    viewGreat: 'Ambiance Virage',
    pitchLabel: 'TERRAIN',
    row: 'Rang',
    seat: 'Siège',
    legendAvailable: 'Libre',
    legendSelected: 'Sélectionné',
    legendOccupied: 'Vendu',
    legendLiveLock: 'Verrouillé (Live)',
    legendWheelchair: 'Accès PMR',
    liveSocketBadge: 'Synchro Live (WebSockets)',
    cartTitle: 'Résumé de Réservation',
    noSeatsSelected: 'Sélectionnez un siège sur le plan ou utilisez l’assistant IA.',
    serviceFee: 'Frais de service',
    loyaltyDiscountLabel: 'Remise Fidélité Or (-10%)',
    surgeLabel: 'Tarification Dynamique (+15%)',
    totalAmount: 'Total à Payer',
    proceedCheckout: 'Passer au Paiement',
    // Checkout, Categorized F&B Pre-Order, Protection & Split Bill
    checkoutTitle: 'Vérification & Services Jour de Match',
    fanNameLabel: 'Nom Complet',
    fanNamePlaceholder: 'Ahmed Mohamed Ali',
    fanIdLabel: 'Numéro Fan ID',
    fanIdPlaceholder: 'EG-948201',
    fbSectionTitle: 'Précommande Repas & Boissons au Siège',
    fbSectionDesc: 'Évitez les files à la mi-temps ! Livraison directe à votre rang et numéro de siège.',
    fbCatAll: 'Tout',
    fbCatMeals: 'Repas',
    fbCatSnacks: 'Snacks',
    fbCatDrinks: 'Boissons',
    fbTimingLabel: 'Créneau de Livraison :',
    fbTimingKickoff: 'Avant le Coup d’Envoi',
    fbTimingHalftime: 'À la Mi-Temps',
    fbBurger: 'Menu Burger Stade + Frites',
    fbHotdog: 'Hot-Dog Grillé + Boisson',
    fbChicken: 'Box Poulet Croustillant + Sauce',
    fbPopcorn: 'Pop-Corn Familial + Nachos',
    fbNachos: 'Chips Tortilla Épicées',
    fbDrinks: '2 Sodas Frais + Eau',
    fbEspresso: 'Double Expresso Chaud',
    fbWater: 'Eau Minérale Fraîche',
    calUnit: 'kcal',
    protectionTitle: 'Assurance Annulation Flexible',
    protectionDesc: 'Remboursement immédiat de 90% jusqu’à 24h avant le match (+35 EGP).',
    paymentMethod: 'Mode de Paiement',
    payCard: 'Carte Bancaire',
    payWallet: 'Portefeuille Mobile',
    splitBillToggle: 'Partager la Facture entre Amis (Split-Bill)',
    splitBillDesc: 'Génère un lien de paiement individuel par siège à partager pendant le verrouillage de 10 minutes.',
    copyLink: 'Copier le Lien',
    copied: 'Copié !',
    confirmBooking: 'Confirmer & Émettre Billets',
    bookingSuccessTitle: 'Billets Émis avec Succès !',
    bookingSuccessSub: 'Points de fidélité crédités et billets enregistrés hors-ligne.',
    viewMyTickets: 'Ouvrir Mes Billets',
    // My Tickets Wallet & Live F&B Delivery Tracker
    myTicketsTitle: 'Portefeuille Numérique (Hors-Ligne)',
    noTicketsYet: 'Aucun billet dans votre portefeuille.',
    browseMatches: 'Explorer les Matchs',
    gate: 'Porte',
    stand: 'Tribune',
    verifiedPass: 'Pass Actif • Prêt à Scanner',
    usedPass: 'Déjà Scanné / Utilisé',
    transferredBadge: 'Billet Transféré',
    wheelchairBadge: 'Accès PMR',
    insuredBadge: 'Remboursement Assuré',
    fbOrderBadge: 'Commande Repas au Siège',
    fbAddPostBtn: 'Ajouter Repas (+)',
    fbPostModalTitle: 'Commander Repas & Boissons au Siège',
    fbConfirmPostBtn: 'Confirmer la Commande',
    fbTrackerTitle: 'Suivi de Livraison au Siège en Direct',
    fbStep1: 'Reçue',
    fbStep2: 'Préparation',
    fbStep3: 'En Route',
    fbStep4: 'Livrée',
    fbSimulateNextBtn: 'Étape Suivante →',
    transferBtn: 'Transférer à un Ami',
    refundBtn: 'Annuler & Rembourser (90%)',
    refundSuccessToast: 'Billet annulé et remboursement de 90% crédité.',
    smartRoutingTitle: 'Routage Anti-Congestion',
    bestArrivalLabel: 'Heure d’Arrivée Conseillée',
    gateRouteLabel: 'Itinéraire Porte',
    transferModalTitle: 'Transfert Sécurisé de Billet',
    transferDesc: 'Entrez le Fan ID du destinataire. Votre ancien QR code sera révoqué et un nouveau pass sera généré.',
    newFanName: 'Nom du Destinataire',
    newFanId: 'Fan ID du Destinataire',
    confirmTransfer: 'Transférer & Régénérer QR',
    // Stands
    vipBox: 'Loge VIP Présidentielle',
    cat1West: 'Première Classe - Droite',
    cat1East: 'Première Classe - Gauche',
    cat2North: 'Deuxième Classe - Supérieure',
    cat3North: 'Troisième Classe - Nord',
    cat3South: 'Troisième Classe - Sud',
    // Admin Dashboard & Gate Scanner
    adminTitle: 'Contrôle Organisateur & Sécurité Portes',
    adminSub: 'Suivez les revenus billets & restauration, le flux des portes et testez le scanner QR.',
    statRevenue: 'Revenu Billets',
    statFbRevenue: 'Ventes Restauration (F&B)',
    statOccupancy: 'Taux d’Occupation',
    statCheckedIn: 'Supporters Entrés',
    dynamicPricingTitle: 'Tarification Dynamique (Surge)',
    dynamicPricingDesc: 'Appliquer automatiquement +15% sur les tribunes très demandées.',
    surgeActive: 'Actif (+15%)',
    surgeInactive: 'Tarif Standard',
    heatmapTitle: 'Carte Thermique d’Occupation',
    crowdFlowTitle: 'Moniteur de Flux des Portes en Direct',
    crowdLow: 'Fluide',
    crowdMed: 'Modéré',
    crowdHigh: 'Congestionné • Déviation Active',
    scannerTitle: 'Simulateur de Scanner QR aux Portes',
    scannerDesc: 'Sélectionnez un billet ou collez un code pour simuler le contrôle d’accès.',
    quickFillBtn: 'Remplir Billet Valide',
    selectTicketToScan: 'Choisir un billet à tester...',
    orEnterCode: 'Ou saisir le code (ex: STAD-884920)',
    scanNowBtn: 'Scanner le Billet QR',
    scanGrantedTitle: 'ACCÈS AUTORISÉ',
    scanGrantedMsg: 'Billet valide. Entrée enregistrée et QR code verrouillé contre toute réutilisation.',
    scanDeniedUsedTitle: 'ACCÈS REFUSÉ : DÉJÀ UTILISÉ',
    scanDeniedUsedMsg: 'Alerte Sécurité : Ce billet a déjà été scanné à la porte !',
    scanDeniedInvalidTitle: 'ACCÈS REFUSÉ : CODE INVALIDE',
    scanDeniedInvalidMsg: 'Code billet introuvable dans la base du match.',
    // AI Chatbot Concierge
    chatTitle: 'Concierge IA Stadia',
    chatSubtitle: 'Questions sur les portes, objets interdits ou tarifs',
    chatWelcome: 'Bienvenue sur STADIA PASS ! Je suis votre assistant IA jour de match. Comment puis-je vous aider ?',
    chatQ1: 'Quels objets sont interdits ?',
    chatQ2: 'Comment accéder à la Porte 3 ?',
    chatQ3: 'Trouver le match le moins cher',
    chatQ4: 'Comment transférer mon billet ?',
    chatA1: 'Les fumigènes, bouteilles en verre/métal, batteries externes volumineuses et banderoles offensantes sont interdits. Bouteilles en plastique sans bouchon autorisées.',
    chatA2: 'Pour la Porte 3 (Virage Nord) : prenez le métro Stade Sortie 2 puis suivez l’allée Fan Zone Nord. Arrivez 90 minutes avant le coup d’envoi.',
    chatA3: 'Le tarif le plus bas est de 100 EGP pour la Demi-Finale Super Coupe (Al Masry vs Al Ittihad).',
    chatA4: 'Ouvrez "Mes Billets", cliquez sur "Transférer à un Ami" et saisissez son Fan ID pour révoquer votre QR et générer le sien.',
    chatJumpCheapestBtn: 'Aller au Match le Moins Cher →',
    chatInputPlaceholder: 'Posez votre question...',
    validationError: 'Veuillez saisir un nom et un Fan ID valides.',
    maxSeatsAlert: 'Maximum 6 billets par réservation.'
  }
};

// ==========================================
// 2. FIXTURES, CATEGORIZED F&B MENU & STADIUM
// ==========================================
const MATCHES_DATA = [
  {
    id: 'm1',
    highDemand: true,
    soldOut: false,
    category: 'champions',
    competition: { ar: 'نهائي دوري أبطال أفريقيا', en: 'CAF Champions League Final', fr: 'Finale Ligue des Champions CAF' },
    homeTeam: { ar: 'الأهلي', en: 'Al Ahly SC', fr: 'Al Ahly SC', color: '#DC2626', short: 'AHL' },
    awayTeam: { ar: 'الترجي التونسي', en: 'ES Tunis', fr: 'ES Tunis', color: '#F59E0B', short: 'EST' },
    stadium: { ar: 'ستاد القاهرة الدولي', en: 'Cairo International Stadium', fr: 'Stade International du Caire' },
    date: '2026-12-12',
    time: '21:00',
    minPrice: 100,
    status: 'almostFull'
  },
  {
    id: 'm2',
    highDemand: true,
    soldOut: false,
    category: 'league',
    competition: { ar: 'الدوري المصري الممتاز - الجولة 14', en: 'Egyptian Premier League - R14', fr: 'Premier League Égyptienne - J14' },
    homeTeam: { ar: 'الزمالك', en: 'Zamalek SC', fr: 'Zamalek SC', color: '#EF4444', short: 'ZSC' },
    awayTeam: { ar: 'بيراميدز', en: 'Pyramids FC', fr: 'Pyramids FC', color: '#2563EB', short: 'PYR' },
    stadium: { ar: 'ستاد الدفاع الجوي', en: '30 June Air Defense Stadium', fr: 'Stade du 30 Juin' },
    date: '2026-12-15',
    time: '19:30',
    minPrice: 100,
    status: 'available'
  },
  {
    id: 'm3',
    highDemand: false,
    soldOut: false,
    category: 'cup',
    competition: { ar: 'نصف نهائي كأس النخبة', en: 'Elite Super Cup Semi-Final', fr: 'Demi-Finale Super Coupe' },
    homeTeam: { ar: 'المصري البورسعيدي', en: 'Al Masry SC', fr: 'Al Masry SC', color: '#10B981', short: 'MAS' },
    awayTeam: { ar: 'الاتحاد السكندري', en: 'Al Ittihad', fr: 'Al Ittihad', color: '#059669', short: 'ITH' },
    stadium: { ar: 'ستاد برج العرب', en: 'Borg El Arab Stadium', fr: 'Stade Borg El Arab' },
    date: '2026-12-18',
    time: '20:00',
    minPrice: 100,
    status: 'available'
  },
  {
    id: 'm4',
    highDemand: false,
    soldOut: true,
    category: 'champions',
    competition: { ar: 'كأس السوبر الأفريقي', en: 'CAF Super Cup Clash', fr: 'Super Coupe de la CAF' },
    homeTeam: { ar: 'الوداد الرياضي', en: 'Wydad AC', fr: 'Wydad AC', color: '#DC2626', short: 'WAC' },
    awayTeam: { ar: 'نهضة بركان', en: 'RS Berkane', fr: 'RS Berkane', color: '#EA580C', short: 'RSB' },
    stadium: { ar: 'ستاد القاهرة الدولي', en: 'Cairo International Stadium', fr: 'Stade International du Caire' },
    date: '2026-12-22',
    time: '20:30',
    minPrice: 150,
    status: 'soldOut'
  }
];

const FB_MENU_ITEMS = [
  { id: 'burger', category: 'meals', nameKey: 'fbBurger', price: 110, cal: 680 },
  { id: 'hotdog', category: 'meals', nameKey: 'fbHotdog', price: 75, cal: 490 },
  { id: 'chicken', category: 'meals', nameKey: 'fbChicken', price: 95, cal: 610 },
  { id: 'popcorn', category: 'snacks', nameKey: 'fbPopcorn', price: 60, cal: 340 },
  { id: 'nachos', category: 'snacks', nameKey: 'fbNachos', price: 50, cal: 310 },
  { id: 'drinks', category: 'drinks', nameKey: 'fbDrinks', price: 45, cal: 210 },
  { id: 'espresso', category: 'drinks', nameKey: 'fbEspresso', price: 35, cal: 15 },
  { id: 'water', category: 'drinks', nameKey: 'fbWater', price: 15, cal: 0 }
];

const STADIUM_STANDS = [
  { id: 'vip', nameKey: 'vipBox', basePrice: 750, gate: 'Gate 1 (VIP)', arrivalWindow: '19:45 - 20:15', routeHint: 'North Plaza -> VIP Tunnel A', color: '#F59E0B', rows: ['A', 'B'], cols: 8, distance: '28m', elevation: '24°', angle: 'midfield_vip', occupancyPct: 92, crowdLoad: 48 },
  { id: 'cat1_w', nameKey: 'cat1West', basePrice: 350, gate: 'Gate 2', arrivalWindow: '19:15 - 19:45', routeHint: 'West Boulevard -> Ramp 2B', color: '#10B981', rows: ['A', 'B', 'C'], cols: 10, distance: '22m', elevation: '18°', angle: 'midfield_west', occupancyPct: 84, crowdLoad: 64 },
  { id: 'cat1_e', nameKey: 'cat1East', basePrice: 350, gate: 'Gate 5', arrivalWindow: '19:15 - 19:45', routeHint: 'East Metro Exit -> Gate 5', color: '#10B981', rows: ['A', 'B', 'C'], cols: 10, distance: '22m', elevation: '18°', angle: 'midfield_east', occupancyPct: 79, crowdLoad: 52 },
  { id: 'cat2_n', nameKey: 'cat2North', basePrice: 200, gate: 'Gate 4', arrivalWindow: '19:00 - 19:30', routeHint: 'North Bridge -> Escalator 4', color: '#3B82F6', rows: ['A', 'B', 'C', 'D'], cols: 12, distance: '36m', elevation: '31°', angle: 'upper_tier', occupancyPct: 71, crowdLoad: 58 },
  { id: 'cat3_n', nameKey: 'cat3North', basePrice: 100, gate: 'Gate 3 (North)', arrivalWindow: '18:30 - 19:15', routeHint: 'North Fan Zone -> Turnstile 3', color: '#8B5CF6', rows: ['A', 'B', 'C', 'D'], cols: 12, distance: '16m', elevation: '14°', angle: 'north_goal', occupancyPct: 96, crowdLoad: 91 },
  { id: 'cat3_s', nameKey: 'cat3South', basePrice: 100, gate: 'Gate 6 (South)', arrivalWindow: '18:45 - 19:15', routeHint: 'South Parking -> Turnstile 6', color: '#EC4899', rows: ['A', 'B', 'C', 'D'], cols: 12, distance: '16m', elevation: '14°', angle: 'south_goal', occupancyPct: 88, crowdLoad: 76 }
];

const isWheelchairSeat = (standId, row, col) => {
  return (standId === 'cat1_w' || standId === 'cat1_e') && row === 'A' && (col === 1 || col === 2);
};

const isSeatOccupied = (matchId, standId, row, col) => {
  if (isWheelchairSeat(standId, row, col)) return false;
  const hash = (matchId.charCodeAt(1) * 31 + standId.length * 17 + row.charCodeAt(0) * 13 + col * 7) % 11;
  return hash === 0 || hash === 3 || hash === 7;
};

// ==========================================
// 3. CRISP SVG QR CODE GENERATOR
// ==========================================
const StylizedQRCode = ({ value, size = 94, used = false }) => {
  const matrix = useMemo(() => {
    const grid = Array.from({ length: 15 }, () => Array(15).fill(false));
    let seed = 0;
    for (let i = 0; i < value.length; i++) {
      seed = (seed * 31 + value.charCodeAt(i)) % 9973;
    }
    for (let r = 0; r < 15; r++) {
      for (let c = 0; c < 15; c++) {
        const topLeft = r < 4 && c < 4;
        const topRight = r < 4 && c > 10;
        const bottomLeft = r > 10 && c < 4;
        if (topLeft || topRight || bottomLeft) {
          const lr = r > 10 ? r - 11 : r;
          const lc = c > 10 ? c - 11 : c;
          grid[r][c] = lr === 0 || lr === 3 || lc === 0 || lc === 3 || (lr >= 1 && lr <= 2 && lc >= 1 && lc <= 2);
        } else {
          seed = (seed * 17 + r * 13 + c * 29) % 101;
          grid[r][c] = seed % 2 === 0;
        }
      }
    }
    return grid;
  }, [value]);

  return (
    <div className="relative inline-block">
      <svg
        width={size}
        height={size}
        viewBox="0 0 15 15"
        className={`rounded-xl p-1.5 shadow-md bg-white transition-opacity ${used ? 'opacity-35 grayscale' : ''}`}
      >
        {matrix.map((row, r) =>
          row.map((cell, c) =>
            cell ? <rect key={`${r}-${c}`} x={c} y={r} width="0.92" height="0.92" rx="0.15" fill="#090D16" /> : null
          )
        )}
      </svg>
      {used && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="px-2 py-0.5 rounded bg-red-600 text-white text-[10px] font-black uppercase -rotate-12 shadow">
            SCANNED
          </span>
        </div>
      )}
    </div>
  );
};

// ==========================================
// 4. FIRST-PERSON "VIEW FROM SEAT" MODAL
// ==========================================
const ViewFromSeatModal = ({ stand, match, t, lang, darkMode, onClose }) => {
  if (!stand || !match) return null;
  const isGoalEnd = stand.angle === 'north_goal' || stand.angle === 'south_goal';
  const isUpper = stand.angle === 'upper_tier' || stand.angle === 'midfield_vip';

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div
        className={`w-full max-w-2xl rounded-3xl border overflow-hidden shadow-2xl ${
          darkMode ? 'bg-[#111827] border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        <div className="px-6 py-4 border-b border-slate-500/15 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Compass className="w-5 h-5 text-emerald-500" />
            <div>
              <h3 className="font-extrabold text-base">{t.viewModalTitle}</h3>
              <p className="text-xs text-slate-400">
                {t[stand.nameKey]} • {match.stadium[lang]}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-slate-500/10 text-slate-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative h-72 sm:h-80 bg-gradient-to-b from-[#060B19] via-[#0B172A] to-[#064E3B] overflow-hidden select-none">
          <div className="absolute top-4 left-10 w-24 h-12 bg-emerald-400/20 blur-2xl rounded-full" />
          <div className="absolute top-4 right-10 w-24 h-12 bg-emerald-400/20 blur-2xl rounded-full" />
          <svg viewBox="0 0 600 300" className="w-full h-full">
            <path d="M 40 120 Q 300 75 560 120 L 580 155 Q 300 115 20 155 Z" fill="#1E293B" opacity="0.85" />
            {Array.from({ length: 42 }).map((_, idx) => (
              <circle
                key={idx}
                cx={45 + idx * 12.5}
                cy={115 + (idx % 3) * 8 - Math.sin((idx / 42) * Math.PI) * 16}
                r="2.2"
                fill={idx % 2 === 0 ? match.homeTeam.color : match.awayTeam.color}
                opacity="0.85"
              />
            ))}

            {isGoalEnd ? (
              <g>
                <polygon points="150,145 450,145 590,295 10,295" fill="#059669" />
                <rect x="225" y="185" width="150" height="58" fill="none" stroke="#FFFFFF" strokeWidth="3.5" />
                <line x1="225" y1="185" x2="240" y2="210" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.7" />
                <line x1="375" y1="185" x2="360" y2="210" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.7" />
                <polygon points="140,215 460,215 520,285 80,285" fill="none" stroke="#ECFDF5" strokeWidth="2" opacity="0.8" />
                <ellipse cx="300" cy="165" rx="45" ry="10" fill="none" stroke="#ECFDF5" strokeWidth="1.5" opacity="0.7" />
              </g>
            ) : (
              <g>
                <polygon
                  points={isUpper ? '110,140 490,140 595,295 5,295' : '90,155 510,155 595,295 5,295'}
                  fill="#059669"
                />
                <line x1="300" y1="145" x2="300" y2="295" stroke="#ECFDF5" strokeWidth="2.5" opacity="0.85" />
                <ellipse cx="300" cy="215" rx="58" ry="24" fill="none" stroke="#ECFDF5" strokeWidth="2.5" opacity="0.85" />
                <circle cx="300" cy="215" r="3.5" fill="#ECFDF5" />
                <polygon points="95,180 165,180 145,255 55,255" fill="none" stroke="#ECFDF5" strokeWidth="2" opacity="0.8" />
                <polygon points="435,180 505,180 545,255 455,255" fill="none" stroke="#ECFDF5" strokeWidth="2" opacity="0.8" />
              </g>
            )}
          </svg>

          <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-center justify-between gap-2 bg-slate-950/80 backdrop-blur-md border border-white/10 rounded-2xl px-4 py-2.5 text-xs text-white">
            <div>
              <span className="text-slate-400 block text-[10px]">{t.viewDistance}</span>
              <span className="font-extrabold text-emerald-400">{stand.distance}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px]">{t.viewElevation}</span>
              <span className="font-extrabold text-amber-400">{stand.elevation}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px]">{t.viewVisibility}</span>
              <span className="font-extrabold text-white">{isGoalEnd ? t.viewGreat : t.viewExcellent}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 5. MAIN APPLICATION
// ==========================================
export default function App() {
  const [lang, setLang] = useState('ar');
  const [darkMode, setDarkMode] = useState(true);
  const [highContrast, setHighContrast] = useState(false);

  // Views: 'matches' | 'queue' | 'stadium' | 'tickets' | 'admin'
  const [activeTab, setActiveTab] = useState('matches');
  const [selectedMatch, setSelectedMatch] = useState(null);

  // Fan Loyalty Gamification Points (Starts at 1,450 pts -> Gold Tier 10% Discount)
  const [loyaltyPoints, setLoyaltyPoints] = useState(1450);
  const [showLoyaltyModal, setShowLoyaltyModal] = useState(false);

  // Virtual Waiting Room & Sold-Out Auto-Waitlist
  const [queuePosition, setQueuePosition] = useState(142);
  const [waitlistJoinedIds, setWaitlistJoinedIds] = useState([]);

  // Filters
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Dynamic Pricing (Organizer Control)
  const [surgePricing, setSurgePricing] = useState(false);

  // Stadium & Seat Selection + AI Recommender + Real-time WebSocket Lock Simulation
  const [hoveredStand, setHoveredStand] = useState(null);
  const [activeStandId, setActiveStandId] = useState('cat1_w');
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [reservationSeconds, setReservationSeconds] = useState(600);
  const [previewStand, setPreviewStand] = useState(null);
  const [aiRecommendationNote, setAiRecommendationNote] = useState('');
  const [liveLockedSeats, setLiveLockedSeats] = useState(['cat1_w-B-4', 'cat2_n-A-6', 'cat3_n-C-5']);

  // Checkout: Categorized In-Seat F&B Pre-Order + Refund Protection + Split-Bill
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [fanName, setFanName] = useState('');
  const [fanId, setFanId] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [fbCategoryTab, setFbCategoryTab] = useState('all'); // 'all' | 'meals' | 'snacks' | 'drinks'
  const [fbCart, setFbCart] = useState({});
  const [fbDeliverySlot, setFbDeliverySlot] = useState('halftime'); // 'kickoff' | 'halftime'
  const [refundProtection, setRefundProtection] = useState(true);
  const [splitBillMode, setSplitBillMode] = useState(false);
  const [copiedLinkIdx, setCopiedLinkIdx] = useState(null);
  const [formError, setFormError] = useState('');
  const [bookingCompleteBanner, setBookingCompleteBanner] = useState(false);
  const [walletBannerMsg, setWalletBannerMsg] = useState('');

  // Post-Booking F&B Order Modal for Existing Ticket
  const [postOrderTicket, setPostOrderTicket] = useState(null);
  const [postFbCart, setPostFbCart] = useState({});
  const [postFbSlot, setPostFbSlot] = useState('halftime');

  // Persistent Offline Ticket Wallet (LocalStorage)
  const [bookedTickets, setBookedTickets] = useState(() => {
    try {
      const saved = localStorage.getItem('stadia_pass_tickets_v5');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // Ignore storage error
    }
    return [
      {
        ticketCode: 'STAD-884920',
        match: MATCHES_DATA[0],
        standKey: 'cat1West',
        gate: 'Gate 2',
        arrivalWindow: '19:15 - 19:45',
        routeHint: 'West Boulevard -> Ramp 2B',
        row: 'B',
        seat: 7,
        price: 350,
        fanName: 'طارق محمود / Tarek Mahmoud',
        fanId: 'EG-773910',
        checkedIn: false,
        transferred: false,
        wheelchair: false,
        insured: true,
        fbSummary: '1x Stadium Burger Combo (Half-Time)',
        fbTotal: 110,
        fbDeliveryStep: 2 // 1: Received, 2: Preparing, 3: On the Way, 4: Delivered
      }
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem('stadia_pass_tickets_v5', JSON.stringify(bookedTickets));
    } catch (e) {
      // Ignore storage error
    }
  }, [bookedTickets]);

  // Ticket Transfer Modal State
  const [transferTicket, setTransferTicket] = useState(null);
  const [transferName, setTransferName] = useState('');
  const [transferFanId, setTransferFanId] = useState('');

  // Gate Scanner State
  const [scanInput, setScanInput] = useState('');
  const [scanResult, setScanResult] = useState(null);

  // Floating AI Matchday Concierge Chatbot State
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState([]);

  // Hero Countdown
  const [heroCountdown, setHeroCountdown] = useState({ days: 6, hours: 14, mins: 38, secs: 45 });

  const t = TRANSLATIONS[lang];
  const isRTL = t.dir === 'rtl';

  useEffect(() => {
    document.documentElement.dir = t.dir;
    document.documentElement.lang = lang;
  }, [lang, t.dir]);

  // Hero Countdown Ticker
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroCountdown((prev) => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        if (prev.mins > 0) return { ...prev, mins: prev.mins - 1, secs: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, mins: 59, secs: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, mins: 59, secs: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Virtual Waiting Room Rapid Queue Simulation
  useEffect(() => {
    if (activeTab !== 'queue') return;
    const interval = setInterval(() => {
      setQueuePosition((prev) => {
        if (prev <= 18) {
          clearInterval(interval);
          setActiveTab('stadium');
          return 0;
        }
        return prev - Math.floor(18 + Math.random() * 14);
      });
    }, 450);
    return () => clearInterval(interval);
  }, [activeTab]);

  // Reservation 10-Min Lock Timer
  useEffect(() => {
    if (selectedSeats.length === 0) {
      setReservationSeconds(600);
      return;
    }
    const interval = setInterval(() => {
      setReservationSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [selectedSeats.length]);

  // Real-Time WebSocket Concurrent Seat-Lock Simulator
  useEffect(() => {
    if (activeTab !== 'stadium') return;
    const pool = ['cat1_w-B-4', 'cat1_w-C-8', 'cat1_e-B-5', 'cat2_n-A-6', 'cat2_n-B-9', 'cat3_n-C-5', 'vip-A-4'];
    const interval = setInterval(() => {
      const pick1 = pool[Math.floor(Math.random() * pool.length)];
      const pick2 = pool[Math.floor(Math.random() * pool.length)];
      setLiveLockedSeats([pick1, pick2]);
    }, 3800);
    return () => clearInterval(interval);
  }, [activeTab]);

  const formatTimer = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // Loyalty Tier Calculation
  const loyaltyDiscountRate = loyaltyPoints >= 1000 ? 0.1 : loyaltyPoints >= 500 ? 0.05 : 0;
  const loyaltyLabel =
    loyaltyPoints >= 1000 ? t.loyaltyTierGold : loyaltyPoints >= 500 ? t.loyaltyTierSilver : t.loyaltyTierBronze;

  // Dynamic Price Helper
  const getStandPrice = (stand) => {
    return surgePricing ? Math.round(stand.basePrice * 1.15) : stand.basePrice;
  };

  const activeStand = useMemo(
    () => STADIUM_STANDS.find((s) => s.id === activeStandId) || STADIUM_STANDS[1],
    [activeStandId]
  );

  // Filtered Matches
  const filteredMatches = useMemo(() => {
    return MATCHES_DATA.filter((m) => {
      const matchesCat = categoryFilter === 'all' || m.category === categoryFilter;
      const q = searchQuery.toLowerCase();
      const matchesQuery =
        !q ||
        m.homeTeam[lang].toLowerCase().includes(q) ||
        m.awayTeam[lang].toLowerCase().includes(q) ||
        m.stadium[lang].toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [categoryFilter, searchQuery, lang]);

  // Select Match -> Trigger Virtual Waiting Room for High-Demand Fixtures
  const handleSelectMatch = (match) => {
    if (match.soldOut) return;
    setSelectedMatch(match);
    setSelectedSeats([]);
    setFbCart({});
    setActiveStandId('cat1_w');
    setAiRecommendationNote('');
    setBookingCompleteBanner(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (match.highDemand) {
      setQueuePosition(142);
      setActiveTab('queue');
    } else {
      setActiveTab('stadium');
    }
  };

  // AI Smart Seat Recommender Engine
  const handleAiRecommend = (prefType) => {
    if (!selectedMatch) return;
    let targetStand = STADIUM_STANDS[1];
    let targetRow = 'A';
    let targetCols = [3, 4];
    let reason = t.aiReasonFamily;

    if (prefType === 'family') {
      targetStand = STADIUM_STANDS.find((s) => s.id === 'cat1_w');
      targetRow = 'A';
      targetCols = [3, 4];
      reason = t.aiReasonFamily;
    } else if (prefType === 'ultras') {
      targetStand = STADIUM_STANDS.find((s) => s.id === 'cat3_n');
      targetRow = 'B';
      targetCols = [5, 6];
      reason = t.aiReasonUltras;
    } else if (prefType === 'value') {
      targetStand = STADIUM_STANDS.find((s) => s.id === 'cat2_n');
      targetRow = 'A';
      targetCols = [4, 5];
      reason = t.aiReasonValue;
    } else if (prefType === 'wheelchair') {
      targetStand = STADIUM_STANDS.find((s) => s.id === 'cat1_w');
      targetRow = 'A';
      targetCols = [1, 2];
      reason = t.aiReasonWheelchair;
    }

    setActiveStandId(targetStand.id);
    const recommended = targetCols
      .filter((col) => !isSeatOccupied(selectedMatch.id, targetStand.id, targetRow, col))
      .map((col, index) => ({
        uid: `${targetStand.id}-${targetRow}-${col}`,
        standId: targetStand.id,
        standNameKey: targetStand.nameKey,
        gate: targetStand.gate,
        arrivalWindow: targetStand.arrivalWindow,
        routeHint: targetStand.routeHint,
        row: targetRow,
        seat: col,
        wheelchair: isWheelchairSeat(targetStand.id, targetRow, col),
        price:
          prefType === 'wheelchair' && index === 1
            ? Math.round(getStandPrice(targetStand) * 0.5)
            : getStandPrice(targetStand)
      }));

    setSelectedSeats(recommended);
    setAiRecommendationNote(reason);
  };

  // Toggle Seat Selection
  const handleToggleSeat = (stand, row, col) => {
    const seatUid = `${stand.id}-${row}-${col}`;
    if (liveLockedSeats.includes(seatUid)) return;

    const exists = selectedSeats.find((s) => s.uid === seatUid);
    if (exists) {
      setSelectedSeats((prev) => prev.filter((s) => s.uid !== seatUid));
    } else {
      if (selectedSeats.length >= 6) {
        setFormError(t.maxSeatsAlert);
        setTimeout(() => setFormError(''), 3000);
        return;
      }
      setSelectedSeats((prev) => [
        ...prev,
        {
          uid: seatUid,
          standId: stand.id,
          standNameKey: stand.nameKey,
          gate: stand.gate,
          arrivalWindow: stand.arrivalWindow,
          routeHint: stand.routeHint,
          row,
          seat: col,
          wheelchair: isWheelchairSeat(stand.id, row, col),
          price: getStandPrice(stand)
        }
      ]);
    }
  };

  // F&B Cart Helpers
  const updateFbQty = (itemId, delta) => {
    setFbCart((prev) => {
      const next = Math.max(0, (prev[itemId] || 0) + delta);
      const copy = { ...prev };
      if (next === 0) delete copy[itemId];
      else copy[itemId] = next;
      return copy;
    });
  };

  const updatePostFbQty = (itemId, delta) => {
    setPostFbCart((prev) => {
      const next = Math.max(0, (prev[itemId] || 0) + delta);
      const copy = { ...prev };
      if (next === 0) delete copy[itemId];
      else copy[itemId] = next;
      return copy;
    });
  };

  const filteredFbMenu = useMemo(() => {
    if (fbCategoryTab === 'all') return FB_MENU_ITEMS;
    return FB_MENU_ITEMS.filter((item) => item.category === fbCategoryTab);
  }, [fbCategoryTab]);

  const fbTotal = FB_MENU_ITEMS.reduce((sum, item) => sum + (fbCart[item.id] || 0) * item.price, 0);
  const postFbTotal = FB_MENU_ITEMS.reduce((sum, item) => sum + (postFbCart[item.id] || 0) * item.price, 0);

  // Totals Calculation (with Gold Loyalty Tier Discount, F&B Pre-Order, and Refund Protection)
  const seatsSubtotal = selectedSeats.reduce((acc, s) => acc + s.price, 0);
  const loyaltyDiscountAmount = Math.round(seatsSubtotal * loyaltyDiscountRate);
  const serviceFee = selectedSeats.length > 0 ? selectedSeats.length * 15 : 0;
  const protectionFee = showCheckoutModal && refundProtection && selectedSeats.length > 0 ? 35 : 0;
  const grandTotal = Math.max(0, seatsSubtotal - loyaltyDiscountAmount + serviceFee + fbTotal + protectionFee);

  // Confirm Checkout
  const handleConfirmBooking = (e) => {
    e.preventDefault();
    if (!fanName.trim() || fanId.trim().length < 4) {
      setFormError(t.validationError);
      return;
    }
    setFormError('');

    const fbItemsSummary = FB_MENU_ITEMS.filter((item) => (fbCart[item.id] || 0) > 0)
      .map((item) => `${fbCart[item.id]}x ${t[item.nameKey]}`)
      .join(', ');

    const newTickets = selectedSeats.map((s, idx) => ({
      ticketCode: `STAD-${Math.floor(100000 + Math.random() * 900000)}-${idx + 1}`,
      match: selectedMatch,
      standKey: s.standNameKey,
      gate: s.gate,
      arrivalWindow: s.arrivalWindow || '19:15 - 19:45',
      routeHint: s.routeHint || 'Main Plaza -> Gate Entry',
      row: s.row,
      seat: s.seat,
      price: s.price,
      fanName: splitBillMode && idx > 0 ? `${fanName.trim()} (Guest #${idx + 1})` : fanName.trim(),
      fanId: fanId.trim().toUpperCase(),
      checkedIn: false,
      transferred: false,
      wheelchair: Boolean(s.wheelchair),
      insured: refundProtection,
      fbSummary:
        idx === 0 && fbItemsSummary
          ? `${fbItemsSummary} (${fbDeliverySlot === 'halftime' ? t.fbTimingHalftime : t.fbTimingKickoff})`
          : '',
      fbTotal: idx === 0 ? fbTotal : 0,
      fbDeliveryStep: idx === 0 && fbItemsSummary ? 1 : 0
    }));

    setBookedTickets((prev) => [...newTickets, ...prev]);
    // Credit Loyalty Points (+120 pts per ticket + 30 pts if F&B ordered)
    setLoyaltyPoints((prev) => prev + selectedSeats.length * 120 + (fbTotal > 0 ? 30 : 0));
    setSelectedSeats([]);
    setFbCart({});
    setSplitBillMode(false);
    setShowCheckoutModal(false);
    setBookingCompleteBanner(true);
  };

  // Confirm Post-Booking In-Seat F&B Order on Existing Ticket
  const handleConfirmPostFbOrder = (e) => {
    e.preventDefault();
    if (!postOrderTicket || postFbTotal === 0) return;

    const addedSummary = FB_MENU_ITEMS.filter((item) => (postFbCart[item.id] || 0) > 0)
      .map((item) => `${postFbCart[item.id]}x ${t[item.nameKey]}`)
      .join(', ');
    const slotLabel = postFbSlot === 'halftime' ? t.fbTimingHalftime : t.fbTimingKickoff;

    setBookedTickets((prev) =>
      prev.map((tk) =>
        tk.ticketCode === postOrderTicket.ticketCode
          ? {
              ...tk,
              fbSummary: tk.fbSummary
                ? `${tk.fbSummary} + ${addedSummary} (${slotLabel})`
                : `${addedSummary} (${slotLabel})`,
              fbTotal: (tk.fbTotal || 0) + postFbTotal,
              fbDeliveryStep: 1
            }
          : tk
      )
    );
    setLoyaltyPoints((prev) => prev + 30);
    setPostOrderTicket(null);
    setPostFbCart({});
  };

  // Advance Live F&B Delivery Step (1 -> 2 -> 3 -> 4)
  const handleAdvanceFbStep = (ticketCode) => {
    setBookedTickets((prev) =>
      prev.map((tk) =>
        tk.ticketCode === ticketCode
          ? { ...tk, fbDeliveryStep: Math.min(4, (tk.fbDeliveryStep || 1) + 1) }
          : tk
      )
    );
  };

  // Cancel & Refund Insured Ticket
  const handleRefundTicket = (ticketCode) => {
    setBookedTickets((prev) => prev.filter((tk) => tk.ticketCode !== ticketCode));
    setWalletBannerMsg(t.refundSuccessToast);
    setTimeout(() => setWalletBannerMsg(''), 4000);
  };

  // Transfer Ticket to Friend (Revokes Old QR & Generates New Code)
  const handleConfirmTransfer = (e) => {
    e.preventDefault();
    if (!transferName.trim() || transferFanId.trim().length < 4) return;

    const newCode = `STAD-TR-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookedTickets((prev) =>
      prev.map((tk) =>
        tk.ticketCode === transferTicket.ticketCode
          ? {
              ...tk,
              ticketCode: newCode,
              fanName: transferName.trim(),
              fanId: transferFanId.trim().toUpperCase(),
              transferred: true
            }
          : tk
      )
    );
    setTransferTicket(null);
    setTransferName('');
    setTransferFanId('');
  };

  // Gate QR Scanner Validation Logic
  const handleScanTicket = (codeToVerify) => {
    const cleanCode = (codeToVerify || scanInput).trim().toUpperCase();
    if (!cleanCode) return;

    const found = bookedTickets.find((tk) => tk.ticketCode.toUpperCase() === cleanCode);
    if (!found) {
      setScanResult({ status: 'invalid' });
      return;
    }
    if (found.checkedIn) {
      setScanResult({ status: 'used', ticket: found });
      return;
    }

    setBookedTickets((prev) =>
      prev.map((tk) => (tk.ticketCode.toUpperCase() === cleanCode ? { ...tk, checkedIn: true } : tk))
    );
    setScanResult({ status: 'granted', ticket: { ...found, checkedIn: true } });
  };

  // Chatbot Quick-Reply Handler
  const handleChatPrompt = (qKey) => {
    const map = {
      q1: { q: t.chatQ1, a: t.chatA1, action: false },
      q2: { q: t.chatQ2, a: t.chatA2, action: false },
      q3: { q: t.chatQ3, a: t.chatA3, action: true },
      q4: { q: t.chatQ4, a: t.chatA4, action: false }
    };
    const item = map[qKey];
    if (!item) return;
    setChatHistory((prev) => [...prev, { sender: 'user', text: item.q }, { sender: 'bot', text: item.a, showJump: item.action }]);
  };

  const handleChatFreeText = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const text = chatInput.trim();
    const lower = text.toLowerCase();
    let reply = t.chatA1;
    let showJump = false;

    if (lower.includes('gate') || lower.includes('بوابة') || lower.includes('porte')) {
      reply = t.chatA2;
    } else if (lower.includes('cheap') || lower.includes('price') || lower.includes('سعر') || lower.includes('رخيص') || lower.includes('cher')) {
      reply = t.chatA3;
      showJump = true;
    } else if (lower.includes('transfer') || lower.includes('تحويل') || lower.includes('transf')) {
      reply = t.chatA4;
    }

    setChatHistory((prev) => [...prev, { sender: 'user', text }, { sender: 'bot', text: reply, showJump }]);
    setChatInput('');
  };

  // Organizer Stats
  const adminStats = useMemo(() => {
    const baseTickets = 42850 + bookedTickets.length;
    const ticketRev = 9420000 + bookedTickets.reduce((acc, tk) => acc + tk.price, 0);
    const fbSales = 485200 + bookedTickets.reduce((acc, tk) => acc + (tk.fbTotal || 0), 0);
    const checkedInCount = 31420 + bookedTickets.filter((tk) => tk.checkedIn).length;
    return {
      baseTickets,
      ticketRev,
      fbSales,
      checkedInCount,
      occupancy: '86.4%'
    };
  }, [bookedTickets]);

  // Theme Styles
  const bgMain = highContrast
    ? 'bg-black text-yellow-300'
    : darkMode
    ? 'bg-[#090D16] text-slate-100'
    : 'bg-slate-50 text-slate-900';
  const cardBg = highContrast
    ? 'bg-black border-2 border-yellow-400 text-white'
    : darkMode
    ? 'bg-[#111827] border-slate-800'
    : 'bg-white border-slate-200 shadow-sm';
  const navBg = highContrast
    ? 'bg-black border-b-2 border-yellow-400'
    : darkMode
    ? 'bg-[#090D16]/90 border-slate-800/80'
    : 'bg-white/90 border-slate-200';
  const subtleText = highContrast ? 'text-yellow-200' : darkMode ? 'text-slate-400' : 'text-slate-500';
  const featuredMatch = MATCHES_DATA[0];

  return (
    <div dir={t.dir} className={`min-h-screen transition-colors duration-300 font-sans ${bgMain}`}>
      {/* ==========================================
          TOP NAVIGATION BAR
      ========================================== */}
      <header className={`sticky top-0 z-40 backdrop-blur-md border-b ${navBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
          {/* Brand */}
          <button
            onClick={() => setActiveTab('matches')}
            className="flex items-center gap-2.5 text-start group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              <Ticket className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-base sm:text-lg tracking-tight block leading-none">{t.brand}</span>
              <span className={`text-[11px] font-medium hidden sm:block ${subtleText}`}>{t.brandSub}</span>
            </div>
          </button>

          {/* Main Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1.5">
            <button
              onClick={() => setActiveTab('matches')}
              className={`px-3 py-2 rounded-xl text-xs lg:text-sm font-bold transition-all ${
                activeTab === 'matches' || activeTab === 'stadium' || activeTab === 'queue'
                  ? 'bg-emerald-500/15 text-emerald-500'
                  : `${subtleText} hover:text-emerald-500`
              }`}
            >
              {t.navMatches}
            </button>

            <button
              onClick={() => setActiveTab('tickets')}
              className={`px-3 py-2 rounded-xl text-xs lg:text-sm font-bold transition-all flex items-center gap-2 ${
                activeTab === 'tickets'
                  ? 'bg-emerald-500/15 text-emerald-500'
                  : `${subtleText} hover:text-emerald-500`
              }`}
            >
              <span>{t.navMyTickets}</span>
              <span className="px-2 py-0.5 text-xs rounded-full bg-emerald-500 text-slate-950 font-black">
                {bookedTickets.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('admin')}
              className={`px-3 py-2 rounded-xl text-xs lg:text-sm font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'admin'
                  ? 'bg-amber-500/15 text-amber-400'
                  : `${subtleText} hover:text-amber-400`
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>{t.navAdmin}</span>
            </button>
          </nav>

          {/* Right Controls: Clickable Loyalty Badge + High Contrast + Language + Theme */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Clickable Fan Loyalty Tier Pill */}
            <button
              onClick={() => setShowLoyaltyModal(true)}
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-400 text-[11px] font-extrabold transition-all"
              title={`${loyaltyPoints} ${t.loyaltyPts}`}
            >
              <Crown className="w-3.5 h-3.5" />
              <span>{loyaltyPoints.toLocaleString()}</span>
              <span className="hidden xl:inline">• {loyaltyLabel}</span>
            </button>

            {/* High Contrast WCAG Toggle */}
            <button
              onClick={() => setHighContrast(!highContrast)}
              title={t.highContrastLabel}
              className={`p-2 rounded-xl border text-xs font-extrabold flex items-center gap-1 transition-all ${
                highContrast
                  ? 'bg-yellow-400 text-black border-yellow-300'
                  : darkMode
                  ? 'bg-slate-900 border-slate-800 text-slate-300 hover:border-yellow-400/50'
                  : 'bg-slate-100 border-slate-200 text-slate-700'
              }`}
            >
              <Contrast className="w-3.5 h-3.5" />
            </button>

            {/* Language Switcher */}
            <div
              className={`flex items-center p-1 rounded-xl border ${
                darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'
              }`}
            >
              <Globe className="w-3.5 h-3.5 mx-1 text-emerald-500 hidden sm:block" />
              {['ar', 'en', 'fr'].map((code) => (
                <button
                  key={code}
                  onClick={() => setLang(code)}
                  className={`px-2 py-1 rounded-lg text-xs font-bold uppercase transition-all ${
                    lang === code
                      ? 'bg-emerald-500 text-slate-950 shadow-sm'
                      : `${subtleText} hover:text-emerald-400`
                  }`}
                >
                  {code === 'ar' ? 'عربي' : code.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Dark / Light Mode */}
            <button
              onClick={() => {
                setHighContrast(false);
                setDarkMode(!darkMode);
              }}
              className={`p-2 rounded-xl border transition-all ${
                darkMode
                  ? 'bg-slate-900 border-slate-800 text-amber-400 hover:bg-slate-800'
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Bottom Navigation Bar */}
        <div className={`md:hidden flex items-center justify-around py-2 border-t text-xs font-bold ${navBg}`}>
          <button
            onClick={() => setActiveTab('matches')}
            className={activeTab === 'matches' || activeTab === 'stadium' ? 'text-emerald-500' : subtleText}
          >
            {t.navMatches}
          </button>
          <button
            onClick={() => setActiveTab('tickets')}
            className={activeTab === 'tickets' ? 'text-emerald-500' : subtleText}
          >
            {t.navMyTickets} ({bookedTickets.length})
          </button>
          <button
            onClick={() => setActiveTab('admin')}
            className={activeTab === 'admin' ? 'text-amber-400' : subtleText}
          >
            {t.navAdmin}
          </button>
        </div>
      </header>

      {/* ==========================================
          VIEW 1: MATCHES EXPLORER
      ========================================== */}
      {activeTab === 'matches' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
          {/* HERO BANNER */}
          <section className="relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-[#0F172A] via-[#0B1324] to-[#064E3B] text-white p-6 sm:p-10 shadow-2xl">
            <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{t.heroBadge}</span>
                  </span>
                  <button
                    onClick={() => setShowLoyaltyModal(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-bold hover:bg-amber-500/30"
                  >
                    <Award className="w-3.5 h-3.5" />
                    <span>{loyaltyLabel}</span>
                  </button>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                  {t.heroTitle}
                </h1>
                <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">{t.heroSubtitle}</p>

                {/* Countdown */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {[
                    { label: t.days, val: heroCountdown.days },
                    { label: t.hours, val: heroCountdown.hours },
                    { label: t.mins, val: heroCountdown.mins },
                    { label: t.secs, val: heroCountdown.secs }
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="w-16 sm:w-20 py-2.5 rounded-2xl bg-slate-950/60 border border-white/10 text-center"
                    >
                      <span className="block text-xl sm:text-2xl font-black text-emerald-400 tabular-nums">
                        {String(item.val).padStart(2, '0')}
                      </span>
                      <span className="text-[11px] text-slate-400 font-medium">{item.label}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => handleSelectMatch(featuredMatch)}
                    className="inline-flex items-center gap-3 px-7 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm sm:text-base shadow-lg shadow-emerald-500/30 transition-all hover:scale-[1.02]"
                  >
                    <Ticket className="w-5 h-5" />
                    <span>{t.bookNow}</span>
                    {isRTL ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Featured Match Card */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl bg-slate-950/70 border border-white/15 backdrop-blur-md p-6 space-y-5">
                  <div className="flex items-center justify-between text-xs text-emerald-400 font-bold">
                    <span className="flex items-center gap-1.5">
                      <Trophy className="w-4 h-4" />
                      {featuredMatch.competition[lang]}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300">
                      {t[featuredMatch.status]}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4 py-3">
                    <div className="flex-1 text-center space-y-2">
                      <div
                        className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center font-black text-lg text-white shadow-lg"
                        style={{ backgroundColor: featuredMatch.homeTeam.color }}
                      >
                        {featuredMatch.homeTeam.short}
                      </div>
                      <p className="font-bold text-sm sm:text-base">{featuredMatch.homeTeam[lang]}</p>
                    </div>
                    <div className="px-3 py-1.5 rounded-xl bg-white/10 font-black text-xs text-slate-300">VS</div>
                    <div className="flex-1 text-center space-y-2">
                      <div
                        className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center font-black text-lg text-slate-950 shadow-lg"
                        style={{ backgroundColor: featuredMatch.awayTeam.color }}
                      >
                        {featuredMatch.awayTeam.short}
                      </div>
                      <p className="font-bold text-sm sm:text-base">{featuredMatch.awayTeam[lang]}</p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-emerald-400" />
                      {featuredMatch.stadium[lang]}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-emerald-400" />
                      {featuredMatch.date}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* UPCOMING MATCHES FILTER & LIST */}
          <section className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <h2 className="text-2xl font-extrabold flex items-center gap-2.5">
                <span className="w-2 h-7 rounded-full bg-emerald-500 inline-block"></span>
                {t.upcomingTitle}
              </h2>

              <div className="flex flex-wrap items-center gap-3">
                <div className="relative flex-1 sm:flex-initial">
                  <Search
                    className={`w-4 h-4 absolute top-1/2 -translate-y-1/2 text-slate-400 ${
                      isRTL ? 'right-3.5' : 'left-3.5'
                    }`}
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className={`w-full sm:w-60 py-2 rounded-xl border text-sm focus:outline-none focus:border-emerald-500 ${
                      isRTL ? 'pr-10 pl-3' : 'pl-10 pr-3'
                    } ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}
                  />
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto">
                  {[
                    { key: 'all', label: t.filterAll },
                    { key: 'champions', label: t.filterChampions },
                    { key: 'league', label: t.filterLeague },
                    { key: 'cup', label: t.filterCup }
                  ].map((tab) => (
                    <button
                      key={tab.key}
                      onClick={() => setCategoryFilter(tab.key)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                        categoryFilter === tab.key
                          ? 'bg-emerald-500 text-slate-950'
                          : `${cardBg} border ${subtleText} hover:border-emerald-500/50`
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {filteredMatches.map((match) => {
                const startPrice = surgePricing ? Math.round(match.minPrice * 1.15) : match.minPrice;
                const isWaitlistJoined = waitlistJoinedIds.includes(match.id);
                return (
                  <div
                    key={match.id}
                    className={`rounded-2xl border p-5 sm:p-6 transition-all hover:border-emerald-500/60 hover:shadow-xl ${cardBg}`}
                  >
                    <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-500/15">
                      <span className="text-xs font-bold text-emerald-500 flex items-center gap-1.5">
                        <Trophy className="w-3.5 h-3.5" />
                        {match.competition[lang]}
                      </span>
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                          match.soldOut
                            ? 'bg-red-500/15 text-red-400'
                            : match.highDemand
                            ? 'bg-amber-500/15 text-amber-500'
                            : 'bg-emerald-500/15 text-emerald-500'
                        }`}
                      >
                        {match.soldOut ? t.soldOut : match.highDemand ? t.almostFull : t.available}
                      </span>
                    </div>

                    <div className="py-5 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 flex-1">
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-sm text-white shrink-0 shadow"
                          style={{ backgroundColor: match.homeTeam.color }}
                        >
                          {match.homeTeam.short}
                        </div>
                        <span className="font-bold text-sm sm:text-base">{match.homeTeam[lang]}</span>
                      </div>

                      <span
                        className={`px-2.5 py-1 rounded-lg text-xs font-black ${
                          darkMode ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        VS
                      </span>

                      <div className="flex items-center justify-end gap-3 flex-1 text-end">
                        <span className="font-bold text-sm sm:text-base">{match.awayTeam[lang]}</span>
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-sm text-white shrink-0 shadow"
                          style={{ backgroundColor: match.awayTeam.color }}
                        >
                          {match.awayTeam.short}
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-500/15 flex flex-wrap items-center justify-between gap-4">
                      <div className={`space-y-1 text-xs ${subtleText}`}>
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                          <span>{match.stadium[lang]}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span>{match.date}</span>
                          <span>•</span>
                          <span>{match.time}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-end">
                          <span className={`block text-[11px] ${subtleText}`}>{t.startingFrom}</span>
                          <span className="font-black text-base text-emerald-500">
                            {startPrice} {t.currency}
                          </span>
                        </div>

                        {match.soldOut ? (
                          <button
                            onClick={() =>
                              setWaitlistJoinedIds((prev) =>
                                prev.includes(match.id) ? prev : [...prev, match.id]
                              )
                            }
                            className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all ${
                              isWaitlistJoined
                                ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/40'
                                : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                            }`}
                          >
                            <Bell className="w-3.5 h-3.5" />
                            <span>{isWaitlistJoined ? t.waitlistJoined : t.joinWaitlistBtn}</span>
                          </button>
                        ) : (
                          <button
                            onClick={() => handleSelectMatch(match)}
                            className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm transition-all shadow-md shadow-emerald-500/20"
                          >
                            {t.selectSeatsBtn}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </main>
      )}

      {/* ==========================================
          VIEW 2: VIRTUAL WAITING ROOM (QUEUE)
      ========================================== */}
      {activeTab === 'queue' && selectedMatch && (
        <main className="max-w-2xl mx-auto px-4 py-12">
          <div className={`rounded-3xl border p-6 sm:p-10 text-center space-y-6 shadow-2xl ${cardBg}`}>
            <div className="w-16 h-16 rounded-2xl bg-amber-500/15 text-amber-400 mx-auto flex items-center justify-center animate-pulse">
              <Users className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="px-3 py-1 rounded-full bg-amber-500/15 text-amber-400 text-xs font-bold">
                {selectedMatch.homeTeam[lang]} VS {selectedMatch.awayTeam[lang]}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black">{t.queueTitle}</h2>
              <p className={`text-xs sm:text-sm max-w-lg mx-auto leading-relaxed ${subtleText}`}>{t.queueSub}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
              <div
                className={`p-4 rounded-2xl border ${
                  darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <span className={`block text-xs mb-1 ${subtleText}`}>{t.queuePositionLabel}</span>
                <span className="text-3xl font-black text-emerald-500 tabular-nums">#{Math.max(1, queuePosition)}</span>
              </div>
              <div
                className={`p-4 rounded-2xl border ${
                  darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <span className={`block text-xs mb-1 ${subtleText}`}>{t.queueEstWait}</span>
                <span className="text-3xl font-black text-amber-400 tabular-nums">
                  {Math.max(1, Math.ceil(queuePosition / 35))} {t.queueSeconds}
                </span>
              </div>
            </div>

            <div className="max-w-md mx-auto space-y-2">
              <div className="w-full h-3 rounded-full bg-slate-700/30 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-300 rounded-full"
                  style={{ width: `${Math.min(100, Math.max(8, ((142 - queuePosition) / 142) * 100))}%` }}
                />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-start text-xs text-emerald-400 leading-relaxed">
              {t.queueTechNote}
            </div>

            <button
              onClick={() => setActiveTab('stadium')}
              className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs sm:text-sm transition-all"
            >
              {t.queueSkipBtn}
            </button>
          </div>
        </main>
      )}

      {/* ==========================================
          VIEW 3: INTERACTIVE STADIUM & SEAT MAP
      ========================================== */}
      {activeTab === 'stadium' && selectedMatch && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
          <div className={`rounded-2xl border p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 ${cardBg}`}>
            <button
              onClick={() => setActiveTab('matches')}
              className={`inline-flex items-center gap-2 text-sm font-bold hover:text-emerald-500 transition-colors ${subtleText}`}
            >
              {isRTL ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
              <span>{t.backToMatches}</span>
            </button>

            <div className="flex items-center gap-3">
              <span className="font-extrabold text-sm sm:text-base">{selectedMatch.homeTeam[lang]}</span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-500 text-xs font-black">VS</span>
              <span className="font-extrabold text-sm sm:text-base">{selectedMatch.awayTeam[lang]}</span>
            </div>

            <div className={`flex items-center gap-2 text-xs ${subtleText}`}>
              <MapPin className="w-3.5 h-3.5 text-emerald-500" />
              <span>{selectedMatch.stadium[lang]}</span>
            </div>
          </div>

          {bookingCompleteBanner && (
            <div className="rounded-2xl bg-emerald-500/15 border border-emerald-500/40 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-7 h-7 text-emerald-500 shrink-0" />
                <div>
                  <h3 className="font-bold text-emerald-400 text-base">{t.bookingSuccessTitle}</h3>
                  <p className={`text-xs sm:text-sm ${subtleText}`}>{t.bookingSuccessSub}</p>
                </div>
              </div>
              <button
                onClick={() => setActiveTab('tickets')}
                className="px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs sm:text-sm hover:bg-emerald-400"
              >
                {t.viewMyTickets}
              </button>
            </div>
          )}

          {formError && (
            <div className="rounded-xl bg-red-500/15 border border-red-500/40 text-red-400 px-4 py-3 text-sm font-semibold">
              {formError}
            </div>
          )}

          <div className="grid lg:grid-cols-12 gap-6 items-start">
            {/* LEFT 8 COLS: AI RECOMMENDER + STADIUM SVG + SEAT PICKER */}
            <div className="lg:col-span-8 space-y-6">
              {/* AI SMART SEAT RECOMMENDER BAR */}
              <div className={`rounded-3xl border p-5 sm:p-6 space-y-4 ${cardBg}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-indigo-500/15 text-indigo-400 flex items-center justify-center">
                      <Bot className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-extrabold">{t.aiTitle}</h3>
                      <p className={`text-xs ${subtleText}`}>{t.aiSubtitle}</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-[11px] font-bold">
                    <Radio className="w-3 h-3 animate-ping" />
                    {t.liveSocketBadge}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    { id: 'family', label: t.aiPrefFamily, icon: Users },
                    { id: 'ultras', label: t.aiPrefUltras, icon: Zap },
                    { id: 'value', label: t.aiPrefValue, icon: Sparkles },
                    { id: 'wheelchair', label: t.aiPrefWheelchair, icon: Accessibility }
                  ].map((pref) => {
                    const IconComp = pref.icon;
                    return (
                      <button
                        key={pref.id}
                        onClick={() => handleAiRecommend(pref.id)}
                        className={`p-3 rounded-xl border text-start text-xs font-bold flex items-center gap-2.5 transition-all hover:border-indigo-400 ${
                          darkMode ? 'bg-slate-900/90 border-slate-800 hover:bg-indigo-500/10' : 'bg-slate-50 border-slate-200 hover:bg-indigo-50'
                        }`}
                      >
                        <IconComp className="w-4 h-4 text-indigo-400 shrink-0" />
                        <span>{pref.label}</span>
                      </button>
                    );
                  })}
                </div>

                {aiRecommendationNote && (
                  <div className="p-3.5 rounded-2xl bg-indigo-500/15 border border-indigo-500/30 text-xs text-indigo-300 font-semibold leading-relaxed">
                    ✨ {aiRecommendationNote}
                  </div>
                )}
              </div>

              {/* INTERACTIVE STADIUM SVG */}
              <div className={`rounded-3xl border p-5 sm:p-6 ${cardBg}`}>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div>
                    <h2 className="text-lg font-extrabold">{t.stadiumMapTitle}</h2>
                    <p className={`text-xs ${subtleText}`}>{t.stadiumMapHint}</p>
                  </div>

                  <button
                    onClick={() => setPreviewStand(activeStand)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 hover:bg-indigo-500 hover:text-white text-xs font-extrabold transition-all"
                  >
                    <Eye className="w-4 h-4" />
                    <span>{t.viewFromSeatBtn}</span>
                  </button>
                </div>

                <div className="w-full max-w-2xl mx-auto py-2 select-none">
                  <svg viewBox="0 0 600 420" className="w-full h-auto drop-shadow-xl">
                    <rect
                      x="20"
                      y="15"
                      width="560"
                      height="390"
                      rx="120"
                      fill={darkMode ? '#0B1120' : '#E2E8F0'}
                      stroke={darkMode ? '#1E293B' : '#CBD5E1'}
                      strokeWidth="4"
                    />

                    {/* NORTH STAND */}
                    <g
                      onClick={() => setActiveStandId('cat3_n')}
                      onMouseEnter={() => setHoveredStand(STADIUM_STANDS[4])}
                      onMouseLeave={() => setHoveredStand(null)}
                      className="cursor-pointer transition-opacity hover:opacity-90"
                    >
                      <path
                        d="M 160 32 L 440 32 L 410 85 L 190 85 Z"
                        fill={activeStand.id === 'cat3_n' ? '#8B5CF6' : '#8B5CF688'}
                        stroke={activeStand.id === 'cat3_n' ? '#FFFFFF' : 'transparent'}
                        strokeWidth="3"
                      />
                      <text x="300" y="63" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="bold">
                        {t.cat3North} ({getStandPrice(STADIUM_STANDS[4])})
                      </text>
                    </g>

                    {/* SOUTH STAND */}
                    <g
                      onClick={() => setActiveStandId('cat3_s')}
                      onMouseEnter={() => setHoveredStand(STADIUM_STANDS[5])}
                      onMouseLeave={() => setHoveredStand(null)}
                      className="cursor-pointer transition-opacity hover:opacity-90"
                    >
                      <path
                        d="M 190 335 L 410 335 L 440 388 L 160 388 Z"
                        fill={activeStand.id === 'cat3_s' ? '#EC4899' : '#EC489988'}
                        stroke={activeStand.id === 'cat3_s' ? '#FFFFFF' : 'transparent'}
                        strokeWidth="3"
                      />
                      <text x="300" y="366" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="bold">
                        {t.cat3South} ({getStandPrice(STADIUM_STANDS[5])})
                      </text>
                    </g>

                    {/* VIP BOX */}
                    <g
                      onClick={() => setActiveStandId('vip')}
                      onMouseEnter={() => setHoveredStand(STADIUM_STANDS[0])}
                      onMouseLeave={() => setHoveredStand(null)}
                      className="cursor-pointer transition-opacity hover:opacity-90"
                    >
                      <rect
                        x="42"
                        y="115"
                        width="44"
                        height="190"
                        rx="14"
                        fill={activeStand.id === 'vip' ? '#F59E0B' : '#F59E0B99'}
                        stroke={activeStand.id === 'vip' ? '#FFFFFF' : 'transparent'}
                        strokeWidth="3"
                      />
                      <text
                        x="64"
                        y="210"
                        textAnchor="middle"
                        fill="#090D16"
                        fontSize="11"
                        fontWeight="900"
                        transform="rotate(-90 64 210)"
                      >
                        VIP ({getStandPrice(STADIUM_STANDS[0])})
                      </text>
                    </g>

                    {/* CAT 1 WEST */}
                    <g
                      onClick={() => setActiveStandId('cat1_w')}
                      onMouseEnter={() => setHoveredStand(STADIUM_STANDS[1])}
                      onMouseLeave={() => setHoveredStand(null)}
                      className="cursor-pointer transition-opacity hover:opacity-90"
                    >
                      <rect
                        x="94"
                        y="105"
                        width="52"
                        height="210"
                        rx="10"
                        fill={activeStand.id === 'cat1_w' ? '#10B981' : '#10B98188'}
                        stroke={activeStand.id === 'cat1_w' ? '#FFFFFF' : 'transparent'}
                        strokeWidth="3"
                      />
                      <text
                        x="120"
                        y="210"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="11"
                        fontWeight="bold"
                        transform="rotate(-90 120 210)"
                      >
                        CAT 1 R ({getStandPrice(STADIUM_STANDS[1])})
                      </text>
                    </g>

                    {/* CAT 1 EAST */}
                    <g
                      onClick={() => setActiveStandId('cat1_e')}
                      onMouseEnter={() => setHoveredStand(STADIUM_STANDS[2])}
                      onMouseLeave={() => setHoveredStand(null)}
                      className="cursor-pointer transition-opacity hover:opacity-90"
                    >
                      <rect
                        x="454"
                        y="105"
                        width="52"
                        height="210"
                        rx="10"
                        fill={activeStand.id === 'cat1_e' ? '#10B981' : '#10B98188'}
                        stroke={activeStand.id === 'cat1_e' ? '#FFFFFF' : 'transparent'}
                        strokeWidth="3"
                      />
                      <text
                        x="480"
                        y="210"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="11"
                        fontWeight="bold"
                        transform="rotate(90 480 210)"
                      >
                        CAT 1 L ({getStandPrice(STADIUM_STANDS[2])})
                      </text>
                    </g>

                    {/* CAT 2 */}
                    <g
                      onClick={() => setActiveStandId('cat2_n')}
                      onMouseEnter={() => setHoveredStand(STADIUM_STANDS[3])}
                      onMouseLeave={() => setHoveredStand(null)}
                      className="cursor-pointer transition-opacity hover:opacity-90"
                    >
                      <rect
                        x="514"
                        y="115"
                        width="44"
                        height="190"
                        rx="14"
                        fill={activeStand.id === 'cat2_n' ? '#3B82F6' : '#3B82F688'}
                        stroke={activeStand.id === 'cat2_n' ? '#FFFFFF' : 'transparent'}
                        strokeWidth="3"
                      />
                      <text
                        x="536"
                        y="210"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="11"
                        fontWeight="bold"
                        transform="rotate(90 536 210)"
                      >
                        CAT 2 ({getStandPrice(STADIUM_STANDS[3])})
                      </text>
                    </g>

                    {/* PITCH */}
                    <g>
                      <rect x="165" y="102" width="270" height="216" rx="12" fill="#065F46" stroke="#34D399" strokeWidth="2.5" />
                      <line x1="165" y1="210" x2="435" y2="210" stroke="#A7F3D0" strokeWidth="1.5" strokeOpacity="0.6" />
                      <circle cx="300" cy="210" r="32" fill="none" stroke="#A7F3D0" strokeWidth="1.5" strokeOpacity="0.6" />
                      <circle cx="300" cy="210" r="3" fill="#A7F3D0" />
                      <rect x="235" y="102" width="130" height="36" fill="none" stroke="#A7F3D0" strokeWidth="1.5" strokeOpacity="0.6" />
                      <rect x="235" y="282" width="130" height="36" fill="none" stroke="#A7F3D0" strokeWidth="1.5" strokeOpacity="0.6" />
                      <text x="300" y="214" textAnchor="middle" fill="#ECFDF5" fontSize="11" fontWeight="bold" opacity="0.65">
                        {hoveredStand ? t[hoveredStand.nameKey] : t.pitchLabel}
                      </text>
                    </g>
                  </svg>
                </div>

                {/* Stand Quick Pills */}
                <div className="flex flex-wrap justify-center gap-2 pt-3 border-t border-slate-500/15">
                  {STADIUM_STANDS.map((stand) => (
                    <button
                      key={stand.id}
                      onClick={() => setActiveStandId(stand.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all ${
                        activeStand.id === stand.id
                          ? 'border-emerald-500 bg-emerald-500/15 text-emerald-400'
                          : `${darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-slate-100'} ${subtleText}`
                      }`}
                    >
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: stand.color }}></span>
                      <span>{t[stand.nameKey]}</span>
                      <span className="opacity-75">({getStandPrice(stand)})</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* SEAT MATRIX */}
              <div className={`rounded-3xl border p-5 sm:p-6 space-y-5 ${cardBg}`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base sm:text-lg font-extrabold flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: activeStand.color }}></span>
                      {t[activeStand.nameKey]}
                    </h3>
                    <p className={`text-xs ${subtleText}`}>
                      {activeStand.gate} • {getStandPrice(activeStand)} {t.currency} / {t.seat}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold">
                    <span className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded bg-emerald-500/20 border border-emerald-500"></span>
                      {t.legendAvailable}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded bg-amber-500 border border-amber-400"></span>
                      {t.legendSelected}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded bg-orange-500/40 border border-orange-500 animate-pulse"></span>
                      {t.legendLiveLock}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded bg-sky-500/30 border border-sky-400"></span>
                      {t.legendWheelchair}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded bg-slate-600/40 border border-slate-600"></span>
                      {t.legendOccupied}
                    </span>
                  </div>
                </div>

                <div className="w-3/4 mx-auto py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-center text-[11px] font-bold text-emerald-500 tracking-widest">
                  ▲ {t.pitchLabel} ▲
                </div>

                <div className="overflow-x-auto pb-2">
                  <div className="min-w-[440px] space-y-2.5">
                    {activeStand.rows.map((rowLetter) => (
                      <div key={rowLetter} className="flex items-center justify-center gap-2">
                        <span className={`w-12 text-xs font-bold ${subtleText}`}>
                          {t.row} {rowLetter}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {Array.from({ length: activeStand.cols }, (_, i) => i + 1).map((colNum) => {
                            const occupied = isSeatOccupied(selectedMatch.id, activeStand.id, rowLetter, colNum);
                            const uid = `${activeStand.id}-${rowLetter}-${colNum}`;
                            const isSelected = selectedSeats.some((s) => s.uid === uid);
                            const isLiveLocked = !isSelected && liveLockedSeats.includes(uid);
                            const isWheelchair = isWheelchairSeat(activeStand.id, rowLetter, colNum);

                            return (
                              <button
                                key={colNum}
                                disabled={occupied || isLiveLocked}
                                onClick={() => handleToggleSeat(activeStand, rowLetter, colNum)}
                                title={
                                  isWheelchair
                                    ? t.legendWheelchair
                                    : isLiveLocked
                                    ? t.legendLiveLock
                                    : `${t.seat} ${colNum}`
                                }
                                className={`w-8 h-8 rounded-lg text-xs font-bold transition-all flex items-center justify-center ${
                                  occupied
                                    ? 'bg-slate-700/30 border border-slate-700/50 text-slate-600 cursor-not-allowed'
                                    : isLiveLocked
                                    ? 'bg-orange-500/25 border border-orange-500 text-orange-400 cursor-not-allowed animate-pulse'
                                    : isSelected
                                    ? 'bg-amber-500 text-slate-950 border border-amber-300 scale-110 shadow-md shadow-amber-500/30'
                                    : isWheelchair
                                    ? 'bg-sky-500/25 border border-sky-400 text-sky-300 hover:bg-sky-400 hover:text-slate-950'
                                    : 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500 hover:text-slate-950'
                                }`}
                              >
                                {isWheelchair ? <Accessibility className="w-3.5 h-3.5" /> : colNum}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT 4 COLS: STICKY CART */}
            <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
              <div className={`rounded-3xl border p-5 sm:p-6 space-y-5 ${cardBg}`}>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-extrabold">{t.cartTitle}</h3>
                  {selectedSeats.length > 0 && (
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 text-amber-400 text-xs font-bold tabular-nums">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{formatTimer(reservationSeconds)}</span>
                    </div>
                  )}
                </div>

                {selectedSeats.length === 0 ? (
                  <div className="py-10 text-center space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-slate-500/10 mx-auto flex items-center justify-center text-slate-400">
                      <Ticket className="w-6 h-6" />
                    </div>
                    <p className={`text-xs sm:text-sm leading-relaxed ${subtleText}`}>{t.noSeatsSelected}</p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                      {selectedSeats.map((s) => {
                        const standObj = STADIUM_STANDS.find((st) => st.id === s.standId) || activeStand;
                        return (
                          <div
                            key={s.uid}
                            className={`p-3 rounded-xl border flex items-center justify-between gap-2 ${
                              darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-slate-50 border-slate-200'
                            }`}
                          >
                            <div>
                              <div className="flex items-center gap-1.5">
                                <p className="text-xs font-bold text-emerald-500">{t[s.standNameKey]}</p>
                                {s.wheelchair && <Accessibility className="w-3.5 h-3.5 text-sky-400" />}
                              </div>
                              <p className="text-xs font-semibold mt-0.5">
                                {t.row} <span className="font-black">{s.row}</span> • {t.seat}{' '}
                                <span className="font-black">{s.seat}</span>
                              </p>
                              <button
                                onClick={() => setPreviewStand(standObj)}
                                className="mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-indigo-400 hover:underline"
                              >
                                <Eye className="w-3 h-3" />
                                <span>{t.viewFromSeatBtn}</span>
                              </button>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-extrabold">
                                {s.price} {t.currency}
                              </span>
                              <button
                                onClick={() => setSelectedSeats((prev) => prev.filter((item) => item.uid !== s.uid))}
                                className="p-1 rounded-lg text-slate-400 hover:text-red-400"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="pt-4 border-t border-slate-500/15 space-y-2 text-xs sm:text-sm">
                      {loyaltyDiscountAmount > 0 && (
                        <div className="flex justify-between text-amber-400 font-bold">
                          <span>{t.loyaltyDiscountLabel}</span>
                          <span>
                            -{loyaltyDiscountAmount} {t.currency}
                          </span>
                        </div>
                      )}
                      <div className={`flex justify-between ${subtleText}`}>
                        <span>{t.serviceFee}</span>
                        <span>
                          {serviceFee} {t.currency}
                        </span>
                      </div>
                      <div className="flex justify-between text-base font-black pt-1">
                        <span>{t.totalAmount}</span>
                        <span className="text-emerald-500">
                          {Math.max(0, seatsSubtotal - loyaltyDiscountAmount + serviceFee)} {t.currency}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => setShowCheckoutModal(true)}
                      className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm shadow-lg shadow-emerald-500/25 transition-all"
                    >
                      {t.proceedCheckout} ({selectedSeats.length})
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </main>
      )}

      {/* ==========================================
          VIEW 4: DIGITAL TICKET WALLET (OFFLINE + LIVE F&B TRACKER + REFUND + TRANSFER)
      ========================================== */}
      {activeTab === 'tickets' && (
        <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-2xl font-extrabold flex items-center gap-2.5">
                <QrCode className="w-6 h-6 text-emerald-500" />
                <span>{t.myTicketsTitle}</span>
              </h2>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-500">
                <WifiOff className="w-3.5 h-3.5" />
                {t.offlineReady}
              </span>
            </div>

            <button
              onClick={() => setActiveTab('matches')}
              className="px-4 py-2 rounded-xl bg-emerald-500/15 text-emerald-500 text-xs sm:text-sm font-bold hover:bg-emerald-500/25"
            >
              {t.browseMatches}
            </button>
          </div>

          {walletBannerMsg && (
            <div className="rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 px-4 py-3 text-xs sm:text-sm font-bold">
              {walletBannerMsg}
            </div>
          )}

          {bookedTickets.length === 0 ? (
            <div className={`rounded-3xl border p-12 text-center space-y-4 ${cardBg}`}>
              <Ticket className="w-12 h-12 mx-auto text-slate-400" />
              <p className={subtleText}>{t.noTicketsYet}</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {bookedTickets.map((ticket) => {
                const currentStep = ticket.fbDeliveryStep || 0;
                return (
                  <div
                    key={ticket.ticketCode}
                    className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#111827] to-[#064E3B] text-white border border-emerald-500/30 shadow-2xl flex flex-col justify-between"
                  >
                    <div className="p-5 sm:p-6 border-b border-dashed border-white/20 space-y-4">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">
                          {ticket.match.competition[lang]}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {ticket.insured && (
                            <span className="px-2 py-0.5 rounded bg-amber-500/25 text-amber-300 text-[10px] font-bold">
                              {t.insuredBadge}
                            </span>
                          )}
                          {ticket.transferred && (
                            <span className="px-2 py-0.5 rounded bg-indigo-500/30 text-indigo-300 text-[10px] font-bold">
                              {t.transferredBadge}
                            </span>
                          )}
                          <span className="font-mono text-slate-400">{ticket.ticketCode}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1">
                        <div>
                          <p className="text-lg font-black">{ticket.match.homeTeam[lang]}</p>
                          <p className="text-xs text-slate-400">VS {ticket.match.awayTeam[lang]}</p>
                        </div>
                        <div className="text-end text-xs text-slate-300 space-y-1">
                          <p className="font-bold text-emerald-400">{ticket.match.stadium[lang]}</p>
                          <p>
                            {ticket.match.date} • {ticket.match.time}
                          </p>
                        </div>
                      </div>

                      {/* Smart Gate Routing Strip */}
                      <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <div className="flex items-center gap-1.5 text-emerald-300 font-bold">
                          <Navigation className="w-3.5 h-3.5 shrink-0" />
                          <span>
                            {t.gateRouteLabel}: {ticket.routeHint || 'Main Gate Plaza'}
                          </span>
                        </div>
                        <span className="text-amber-300 font-bold">
                          {t.bestArrivalLabel}: {ticket.arrivalWindow || '19:15'}
                        </span>
                      </div>

                      {/* In-Seat Pre-Ordered Meal & Live 4-Step Delivery Tracker */}
                      {ticket.fbSummary ? (
                        <div className="p-3 rounded-2xl bg-amber-500/15 border border-amber-500/30 space-y-2.5">
                          <div className="flex items-center justify-between gap-2 text-[11px] text-amber-200 font-bold">
                            <span className="flex items-center gap-1.5">
                              <Utensils className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                              <span>{ticket.fbSummary}</span>
                            </span>
                          </div>

                          {/* 4-Step Live Delivery Tracker */}
                          <div className="pt-1 space-y-1.5">
                            <div className="flex items-center justify-between text-[10px] text-amber-300/90 font-bold">
                              <span>{t.fbTrackerTitle}</span>
                              {currentStep < 4 && (
                                <button
                                  onClick={() => handleAdvanceFbStep(ticket.ticketCode)}
                                  className="px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-extrabold hover:bg-amber-400 transition-all"
                                >
                                  {t.fbSimulateNextBtn}
                                </button>
                              )}
                            </div>

                            <div className="grid grid-cols-4 gap-1 text-center">
                              {[
                                { step: 1, label: t.fbStep1 },
                                { step: 2, label: t.fbStep2 },
                                { step: 3, label: t.fbStep3 },
                                { step: 4, label: t.fbStep4 }
                              ].map((st) => {
                                const done = currentStep >= st.step;
                                return (
                                  <div key={st.step} className="space-y-1">
                                    <div
                                      className={`h-1.5 rounded-full transition-all ${
                                        done ? 'bg-amber-400' : 'bg-white/15'
                                      }`}
                                    />
                                    <span
                                      className={`block text-[9px] font-bold ${
                                        done ? 'text-amber-200' : 'text-slate-400'
                                      }`}
                                    >
                                      {st.label}
                                    </span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      ) : null}
                    </div>

                    {/* Bottom Stub with QR + Post-Order F&B + Transfer + Refund Actions */}
                    <div className="p-5 sm:p-6 bg-slate-950/60 flex items-center justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          {ticket.checkedIn ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-red-400">
                              <Ban className="w-3.5 h-3.5" />
                              {t.usedPass}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400">
                              <ShieldCheck className="w-3.5 h-3.5" />
                              {t.verifiedPass}
                            </span>
                          )}
                          {ticket.wheelchair && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 text-[10px] font-bold">
                              <Accessibility className="w-3 h-3" />
                              {t.wheelchairBadge}
                            </span>
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-extrabold">{ticket.fanName}</p>
                          <p className="text-xs font-mono text-slate-400">
                            FAN ID: {ticket.fanId} • {t.row} {ticket.row} / {t.seat} {ticket.seat}
                          </p>
                        </div>

                        {!ticket.checkedIn && (
                          <div className="flex flex-wrap items-center gap-1.5 pt-1">
                            <button
                              onClick={() => {
                                setPostOrderTicket(ticket);
                                setPostFbCart({});
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-[11px] font-bold text-amber-300 transition-all"
                            >
                              <Utensils className="w-3 h-3" />
                              <span>{t.fbAddPostBtn}</span>
                            </button>

                            <button
                              onClick={() => setTransferTicket(ticket)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-bold text-white transition-all"
                            >
                              <Send className="w-3 h-3" />
                              <span>{t.transferBtn}</span>
                            </button>

                            {ticket.insured && (
                              <button
                                onClick={() => handleRefundTicket(ticket.ticketCode)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-[11px] font-bold text-red-300 transition-all"
                              >
                                <RotateCcw className="w-3 h-3" />
                                <span>{t.refundBtn}</span>
                              </button>
                            )}
                          </div>
                        )}
                      </div>

                      <StylizedQRCode value={`${ticket.ticketCode}|${ticket.fanId}`} size={92} used={ticket.checkedIn} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      )}

      {/* ==========================================
          VIEW 5: ORGANIZER DASHBOARD & GATE QR SCANNER
      ========================================== */}
      {activeTab === 'admin' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          <div className="space-y-1">
            <h2 className="text-2xl font-extrabold flex items-center gap-2.5">
              <LayoutDashboard className="w-6 h-6 text-amber-400" />
              <span>{t.adminTitle}</span>
            </h2>
            <p className={`text-xs sm:text-sm ${subtleText}`}>{t.adminSub}</p>
          </div>

          {/* KPI STATS ROW */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: t.statRevenue, val: `${adminStats.ticketRev.toLocaleString()} ${t.currency}`, color: 'text-emerald-500' },
              { label: t.statFbRevenue, val: `${adminStats.fbSales.toLocaleString()} ${t.currency}`, color: 'text-amber-400' },
              { label: t.statOccupancy, val: adminStats.occupancy, color: 'text-blue-400' },
              { label: t.statCheckedIn, val: adminStats.checkedInCount.toLocaleString(), color: 'text-purple-400' }
            ].map((stat, idx) => (
              <div key={idx} className={`rounded-2xl border p-5 space-y-1.5 ${cardBg}`}>
                <span className={`text-xs font-bold block ${subtleText}`}>{stat.label}</span>
                <span className={`text-xl sm:text-2xl font-black tabular-nums ${stat.color}`}>{stat.val}</span>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-12 gap-6">
            {/* LEFT 6 COLS: DYNAMIC PRICING + HEATMAP + CROWD FLOW */}
            <div className="lg:col-span-6 space-y-6">
              <div className={`rounded-3xl border p-6 flex items-center justify-between gap-4 ${cardBg}`}>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-amber-400" />
                    <h3 className="font-extrabold text-base">{t.dynamicPricingTitle}</h3>
                  </div>
                  <p className={`text-xs leading-relaxed ${subtleText}`}>{t.dynamicPricingDesc}</p>
                </div>

                <button
                  onClick={() => setSurgePricing(!surgePricing)}
                  className={`px-4 py-2.5 rounded-xl font-extrabold text-xs whitespace-nowrap transition-all ${
                    surgePricing
                      ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/25'
                      : 'bg-slate-700/40 text-slate-300 hover:bg-slate-700/60'
                  }`}
                >
                  {surgePricing ? t.surgeActive : t.surgeInactive}
                </button>
              </div>

              <div className={`rounded-3xl border p-6 space-y-4 ${cardBg}`}>
                <h3 className="font-extrabold text-base">{t.heatmapTitle}</h3>
                <div className="space-y-3.5">
                  {STADIUM_STANDS.map((stand) => (
                    <div key={stand.id} className="space-y-1.5">
                      <div className="flex justify-between text-xs font-bold">
                        <span>{t[stand.nameKey]}</span>
                        <span className="text-emerald-400">
                          {stand.occupancyPct}% • {getStandPrice(stand)} {t.currency}
                        </span>
                      </div>
                      <div className="w-full h-2.5 rounded-full bg-slate-700/30 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${stand.occupancyPct}%`,
                            backgroundColor: stand.occupancyPct > 90 ? '#F59E0B' : '#10B981'
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`rounded-3xl border p-6 space-y-4 ${cardBg}`}>
                <div className="flex items-center gap-2">
                  <Navigation className="w-5 h-5 text-emerald-400" />
                  <h3 className="font-extrabold text-base">{t.crowdFlowTitle}</h3>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {STADIUM_STANDS.map((stand) => {
                    const isHigh = stand.crowdLoad > 85;
                    const isMed = stand.crowdLoad > 60 && stand.crowdLoad <= 85;
                    return (
                      <div
                        key={stand.id}
                        className={`p-3 rounded-xl border text-xs space-y-1 ${
                          darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between font-extrabold">
                          <span>{stand.gate}</span>
                          <span className={isHigh ? 'text-red-400' : isMed ? 'text-amber-400' : 'text-emerald-400'}>
                            {stand.crowdLoad}%
                          </span>
                        </div>
                        <p className={`text-[11px] font-semibold ${isHigh ? 'text-red-400' : subtleText}`}>
                          {isHigh ? t.crowdHigh : isMed ? t.crowdMed : t.crowdLow}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT 6 COLS: LIVE GATE SECURITY QR SCANNER */}
            <div className="lg:col-span-6">
              <div className={`rounded-3xl border p-6 space-y-5 ${cardBg}`}>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center">
                      <ScanLine className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-base">{t.scannerTitle}</h3>
                      <p className={`text-xs ${subtleText}`}>{t.scannerDesc}</p>
                    </div>
                  </div>
                </div>

                {bookedTickets.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      const target = bookedTickets.find((tk) => !tk.checkedIn) || bookedTickets[0];
                      setScanInput(target.ticketCode);
                      setScanResult(null);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 hover:bg-indigo-500 hover:text-white text-xs font-extrabold transition-all"
                  >
                    ⚡ {t.quickFillBtn}
                  </button>
                )}

                <div className="space-y-2">
                  <label className="block text-xs font-bold">{t.selectTicketToScan}</label>
                  <select
                    value={scanInput}
                    onChange={(e) => {
                      setScanInput(e.target.value);
                      setScanResult(null);
                    }}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-mono focus:outline-none focus:border-emerald-500 ${
                      darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <option value="">-- {t.selectTicketToScan} --</option>
                    {bookedTickets.map((tk) => (
                      <option key={tk.ticketCode} value={tk.ticketCode}>
                        {tk.ticketCode} — {tk.fanName} ({tk.checkedIn ? 'USED' : 'ACTIVE'})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <input
                    type="text"
                    value={scanInput}
                    onChange={(e) => {
                      setScanInput(e.target.value);
                      setScanResult(null);
                    }}
                    placeholder={t.orEnterCode}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-mono uppercase focus:outline-none focus:border-emerald-500 ${
                      darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'
                    }`}
                  />
                </div>

                <button
                  onClick={() => handleScanTicket(scanInput)}
                  className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
                >
                  <ScanLine className="w-4 h-4" />
                  <span>{t.scanNowBtn}</span>
                </button>

                {scanResult && (
                  <div
                    className={`rounded-2xl border p-4 space-y-2 ${
                      scanResult.status === 'granted'
                        ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                        : 'bg-red-500/15 border-red-500/40 text-red-400'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-black text-sm">
                      {scanResult.status === 'granted' ? (
                        <Check className="w-5 h-5" />
                      ) : (
                        <AlertTriangle className="w-5 h-5" />
                      )}
                      <span>
                        {scanResult.status === 'granted'
                          ? t.scanGrantedTitle
                          : scanResult.status === 'used'
                          ? t.scanDeniedUsedTitle
                          : t.scanDeniedInvalidTitle}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed opacity-90">
                      {scanResult.status === 'granted'
                        ? t.scanGrantedMsg
                        : scanResult.status === 'used'
                        ? t.scanDeniedUsedMsg
                        : t.scanDeniedInvalidMsg}
                    </p>
                    {scanResult.ticket && (
                      <div className="pt-2 border-t border-white/10 text-xs font-mono text-white">
                        {scanResult.ticket.fanName} • {scanResult.ticket.gate} • {t.row} {scanResult.ticket.row} / {t.seat}{' '}
                        {scanResult.ticket.seat}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      )}

      {/* ==========================================
          FLOATING AI MATCHDAY CONCIERGE CHATBOT
      ========================================== */}
      <div className={`fixed bottom-5 z-50 ${isRTL ? 'left-5' : 'right-5'}`}>
        {chatOpen ? (
          <div
            className={`w-80 sm:w-96 rounded-3xl border shadow-2xl overflow-hidden flex flex-col ${
              darkMode ? 'bg-[#111827] border-slate-700 text-white' : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="p-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Bot className="w-5 h-5" />
                <div>
                  <h4 className="font-extrabold text-sm leading-tight">{t.chatTitle}</h4>
                  <p className="text-[11px] text-emerald-100">{t.chatSubtitle}</p>
                </div>
              </div>
              <button onClick={() => setChatOpen(false)} className="p-1.5 rounded-lg hover:bg-black/20">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 h-64 overflow-y-auto space-y-3 text-xs">
              <div className="p-3 rounded-2xl bg-emerald-500/15 border border-emerald-500/20 text-emerald-300 leading-relaxed">
                {t.chatWelcome}
              </div>

              {chatHistory.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-2xl leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-emerald-500 text-slate-950 font-bold'
                        : darkMode
                        ? 'bg-slate-800 text-slate-200'
                        : 'bg-slate-100 text-slate-800'
                    }`}
                  >
                    {msg.text}
                  </div>
                  {msg.showJump && (
                    <button
                      onClick={() => {
                        setChatOpen(false);
                        handleSelectMatch(MATCHES_DATA[2]);
                      }}
                      className="mt-1.5 px-3 py-1.5 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-[11px] hover:bg-amber-400"
                    >
                      {t.chatJumpCheapestBtn}
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="px-3 py-2 border-t border-slate-500/15 flex flex-wrap gap-1.5">
              {[
                { key: 'q1', label: t.chatQ1 },
                { key: 'q2', label: t.chatQ2 },
                { key: 'q3', label: t.chatQ3 },
                { key: 'q4', label: t.chatQ4 }
              ].map((chip) => (
                <button
                  key={chip.key}
                  onClick={() => handleChatPrompt(chip.key)}
                  className="px-2.5 py-1 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 text-[11px] font-bold transition-all"
                >
                  {chip.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleChatFreeText} className="p-2.5 border-t border-slate-500/15 flex items-center gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={t.chatInputPlaceholder}
                className={`flex-1 px-3 py-2 rounded-xl border text-xs focus:outline-none focus:border-emerald-500 ${
                  darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              />
              <button
                type="submit"
                className="p-2 rounded-xl bg-emerald-500 text-slate-950 hover:bg-emerald-400"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        ) : (
          <button
            onClick={() => setChatOpen(true)}
            className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-xl shadow-emerald-500/30 flex items-center justify-center hover:scale-105 transition-transform"
            title={t.chatTitle}
          >
            <MessageSquare className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* ==========================================
          MODALS (LOYALTY TIERS, VIEW FROM SEAT, CHECKOUT + CATEGORIZED F&B, POST-ORDER F&B, TRANSFER)
      ========================================== */}
      {/* LOYALTY TIERS MODAL */}
      {showLoyaltyModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-md rounded-3xl border p-6 space-y-5 shadow-2xl ${cardBg}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Crown className="w-5 h-5 text-amber-400" />
                <h3 className="text-lg font-extrabold">{t.loyaltyModalTitle}</h3>
              </div>
              <button onClick={() => setShowLoyaltyModal(false)} className="p-1.5 rounded-xl text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className={`text-xs leading-relaxed ${subtleText}`}>{t.loyaltyModalDesc}</p>

            <div className="p-4 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-between">
              <span className="text-xs font-bold text-amber-300">{t.loyaltyCurrentPts}</span>
              <span className="text-xl font-black text-amber-400">
                {loyaltyPoints.toLocaleString()} {t.loyaltyPts}
              </span>
            </div>

            <div className="space-y-2.5 text-xs">
              {[
                { name: t.loyaltyTierBronze, range: '0 - 499 pts', active: loyaltyPoints < 500 },
                { name: t.loyaltyTierSilver, range: '500 - 999 pts', active: loyaltyPoints >= 500 && loyaltyPoints < 1000 },
                { name: t.loyaltyTierGold, range: '1,000+ pts', active: loyaltyPoints >= 1000 }
              ].map((tier, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-xl border flex items-center justify-between ${
                    tier.active
                      ? 'border-amber-500 bg-amber-500/10 font-extrabold text-amber-300'
                      : `${darkMode ? 'border-slate-800' : 'border-slate-200'} ${subtleText}`
                  }`}
                >
                  <span>{tier.name}</span>
                  <span className="font-mono">{tier.range}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <ViewFromSeatModal
        stand={previewStand}
        match={selectedMatch}
        t={t}
        lang={lang}
        darkMode={darkMode}
        onClose={() => setPreviewStand(null)}
      />

      {/* CHECKOUT & CATEGORIZED IN-SEAT F&B PRE-ORDER & REFUND PROTECTION MODAL */}
      {showCheckoutModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className={`w-full max-w-lg rounded-3xl border p-6 space-y-4 shadow-2xl my-8 max-h-[90vh] overflow-y-auto ${cardBg}`}>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold">{t.checkoutTitle}</h3>
              <button onClick={() => setShowCheckoutModal(false)} className="p-1.5 rounded-xl text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmBooking} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">{t.fanNameLabel}</label>
                  <input
                    type="text"
                    required
                    value={fanName}
                    onChange={(e) => setFanName(e.target.value)}
                    placeholder={t.fanNamePlaceholder}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-emerald-500 ${
                      darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">{t.fanIdLabel}</label>
                  <input
                    type="text"
                    required
                    value={fanId}
                    onChange={(e) => setFanId(e.target.value)}
                    placeholder={t.fanIdPlaceholder}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-mono uppercase focus:outline-none focus:border-emerald-500 ${
                      darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'
                    }`}
                  />
                </div>
              </div>

              {/* CATEGORIZED IN-SEAT FOOD & BEVERAGE PRE-ORDER SECTION */}
              <div
                className={`p-4 rounded-2xl border space-y-3 ${
                  darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Utensils className="w-4 h-4 text-amber-400" />
                    <h4 className="text-xs font-extrabold">{t.fbSectionTitle}</h4>
                  </div>
                  {fbTotal > 0 && (
                    <span className="text-xs font-black text-amber-400">
                      +{fbTotal} {t.currency}
                    </span>
                  )}
                </div>
                <p className={`text-[11px] ${subtleText}`}>{t.fbSectionDesc}</p>

                {/* F&B Category Filter Tabs */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {[
                    { key: 'all', label: t.fbCatAll },
                    { key: 'meals', label: t.fbCatMeals },
                    { key: 'snacks', label: t.fbCatSnacks },
                    { key: 'drinks', label: t.fbCatDrinks }
                  ].map((cat) => (
                    <button
                      key={cat.key}
                      type="button"
                      onClick={() => setFbCategoryTab(cat.key)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                        fbCategoryTab === cat.key
                          ? 'bg-amber-500 text-slate-950'
                          : 'bg-slate-700/30 text-slate-300 hover:bg-slate-700/50'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
                  {filteredFbMenu.map((item) => {
                    const qty = fbCart[item.id] || 0;
                    return (
                      <div key={item.id} className="flex items-center justify-between text-xs py-1">
                        <div>
                          <span className="font-semibold block">{t[item.nameKey]}</span>
                          <span className="text-[10px] text-emerald-400 font-bold">
                            {item.price} {t.currency} • {item.cal} {t.calUnit}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateFbQty(item.id, -1)}
                            className="w-6 h-6 rounded-lg bg-slate-700/40 flex items-center justify-center hover:bg-slate-700"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-4 text-center font-bold">{qty}</span>
                          <button
                            type="button"
                            onClick={() => updateFbQty(item.id, 1)}
                            className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center hover:bg-emerald-500 hover:text-slate-950"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {fbTotal > 0 && (
                  <div className="pt-2 border-t border-slate-500/15 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span className="font-bold">{t.fbTimingLabel}</span>
                    <div className="flex gap-1.5">
                      {[
                        { key: 'kickoff', label: t.fbTimingKickoff },
                        { key: 'halftime', label: t.fbTimingHalftime }
                      ].map((slot) => (
                        <button
                          key={slot.key}
                          type="button"
                          onClick={() => setFbDeliverySlot(slot.key)}
                          className={`px-2.5 py-1 rounded-lg font-bold ${
                            fbDeliverySlot === slot.key
                              ? 'bg-amber-500 text-slate-950'
                              : 'bg-slate-700/40 text-slate-300'
                          }`}
                        >
                          {slot.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* FLEXIBLE CANCELLATION PROTECTION */}
              <div
                className={`p-3.5 rounded-2xl border ${
                  refundProtection
                    ? 'border-emerald-500/50 bg-emerald-500/10'
                    : darkMode
                    ? 'border-slate-800 bg-slate-900/60'
                    : 'border-slate-200 bg-slate-50'
                }`}
              >
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="flex items-center gap-2 text-xs font-extrabold text-emerald-400">
                    <ShieldAlert className="w-4 h-4" />
                    <span>{t.protectionTitle}</span>
                  </span>
                  <input
                    type="checkbox"
                    checked={refundProtection}
                    onChange={(e) => setRefundProtection(e.target.checked)}
                    className="w-4 h-4 accent-emerald-500"
                  />
                </label>
                <p className={`text-[11px] mt-1 leading-relaxed ${subtleText}`}>{t.protectionDesc}</p>
              </div>

              {/* Group Split-Bill Option */}
              {selectedSeats.length > 1 && (
                <div
                  className={`p-3.5 rounded-2xl border space-y-2.5 ${
                    splitBillMode
                      ? 'border-indigo-500 bg-indigo-500/10'
                      : darkMode
                      ? 'border-slate-800 bg-slate-900/60'
                      : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <label className="flex items-center justify-between cursor-pointer">
                    <span className="flex items-center gap-2 text-xs font-extrabold text-indigo-400">
                      <Split className="w-4 h-4" />
                      <span>{t.splitBillToggle}</span>
                    </span>
                    <input
                      type="checkbox"
                      checked={splitBillMode}
                      onChange={(e) => setSplitBillMode(e.target.checked)}
                      className="w-4 h-4 accent-indigo-500"
                    />
                  </label>
                  <p className={`text-[11px] leading-relaxed ${subtleText}`}>{t.splitBillDesc}</p>

                  {splitBillMode && (
                    <div className="space-y-1.5 pt-1">
                      {selectedSeats.map((s, idx) => {
                        const shareAmount = s.price + 15;
                        const shareUrl = `https://stadiapass.app/pay/${s.uid}`;
                        return (
                          <div
                            key={s.uid}
                            className="flex items-center justify-between gap-2 text-[11px] bg-black/25 px-2.5 py-1.5 rounded-lg"
                          >
                            <span className="font-bold">
                              #{idx + 1} ({t.row} {s.row}/{s.seat}):{' '}
                              <span className="text-emerald-400">
                                {shareAmount} {t.currency}
                              </span>
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                if (navigator.clipboard) navigator.clipboard.writeText(shareUrl);
                                setCopiedLinkIdx(idx);
                                setTimeout(() => setCopiedLinkIdx(null), 1800);
                              }}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-indigo-500 text-white font-bold"
                            >
                              <Copy className="w-3 h-3" />
                              <span>{copiedLinkIdx === idx ? t.copied : t.copyLink}</span>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold mb-1.5">{t.paymentMethod}</label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 ${
                      paymentMethod === 'card'
                        ? 'border-emerald-500 bg-emerald-500/15 text-emerald-400'
                        : `${darkMode ? 'border-slate-800' : 'border-slate-200'} ${subtleText}`
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>{t.payCard}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('wallet')}
                    className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 ${
                      paymentMethod === 'wallet'
                        ? 'border-emerald-500 bg-emerald-500/15 text-emerald-400'
                        : `${darkMode ? 'border-slate-800' : 'border-slate-200'} ${subtleText}`
                    }`}
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>{t.payWallet}</span>
                  </button>
                </div>
              </div>

              {formError && <p className="text-xs text-red-400 font-semibold">{formError}</p>}

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm shadow-lg shadow-emerald-500/25"
              >
                {t.confirmBooking} • {grandTotal} {t.currency}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* POST-BOOKING ADD F&B TO EXISTING SEAT MODAL */}
      {postOrderTicket && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-md rounded-3xl border p-6 space-y-4 shadow-2xl ${cardBg}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Utensils className="w-5 h-5 text-amber-400" />
                <h3 className="text-base font-extrabold">{t.fbPostModalTitle}</h3>
              </div>
              <button onClick={() => setPostOrderTicket(null)} className="p-1.5 rounded-xl text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-emerald-400 font-bold">
              {postOrderTicket.gate} • {t.row} {postOrderTicket.row} / {t.seat} {postOrderTicket.seat}
            </p>

            <form onSubmit={handleConfirmPostFbOrder} className="space-y-4">
              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {FB_MENU_ITEMS.map((item) => {
                  const qty = postFbCart[item.id] || 0;
                  return (
                    <div key={item.id} className="flex items-center justify-between text-xs py-1">
                      <div>
                        <span className="font-semibold block">{t[item.nameKey]}</span>
                        <span className="text-[10px] text-emerald-400 font-bold">
                          {item.price} {t.currency}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updatePostFbQty(item.id, -1)}
                          className="w-6 h-6 rounded-lg bg-slate-700/40 flex items-center justify-center"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-4 text-center font-bold">{qty}</span>
                        <button
                          type="button"
                          onClick={() => updatePostFbQty(item.id, 1)}
                          className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-500/15">
                <span className="font-bold">{t.fbTimingLabel}</span>
                <div className="flex gap-1.5">
                  {[
                    { key: 'kickoff', label: t.fbTimingKickoff },
                    { key: 'halftime', label: t.fbTimingHalftime }
                  ].map((slot) => (
                    <button
                      key={slot.key}
                      type="button"
                      onClick={() => setPostFbSlot(slot.key)}
                      className={`px-2.5 py-1 rounded-lg font-bold ${
                        postFbSlot === slot.key ? 'bg-amber-500 text-slate-950' : 'bg-slate-700/40 text-slate-300'
                      }`}
                    >
                      {slot.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={postFbTotal === 0}
                className="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-extrabold text-sm"
              >
                {t.fbConfirmPostBtn} • {postFbTotal} {t.currency}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TRANSFER TICKET TO FRIEND MODAL */}
      {transferTicket && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-md rounded-3xl border p-6 space-y-5 shadow-2xl ${cardBg}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <RefreshCw className="w-5 h-5 text-indigo-400" />
                <h3 className="text-lg font-extrabold">{t.transferModalTitle}</h3>
              </div>
              <button onClick={() => setTransferTicket(null)} className="p-1.5 rounded-xl text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className={`text-xs leading-relaxed ${subtleText}`}>{t.transferDesc}</p>

            <form onSubmit={handleConfirmTransfer} className="space-y-4">
              <div>
                <label className="block text-xs font-bold mb-1.5">{t.newFanName}</label>
                <input
                  type="text"
                  required
                  value={transferName}
                  onChange={(e) => setTransferName(e.target.value)}
                  placeholder="Youssef Khaled"
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-indigo-500 ${
                    darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1.5">{t.newFanId}</label>
                <input
                  type="text"
                  required
                  value={transferFanId}
                  onChange={(e) => setTransferFanId(e.target.value)}
                  placeholder="EG-551920"
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-mono uppercase focus:outline-none focus:border-indigo-500 ${
                    darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-indigo-500 hover:bg-indigo-400 text-white font-extrabold text-sm shadow-lg shadow-indigo-500/25"
              >
                {t.confirmTransfer}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
