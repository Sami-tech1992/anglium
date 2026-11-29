// src/pages/courses/ui/components/CourseList.tsx
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import { CourseCard, type Course } from '@/entities/course';

interface CourseListProps {
  courses: Course[];
  isFetching: boolean;
}

export function CourseList({ courses, isFetching }: CourseListProps) {
  return (
    <Box
      sx={{
        opacity: isFetching ? 0.6 : 1,
        transition: 'opacity 0.2s ease-in-out',
        pointerEvents: isFetching ? 'none' : 'auto',
      }}
    >
      <Grid container spacing={3}>
        {courses.map((course) => (
          <Grid key={course.id} size={{ xs: 12, sm: 6, md: 4 }}>
            <CourseCard course={course} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
