// src/pages/courses/ui/components/CoursesPagination.tsx
import Pagination from '@mui/material/Pagination';
import Box from '@mui/material/Box';
import { useCourseFiltersParams } from '@/features/course-filters';

export function CoursesPagination({ totalPages }: { totalPages: number }) {
  const { page, setFilters } = useCourseFiltersParams();

  if (totalPages < 2) return null;

  const handlePageChange = (
    _event: React.ChangeEvent<unknown>,
    value: number
  ) => {
    setFilters({ page: value });
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
      <Pagination
        count={totalPages}
        page={page}
        onChange={handlePageChange}
        color="primary"
        shape="rounded"
      />
    </Box>
  );
}
