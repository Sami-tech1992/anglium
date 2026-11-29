// src/features/course-filters/ui/SearchFilter.tsx
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import ClearIcon from '@mui/icons-material/Clear';
import { useDebouncedSearchSync } from '../lib/useDebouncedSearchSync';
import { useAppDispatch } from '@/shared/lib';
import { setSearch } from '../model/courseFiltersSlice';

export function SearchFilter() {
  const { localSearch, setLocalSearch } = useDebouncedSearchSync();
  const dispatch = useAppDispatch();

  const handleClear = () => {
    setLocalSearch('');
    dispatch(setSearch(''));
  };

  return (
    <TextField
      fullWidth
      size="small"
      label="Поиск по названию"
      placeholder="Например, Разговорный"
      type="search" // <-- 1. Делаем поле поисковым (семантика)
      value={localSearch}
      onChange={(e) => setLocalSearch(e.target.value)}
      sx={{ mb: 3 }}
      slotProps={{
        input: {
          endAdornment: localSearch ? (
            <InputAdornment position="end">
              <IconButton
                aria-label="Очистить поиск" // <-- 2. Понятный текст для скринридера
                onClick={handleClear}
                edge="end"
                size="small"
                // 3. Убеждаемся, что кнопка доступна с клавиатуры (MUI делает это по умолчанию, но явно указываем)
                tabIndex={0}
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
