// src/features/course-filters/ui/LevelChips.tsx
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import { COURSE_LEVELS, type CourseLevel } from '@/entities/course';
import { useCourseFiltersParams } from '../lib/useCourseFiltersParams';

export function LevelChips() {
  // 1. Берем текущий уровень и функцию обновления из URL
  const { level: currentLevel, setFilters } = useCourseFiltersParams();

  const options = [
    { value: 'all', label: 'Все' },
    ...COURSE_LEVELS.map((level) => ({ value: level, label: level })),
  ];

  const handleLevelClick = (level: CourseLevel | 'all') => {
    // 2. При смене уровня всегда сбрасываем страницу на 1
    setFilters({ level, page: 1 });
  };

  return (
    <Box
      role="group"
      aria-labelledby="course-level-filter-label"
      sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, width: '100%' }}
    >
      {options.map((option) => {
        const isSelected = currentLevel === option.value;
        return (
          <Chip
            key={option.value}
            label={option.label}
            clickable
            color={isSelected ? 'primary' : 'default'}
            variant={isSelected ? 'filled' : 'outlined'}
            onClick={() =>
              handleLevelClick(option.value as CourseLevel | 'all')
            }
            aria-pressed={isSelected}
            size="small"
          />
        );
      })}
    </Box>
  );
}
