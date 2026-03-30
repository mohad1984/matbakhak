/**
 * تطبيق مطبخك - أدوات مساعدة
 * Matbakhak App - Utility Functions
 */

import type { Recipe, Language, RecipeTranslation } from '../types/recipe';

/**
 * الحصول على ترجمة الوصفة بلغة معينة
 * Get recipe translation in a specific language
 */
export function getRecipeInLanguage(
  recipe: Recipe,
  lang: Language
): RecipeTranslation {
  const translation = recipe[lang];
  // Fallback to Arabic if translation is incomplete
  if (!translation?.ingredients) {
    return recipe.ar;
  }
  return translation as RecipeTranslation;
}

/**
 * تصفية الوصفات حسب الفئة
 * Filter recipes by category
 */
export function filterByCategory(
  recipes: Recipe[],
  category: string,
  lang: Language = 'ar'
): Recipe[] {
  return recipes.filter(r => {
    const t = getRecipeInLanguage(r, lang);
    return t.category === category;
  });
}

/**
 * البحث في الوصفات
 * Search recipes by name
 */
export function searchRecipes(
  recipes: Recipe[],
  query: string,
  lang: Language = 'ar'
): Recipe[] {
  const q = query.toLowerCase().trim();
  if (!q) return recipes;
  return recipes.filter(r => {
    const t = getRecipeInLanguage(r, lang);
    return (
      t.name.toLowerCase().includes(q) ||
      t.ingredients.toLowerCase().includes(q)
    );
  });
}

/**
 * استخراج رابط يوتيوب
 * Extract YouTube video ID
 */
export function getYouTubeId(url: string): string | null {
  const match = url.match(/[?&]v=([^&]+)/);
  return match ? match[1] : null;
}

/**
 * الحصول على صورة مصغرة من يوتيوب
 * Get YouTube thumbnail
 */
export function getYouTubeThumbnail(url: string): string {
  const id = getYouTubeId(url);
  return id
    ? `https://img.youtube.com/vi/${id}/hqdefault.jpg`
    : '';
}
