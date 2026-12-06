// src/pages/courses/ui/CoursesPage.tsx
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import CircularProgress from '@mui/material/CircularProgress';
import { useGetCoursesQuery, DEFAULT_PAGE_SIZE } from '@/entities/course';
import {
  SearchFilter,
  CourseLevelFilter,
  useCourseFiltersParams,
} from '@/features/course-filters';
import { CoursesContent } from './components/CoursesContent';
import { CoursesPagination } from './components/CoursesPagination';
import { useScrollToTop } from './lib/useScrollToTop';

export function CoursesPage() {
  // 1. Читаем фильтры из URL
  const { level, search, page } = useCourseFiltersParams();

  // Хук для скролла при смене страницы
  const { titleRef, resultsRef } = useScrollToTop<HTMLDivElement>(page);

  // 2. Запрашиваем данные, передавая фильтры из URL
  const {
    data: courses,
    meta,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetCoursesQuery({
    level,
    search,
    page,
  });

  return (
    <Box sx={{ py: 2 }}>
      <Stack direction="row" spacing={2} sx={{ alignItems: 'center', mb: 3 }}>
        <Typography
          variant="h4"
          component="h1"
          ref={titleRef}
          tabIndex={-1}
          sx={{ outline: 'none' }}
        >
          Каталог курсов
        </Typography>
        {isFetching && <CircularProgress size={24} color="primary" />}
      </Stack>

      {/* Компоненты фильтров (они сами меняют URL) */}
      <SearchFilter />
      <CourseLevelFilter />

      <Box ref={resultsRef} sx={{ outline: 'none' }}>
        <CoursesContent
          courses={courses}
          isLoading={isLoading}
          isFetching={isFetching}
          isError={isError}
          refetch={refetch}
          pageSize={DEFAULT_PAGE_SIZE}
        />
      </Box>

      {/* Пагинация (тоже меняет URL) */}
      {!isLoading && !isError && meta && meta.pages > 1 && (
        <CoursesPagination totalPages={meta.pages} />
      )}
    </Box>
  );
}
