// src/entities/course/index.ts

// ЭКСПОРТИРУЕМ КАСТОМНЫЙ ХУК (который разворачивает data.data)
export { useGetCoursesQuery, DEFAULT_PAGE_SIZE } from './api/useGetCourses';

// А остальные хуки оставляем из основного файла
export {
  useGetCourseByIdQuery,
  useUpdateCourseMutation,
} from './api/coursesApi';

export type {
  Course,
  CourseLevel,
  GetCoursesParams,
  PaginatedResponse,
  CreateCourseData,
  UpdateCourseData,
} from './model/typesCourses';

export { COURSE_LEVELS } from './model/typesCourses';
export { CourseCard } from './ui/CourseCard';
