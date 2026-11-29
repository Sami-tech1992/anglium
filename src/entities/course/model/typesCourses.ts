// src/entities/course/model/typesCourses.ts

export const COURSE_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;
export type CourseLevel = (typeof COURSE_LEVELS)[number];

export interface Course {
  id: string;
  title: string;
  description: string;
  level: CourseLevel;
  price: number;
  duration: number;
  rating: number;
  teacherId: string;
}

// 1. Параметры запроса (расширяем для пагинации)
export interface GetCoursesParams {
  level?: CourseLevel | 'all';
  search?: string;
  page?: number;
  limit?: number;
}

// 2. Тип пагинированного ответа (то, что приходит от json-server 1.0)
export interface PaginatedResponse<T> {
  data: T[]; // Сам список курсов для текущей страницы
  items: number; // Общее число найденных курсов
  pages: number; // Общее число страниц
  first: number; // Номер первой страницы
  last: number; // Номер последней страницы
  prev: number | null;
  next: number | null;
}

export type CreateCourseData = Omit<Course, 'id'>;
export type UpdateCourseData = Partial<CreateCourseData>;
