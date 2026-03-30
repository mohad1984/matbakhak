# 📚 توثيق بنية البيانات | Data Structure Documentation

## ملفات البيانات | Data Files

### `data/recipes/all_recipes.json`
الملف الرئيسي يحتوي على جميع الوصفات بكل اللغات.

```json
{
  "version": "1.0.0",
  "total": 30,
  "languages": ["ar", "en", "fil", "bn", "si"],
  "recipes": [ ...Recipe[] ]
}
```

### `data/recipes/{lang}/recipes.json`
ملف لكل لغة يحتوي على الوصفات مع تسميات واجهة المستخدم.

```json
{
  "version": "1.0.0",
  "language": "ar",
  "total": 30,
  "labels": {
    "name": "الاسم",
    "ingredients": "المكونات",
    "steps": "طريقة التحضير",
    "prep_time": "وقت التحضير",
    "servings": "عدد الأشخاص",
    "category": "التصنيف",
    "youtube": "رابط الفيديو",
    "app": "مطبخك"
  },
  "recipes": [ ...RecipeTranslation[] ]
}
```

### `data/recipes/categories.json`
تصنيفات الوصفات بجميع اللغات.

```json
{
  "categories": [
    {
      "ar": "طبق رئيسي",
      "en": "Main Dish",
      "fil": "Pangunahing Putahe",
      "bn": "প্রধান খাবার",
      "si": "ප්‍රධාන ආහාරය",
      "count": 22
    }
  ]
}
```

## نموذج الوصفة الكاملة | Full Recipe Model

```typescript
interface Recipe {
  id: string;           // معرف فريد
  ar: RecipeTranslation;
  en: RecipeTranslation;
  fil: Partial<RecipeTranslation>;
  bn: Partial<RecipeTranslation>;
  si: Partial<RecipeTranslation>;
}

interface RecipeTranslation {
  name: string;         // اسم الوصفة
  ingredients: string;  // المكونات والمقادير
  steps: string;        // طريقة التحضير
  prep_time: string;    // وقت التحضير
  servings: string;     // عدد الأشخاص
  category: string;     // التصنيف
  youtube: string;      // رابط فيديو يوتيوب
}
```

## التصنيفات | Categories

| العربية | English | Filipino | বাংলা | සිංහල |
|---------|---------|----------|-------|-------|
| طبق رئيسي | Main Dish | Pangunahing Putahe | প্রধান খাবার | ප්‍රධාන ආහාරය |
| حلويات | Desserts | Matamis | মিষ্টান্ন | අතුරු පස |
| خبز | Bread | Tinapay | রুটি | පාන් |
| أرز | Rice | Kanin | ভাত | බත් |
