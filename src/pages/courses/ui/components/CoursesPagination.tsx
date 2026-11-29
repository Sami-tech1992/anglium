// src/pages/courses/ui/components/CoursesPagination.tsx
import Pagination from '@mui/material/Pagination';
import Box from '@mui/material/Box';
import { useAppDispatch, useAppSelector } from '@/shared/lib';
import { setPage, selectCoursePage } from '@/features/course-filters';

interface CoursesPaginationProps {
  totalPages: number;
}

export function CoursesPagination({ totalPages }: CoursesPaginationProps) {
  const dispatch = useAppDispatch();
  const currentPage = useAppSelector(selectCoursePage);

  if (totalPages < 2) return null;

  const handlePageChange = (
    _event: React.ChangeEvent<unknown>,
    value: number
  ) => {
    // Убираем фокус с кнопки пагинации, чтобы браузер не скроллил обратно к ней
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    dispatch(setPage(value));
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
      <Pagination
        count={totalPages}
        page={currentPage}
        onChange={handlePageChange}
        color="primary"
        shape="rounded"
      />
    </Box>
  );
}
