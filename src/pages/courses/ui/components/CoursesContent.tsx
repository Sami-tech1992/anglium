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
  pageSize: number; // <-- Добавили пропс для размера страницы
}

export function CoursesContent({
  courses,
  isLoading,
  isFetching,
  isError,
  refetch,
  pageSize,
}: CoursesContentProps) {
  // 1. Скелетоны показываем ТОЛЬКО при первой загрузке, и их ровно столько, сколько влезет на страницу
  if (isLoading) {
    return <CardSkeleton count={pageSize} />;
  }

  if (isError) {
    return (
      <ErrorState
        onRetry={refetch}
        message="Не удалось загрузить каталог курсов."
      />
    );
  }

  if (!courses || courses.length === 0) {
    return (
      <EmptyState
        title="Ничего не найдено"
        description="По вашему запросу курсов нет."
      />
    );
  }

  // 2. При переходе между страницами старый список остается (благодаря data),
  // а затемнение и блокировка кликов происходят внутри CourseList через isFetching
  return <CourseList courses={courses} isFetching={isFetching} />;
}
