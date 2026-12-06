// src/pages/courses/ui/components/CoursesContent.tsx
import { CardSkeleton, ErrorState, EmptyState } from '@/shared/ui';
import { type Course } from '@/entities/course';
import { CourseList } from './CourseList';

interface CoursesContentProps {
  courses?: Course[];
  isLoading: boolean;
  isFetching: boolean;
  isError: boolean;
  refetch: () => void;
  pageSize: number;
}

export function CoursesContent({
  courses,
  isLoading,
  isFetching,
  isError,
  refetch,
  pageSize,
}: CoursesContentProps) {
  // 1. Если первая загрузка
  if (isLoading) {
    return <CardSkeleton count={pageSize} />;
  }

  // 2. Если ошибка
  if (isError) {
    return (
      <ErrorState
        onRetry={refetch}
        message="Не удалось загрузить каталог курсов."
      />
    );
  }

  // 3. Если пусто
  if (!courses || courses.length === 0) {
    return (
      <EmptyState
        title="Ничего не найдено"
        description="По вашему запросу курсов нет."
      />
    );
  }

  // 4. Если есть данные
  return <CourseList courses={courses} isFetching={isFetching} />;
}
