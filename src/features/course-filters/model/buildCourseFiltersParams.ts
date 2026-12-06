// src/features/course-filters/model/buildCourseFiltersParams.ts
import type { CourseFiltersParams } from './parseCourseFiltersParams';

/**
 * Чистая функция, которая собирает URLSearchParams из объекта фильтров.
 * Значения по умолчанию (all, '', 1) не включаются в URL, чтобы он был чистым.
 */
export function buildCourseFiltersParams(
  filters: Partial<CourseFiltersParams>
): URLSearchParams {
  const params = new URLSearchParams();

  // 1. Уровень: не добавляем, если 'all' или undefined
  if (filters.level && filters.level !== 'all') {
    params.set('level', filters.level);
  }

  // 2. Поиск: обрезаем пробелы и не добавляем, если пусто
  const trimmedSearch = filters.search?.trim();
  if (trimmedSearch) {
    params.set('search', trimmedSearch);
  }

  // 3. Страница: не добавляем, если 1, undefined или невалидное число
  if (filters.page && filters.page > 1) {
    params.set('page', String(filters.page));
  }

  return params;
}
