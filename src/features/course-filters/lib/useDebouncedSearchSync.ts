// src/features/course-filters/lib/useDebouncedSearchSync.ts
import { useState, useEffect } from 'react';
import { useDebounce, useAppDispatch, useAppSelector } from '@/shared/lib';
import { setSearch } from '../model/courseFiltersSlice';
import { selectCourseSearch } from '../model/selectors';

export function useDebouncedSearchSync() {
  const dispatch = useAppDispatch();
  const reduxSearch = useAppSelector(selectCourseSearch);

  // Инициализируем локальный стейт значением из Redux только при монтировании
  const [localSearch, setLocalSearch] = useState(reduxSearch);

  const debouncedSearch = useDebounce(localSearch, 400);

  // Отправка в Redux отложенного значения
  useEffect(() => {
    if (debouncedSearch !== reduxSearch) {
      dispatch(setSearch(debouncedSearch));
    }
  }, [debouncedSearch, reduxSearch, dispatch]);

  return {
    localSearch,
    setLocalSearch,
  };
}
