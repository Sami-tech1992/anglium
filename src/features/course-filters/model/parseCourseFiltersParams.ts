// src/features/course-filters/model/parseCourseFiltersParams.ts
import { COURSE_LEVELS, type CourseLevel } from '@/entities/course';

export interface CourseFiltersParams {
  level: CourseLevel | 'all';
  search: string;
  page: number;
}

/**
 * Чистая функция для валидации параметров из URLSearchParams.
 * Любой невалидный параметр (мусор) заменяется на значение по умолчанию.
 */
export function parseCourseFiltersParams(
  searchParams: URLSearchParams
): CourseFiltersParams {
  // 1. Уровень: проверяем, что он есть в списке допустимых
  const rawLevel = searchParams.get('level');
  const level = COURSE_LEVELS.includes(rawLevel as CourseLevel)
    ? (rawLevel as CourseLevel)
    : 'all';

  // 2. Поиск: обрезаем пробелы (если null, то пустая строка)
  const rawSearch = searchParams.get('search') || '';
  const search = rawSearch.trim();

  // 3. Страница: должно быть положительным целым числом
  const rawPage = searchParams.get('page');
  const parsedPage = Number(rawPage);

  // Number.isInteger проверяет, что нет дробей (например, "2.5"),
  // а parsedPage > 0 гарантирует, что нет нулей и минусов.
  const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  return { level, search, page };
}
