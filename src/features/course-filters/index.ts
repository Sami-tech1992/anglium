// src/features/course-filters/index.ts

// 1. Экспортируем хук (для использования в UI)
export { useCourseFiltersParams } from './lib/useCourseFiltersParams';

// 2. Экспортируем чистую функцию (пригодится для тестов и других фич)
export { parseCourseFiltersParams } from './model/parseCourseFiltersParams';

// 3. Экспортируем типы
export type { CourseFiltersParams } from './model/parseCourseFiltersParams';

// 4. Экспортируем UI-компоненты
export { CourseLevelFilter } from './ui/CourseLevelFilter';
export { LevelChips } from './ui/LevelChips';
export { ResetFiltersButton } from './ui/ResetFiltersButton';
export { SearchFilter } from './ui/SearchFilter';

export { buildCourseFiltersParams } from './model/buildCourseFiltersParams';
