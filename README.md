# 🍽️ مطبخك | Matbakhak

> تطبيق وصفات الطبخ الخليجي والعالمي بـ 5 لغات  
> Gulf & International Recipes App in 5 Languages

---

## 🌍 اللغات المدعومة | Supported Languages

| الرمز | اللغة | Language |
|-------|-------|----------|
| `ar` | العربية | Arabic |
| `en` | الإنجليزية | English |
| `fil` | الفلبينية | Filipino (Tagalog) |
| `bn` | البنغالية | Bengali |
| `si` | السيريلانكية | Sinhala |

---

## 📦 هيكل المشروع | Project Structure

```
matbakhak/
├── data/
│   └── recipes/
│       ├── all_recipes.json        # جميع الوصفات بكل اللغات
│       ├── categories.json         # تصنيفات الوصفات
│       ├── ar/recipes.json         # الوصفات بالعربية
│       ├── en/recipes.json         # Recipes in English
│       ├── fil/recipes.json        # Mga Recipe sa Filipino
│       ├── bn/recipes.json         # বাংলায় রেসিপি
│       └── si/recipes.json         # සිංහලෙන් වට්ටෝරු
├── src/
│   ├── types/
│   │   └── recipe.ts               # TypeScript type definitions
│   └── utils/
│       └── recipeUtils.ts          # Helper functions
├── docs/
│   └── API.md                      # Data structure documentation
└── README.md
```

---

## 🥘 الوصفات | Recipes (30 وصفة)

### أطباق رئيسية | Main Dishes
| # | الاسم | Name |
|---|-------|------|
| 1 | الكبسة السعودية باللحمة | Saudi Kabsa with Lamb |
| 2 | المندي اليمني | Yemeni Mandi Chicken |
| 3 | مجبوس سمك كويتي | Kuwaiti Fish Machboos |
| 4 | الهريس باللحم والبصل | Harees with Meat |
| 5 | الجريش السعودي | Saudi Jareesh |
| 6 | المطبق السعودي | Saudi Mutabbaq |
| 7 | السليق بالحليب | Saleeg with Milk |
| 8 | المرقوق السعودي | Saudi Marqooq |
| 9 | برياني دجاج كويتي | Kuwaiti Chicken Biryani |
| 10 | دجاج مشوي على الفحم بالبهارات | Charcoal Grilled Chicken |
| 11 | أرز بالتمر | Rice with Dates |
| 12 | مضغوط اللحم | Madhghoot Lamb |
| 13 | ثريد اللحم على الطريقة الخليجية | Gulf Thareed |
| 18 | شاورما الدجاج | Chicken Shawarma |
| 19 | كباب مشوي | Grilled Kabab |
| 20 | مرقة دجاج بالطماطم | Chicken Tomato Stew |
| 21 | فتة الثريد وصفة خليجية مبتكرة | Gulf Fatteh |
| 22 | صالونة الدجاج | Chicken Saloona |
| 23 | الأرز بالزعفران مع الدجاج المشوي | Saffron Rice with Chicken |
| 26 | عصيدة السعودية بالتمر | Saudi Aseedah |
| 27 | بلاليط إماراتية بالشعيرية | Emirati Balaleet |
| 28 | لوبيا باللحمة | Lobya with Meat |
| 29 | المشاكيك العمانية مع صلصة الصبار | Omani Mashakik |

### حلويات | Desserts
| # | الاسم | Name |
|---|-------|------|
| 15 | اللقيمات الخليجية المقرمشة | Crispy Gulf Luqaimat |
| 16 | كيكة قرص عقيلي | Qors Aqili Cake |
| 24 | أرز بالحليب | Rice Pudding |
| 25 | خبيصة خليجية | Gulf Khabees |
| 30 | الكنافة بالفستق الحلبي | Kunafa with Pistachio |

### خبز تقليدي | Traditional Bread
| # | الاسم | Name |
|---|-------|------|
| 14 | خبز رقاق خليجي | Gulf Raqaq Bread |
| 17 | خبز تنور | Tandoor Bread |

---

## 📊 بنية البيانات | Data Structure

```json
{
  "id": "kabsa_lahm",
  "ar": {
    "name": "الكبسة السعودية باللحمة على أصولها",
    "ingredients": "...",
    "steps": "...",
    "prep_time": "60 دقيقة طبخ",
    "servings": "4 أشخاص",
    "category": "طبق رئيسي",
    "youtube": "https://www.youtube.com/watch?v=XjO9pswJey4"
  },
  "en": { ... },
  "fil": { ... },
  "bn": { ... },
  "si": { ... }
}
```

---

## 🚀 كيفية الاستخدام | Usage

```typescript
import recipesData from './data/recipes/all_recipes.json';
import { getRecipeInLanguage, searchRecipes } from './src/utils/recipeUtils';

// الحصول على وصفة بلغة معينة
const recipe = recipesData.recipes[0];
const arabic = getRecipeInLanguage(recipe, 'ar');
const english = getRecipeInLanguage(recipe, 'en');

// البحث في الوصفات
const results = searchRecipes(recipesData.recipes, 'كبسة', 'ar');
```

---

## 📱 نموذج التطبيق | App Prototype

التطبيق مبني بـ React + TypeScript + Tailwind CSS  
يدعم: العربية | الإنجليزية | الفلبينية | البنغالية | السيريلانكية

---

## 📄 الترخيص | License

MIT License — مطبخك © 2026

---

*صُنع بـ ❤️ للمطبخ الخليجي والعالمي*
