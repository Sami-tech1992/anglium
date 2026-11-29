// src/entities/course/api/useGetCourses.ts
import { useGetCoursesQuery as useGetCoursesBaseQuery } from './coursesApi';
import type { GetCoursesParams } from '../model/typesCourses';

export const DEFAULT_PAGE_SIZE = 9; // 3x3 для сетки

export function useGetCoursesQuery(params?: GetCoursesParams) {
  const result = useGetCoursesBaseQuery({
    limit: DEFAULT_PAGE_SIZE, // Подставляем размер по умолчанию
    ...params,
  });

  return {
    ...result,
    data: result.data?.data, // Разворачиваем массив курсов
    meta: result.data, // Сохраняем метаданные (items, pages) сюда
  };
}
