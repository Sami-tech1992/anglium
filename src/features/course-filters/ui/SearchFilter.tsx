// src/features/course-filters/ui/SearchFilter.tsx
import { useState, useEffect, useRef } from 'react';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import ClearIcon from '@mui/icons-material/Clear';
import { useDebounce } from '@/shared/lib';
import { useCourseFiltersParams } from '../lib/useCourseFiltersParams';

export function SearchFilter() {
  const { search, setFilters } = useCourseFiltersParams();

  // Локальное состояние для мгновенного отображения ввода
  const [localSearch, setLocalSearch] = useState(search);
  const debouncedSearch = useDebounce(localSearch, 400);

  // Ref для отслеживания предыдущего значения из URL
  const prevSearchRef = useRef(search);

  // 1. Синхронизация извне (например, при нажатии "Назад" или "Сбросить")
  useEffect(() => {
    // Если URL изменился извне (и это не наш собственный ввод)
    if (search !== prevSearchRef.current) {
      setLocalSearch(search);
      prevSearchRef.current = search;
    }
  }, [search]);

  // 2. Отправка в URL после debounce
  useEffect(() => {
    // Отправляем только если значение реально изменилось
    if (debouncedSearch !== search) {
      setFilters({ search: debouncedSearch, page: 1 }, { replace: true });
      prevSearchRef.current = debouncedSearch; // Запоминаем, что это был наш ввод
    }
  }, [debouncedSearch, search, setFilters]);

  const handleClear = () => {
    setLocalSearch('');
    setFilters({ search: '', page: 1 }, { replace: true });
    prevSearchRef.current = '';
  };

  return (
    <TextField
      fullWidth
      size="small"
      label="Поиск по названию"
      placeholder="Например, Разговорный"
      type="search"
      value={localSearch}
      onChange={(e) => setLocalSearch(e.target.value)}
      sx={{ mb: 3 }}
      slotProps={{
        input: {
          endAdornment: localSearch ? (
            <InputAdornment position="end">
              <IconButton
                aria-label="Очистить поиск"
                onClick={handleClear}
                edge="end"
                size="small"
              >
                <ClearIcon fontSize="small" />
              </IconButton>
            </InputAdornment>
          ) : null,
        },
      }}
    />
  );
}
