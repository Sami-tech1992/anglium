// src/features/course-filters/ui/ResetFiltersButton.tsx
import Button from '@mui/material/Button';
import { useCourseFiltersParams } from '../lib/useCourseFiltersParams';

export function ResetFiltersButton() {
  // Читаем фильтры из URL
  const { level, search, setFilters } = useCourseFiltersParams();

  // Кнопка видна только если есть активные фильтры
  const hasActiveFilters = level !== 'all' || search.trim() !== '';
  if (!hasActiveFilters) return null;

  const handleReset = () => {
    // Сбрасываем всё в URL
    setFilters({ level: 'all', search: '', page: 1 });
  };

  return (
    <Button size="small" onClick={handleReset} sx={{ textTransform: 'none' }}>
      Сбросить фильтры
    </Button>
  );
}
