/**
 * تطبيق مطبخك - تعريف أنواع البيانات
 * Matbakhak App - Type Definitions
 * 
 * Supported Languages: Arabic (ar) | English (en) | Filipino (fil) | Bengali (bn) | Sinhala (si)
 */

export type Language = 'ar' | 'en' | 'fil' | 'bn' | 'si';

export type Category = 
  | 'طبق رئيسي'   // Main Dish
  | 'حلويات'       // Desserts
  | 'خبز'          // Bread
  | 'أرز';         // Rice

export interface RecipeTranslation {
  name: string;
  ingredients: string;
  steps: string;
  prep_time: string;
  servings: string;
  category: string;
  youtube: string;
  note?: string;
}

export interface Recipe {
  id: string;
  ar: RecipeTranslation;
  en: RecipeTranslation;
  fil: Partial<RecipeTranslation>;
  bn: Partial<RecipeTranslation>;
  si: Partial<RecipeTranslation>;
}

export interface RecipesData {
  version: string;
  total: number;
  languages: Language[];
  recipes: Recipe[];
}

export interface CategoryData {
  ar: string;
  en: string;
  fil: string;
  bn: string;
  si: string;
  count: number;
}

export interface UILabels {
  name: string;
  ingredients: string;
  steps: string;
  prep_time: string;
  servings: string;
  category: string;
  youtube: string;
  app: string;
}

export interface LanguageData {
  version: string;
  language: Language;
  total: number;
  labels: UILabels;
  recipes: (RecipeTranslation & { id: string })[];
}
