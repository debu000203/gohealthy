// SAMPLE menu, packages and discount codes, used until the real menu is added.
// Once the Google Sheet is set up, the sheet replaces this file.
window.MENU = {
  categories: [
    { id: 'salads', name_en: 'Salads', name_bn: 'সালাদ', icon: '🥗' },
    { id: 'boxes', name_en: 'Lunch & dinner boxes', name_bn: 'লাঞ্চ ও ডিনার বক্স', icon: '🍱' },
    { id: 'diet', name_en: 'Diet meals', name_bn: 'ডায়েট মিল', icon: '🥦' },
    { id: 'snacks', name_en: 'Healthy snacks', name_bn: 'স্বাস্থ্যকর স্ন্যাকস', icon: '🍎' }
  ],

  items: [
    { id: 'caesar', category: 'salads', name_en: 'Grilled Chicken Caesar Salad', name_bn: 'গ্রিলড চিকেন সিজার সালাদ', desc_en: 'Lettuce, grilled chicken, light yogurt dressing', desc_bn: 'লেটুস, গ্রিলড চিকেন, হালকা দইয়ের ড্রেসিং', price: 380, kcal: 320 },
    { id: 'quinoa', category: 'salads', name_en: 'Chickpea & Quinoa Salad', name_bn: 'ছোলা ও কিনোয়া সালাদ', desc_en: 'Chickpeas, quinoa, cucumber, lemon', desc_bn: 'ছোলা, কিনোয়া, শসা, লেবু', price: 320, kcal: 290 },
    { id: 'greek', category: 'salads', name_en: 'Greek Salad', name_bn: 'গ্রিক সালাদ', desc_en: 'Tomato, cucumber, olives, feta', desc_bn: 'টমেটো, শসা, জলপাই, ফেটা চিজ', price: 280, kcal: 210 },
    { id: 'brownrice', category: 'boxes', name_en: 'Grilled Chicken with Brown Rice', name_bn: 'ব্রাউন রাইস ও গ্রিলড চিকেন', desc_en: 'Brown rice, grilled chicken, sautéed vegetables', desc_bn: 'ব্রাউন রাইস, গ্রিলড চিকেন, ভাজা সবজি', price: 350, kcal: 520 },
    { id: 'fish', category: 'boxes', name_en: 'Fish with Steamed Vegetables', name_bn: 'ভাপানো সবজি ও মাছ', desc_en: 'Lightly spiced fish, steamed vegetables', desc_bn: 'হালকা মসলার মাছ, ভাপানো সবজি', price: 380, kcal: 450 },
    { id: 'stirfry', category: 'boxes', name_en: 'Chicken Vegetable Stir-fry', name_bn: 'চিকেন ভেজিটেবল স্টার-ফ্রাই', desc_en: 'Chicken and mixed vegetables, little oil', desc_bn: 'চিকেন ও মিক্সড সবজি, কম তেলে', price: 340, kcal: 480 },
    { id: 'keto', category: 'diet', name_en: 'Keto Chicken Bowl', name_bn: 'কিটো চিকেন বোল', desc_en: 'No rice, high protein, healthy fats', desc_bn: 'ভাত ছাড়া, বেশি প্রোটিন, স্বাস্থ্যকর ফ্যাট', price: 420, kcal: 480 },
    { id: 'lentil', category: 'diet', name_en: 'Lentil Bowl (diabetes friendly)', name_bn: 'ডাল বোল (ডায়াবেটিস-বান্ধব)', desc_en: 'Lentils, vegetables, low sugar', desc_bn: 'ডাল, সবজি, কম চিনি', price: 300, kcal: 400 },
    { id: 'omelette', category: 'diet', name_en: 'Egg White Omelette', name_bn: 'ডিমের সাদা অংশের অমলেট', desc_en: 'Egg whites, spinach, whole-wheat toast', desc_bn: 'ডিমের সাদা অংশ, পালং শাক, আটার টোস্ট', price: 220, kcal: 250 },
    { id: 'fruit', category: 'snacks', name_en: 'Fresh Fruit Bowl', name_bn: 'তাজা ফলের বাটি', desc_en: 'Seasonal fruit', desc_bn: 'মৌসুমি ফল', price: 180, kcal: 150 },
    { id: 'parfait', category: 'snacks', name_en: 'Oats & Yogurt Parfait', name_bn: 'ওটস ও দই পারফে', desc_en: 'Oats, yogurt, honey, fruit', desc_bn: 'ওটস, দই, মধু, ফল', price: 200, kcal: 260 }
  ],

  packages: [
    { id: 'weightloss', name_en: 'Weight Loss Package', name_bn: 'ওয়েট লস প্যাকেজ', desc_en: 'Low-calorie meals to help you lose weight.', desc_bn: 'ওজন কমাতে কম ক্যালরির খাবার।', days: 7, meals_en: 'Lunch + Dinner', meals_bn: 'দুপুর + রাত', price: 4500 },
    { id: 'gym', name_en: 'Gym Fitness Package', name_bn: 'জিম ফিটনেস প্যাকেজ', desc_en: 'Balanced meals for people who train.', desc_bn: 'যারা ব্যায়াম করেন তাদের জন্য সুষম খাবার।', days: 7, meals_en: 'Lunch + Dinner', meals_bn: 'দুপুর + রাত', price: 5000 },
    { id: 'protein', name_en: 'High Protein Package', name_bn: 'হাই প্রোটিন প্যাকেজ', desc_en: 'Extra protein to build muscle.', desc_bn: 'মাসল বাড়াতে বেশি প্রোটিন।', days: 7, meals_en: 'Lunch + Dinner', meals_bn: 'দুপুর + রাত', price: 5500 },
    { id: 'office', name_en: 'Office Lunch Package', name_bn: 'অফিস লাঞ্চ প্যাকেজ', desc_en: 'A healthy lunch delivered to your office.', desc_bn: 'অফিসে পৌঁছে যাবে স্বাস্থ্যকর দুপুরের খাবার।', days: 7, meals_en: 'Lunch', meals_bn: 'দুপুর', price: 2400 },
    { id: 'healthy7', name_en: '7-Day Healthy Meal Package', name_bn: '৭ দিনের হেলদি মিল প্যাকেজ', desc_en: 'A week of fresh, healthy meals.', desc_bn: 'এক সপ্তাহের তাজা, স্বাস্থ্যকর খাবার।', days: 7, meals_en: 'Lunch + Dinner', meals_bn: 'দুপুর + রাত', price: 4200 },
    { id: 'healthy15', name_en: '15-Day Healthy Meal Package', name_bn: '১৫ দিনের হেলদি মিল প্যাকেজ', desc_en: 'Two weeks of fresh, healthy meals.', desc_bn: 'দুই সপ্তাহের তাজা, স্বাস্থ্যকর খাবার।', days: 15, meals_en: 'Lunch + Dinner', meals_bn: 'দুপুর + রাত', price: 8000 },
    { id: 'transform30', name_en: '30-Day Transformation Package', name_bn: '৩০ দিনের ট্রান্সফরমেশন প্যাকেজ', desc_en: 'A full month plan for real change.', desc_bn: 'সত্যিকারের পরিবর্তনের জন্য পুরো এক মাসের প্ল্যান।', days: 30, meals_en: 'Breakfast + Lunch + Dinner', meals_bn: 'সকাল + দুপুর + রাত', price: 15000 },
    { id: 'custom', name_en: 'Custom Calorie Meal Package', name_bn: 'কাস্টম ক্যালরি মিল প্যাকেজ', desc_en: 'Tell us your goal and calories. We plan your meals.', desc_bn: 'আপনার লক্ষ্য ও ক্যালরি জানান, আমরা খাবার সাজিয়ে দেব।', days: null, meals_en: 'You choose', meals_bn: 'আপনি ঠিক করবেন', price: null, custom: true }
  ],

  // code: what customers type. type: percent or fixed (taka). applies: all, items or packages. expires: YYYY-MM-DD or empty.
  codes: [
    { code: 'WELCOME10', type: 'percent', value: 10, applies: 'all', expires: '' }
  ]
};
