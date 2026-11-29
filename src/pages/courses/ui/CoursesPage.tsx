// src/pages/courses/ui/CoursesPage.tsx
import { useEffect } from 'react';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import CircularProgress from '@mui/material/CircularProgress';
import { useGetCoursesQuery, DEFAULT_PAGE_SIZE } from '@/entities/course';
import {
  SearchFilter,
  CourseLevelFilter,
  selectCourseLevel,
  selectCourseSearch,
  selectCoursePage,
  setPage, // <-- Добавили импорт экшена
} from '@/features/course-filters';
import { useAppSelector, useAppDispatch } from '@/shared/lib';
import { CoursesContent } from './components/CoursesContent';
import { CoursesPagination } from './components/CoursesPagination';
import { useScrollToTop } from './lib/useScrollToTop';

export function CoursesPage() {
  const dispatch = useAppDispatch();
  const selectedLevel = useAppSelector(selectCourseLevel);
  const search = useAppSelector(selectCourseSearch);
  const page = useAppSelector(selectCoursePage);

  const { titleRef, resultsRef } = useScrollToTop<HTMLDivElement>(page);

  const {
    data: courses,
    meta,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetCoursesQuery({
    level: selectedLevel,
    search,
    page,
  });

  // Защита от выхода за пределы диапазона страниц (баг json-server 1.0)
  useEffect(() => {
    if (meta && meta.pages > 0 && page > meta.pages) {
      dispatch(setPage(meta.pages));
    }
  }, [meta, page, dispatch]);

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

      {!isLoading && !isError && meta && (
        <CoursesPagination totalPages={meta.pages} />
      )}
    </Box>
  );
}
