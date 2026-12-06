// src/features/course-filters/lib/useCourseFiltersParams.ts
import { useCallback } from 'react';
import { useSearchParams } from 'react-router';
import { parseCourseFiltersParams } from '../model/parseCourseFiltersParams';
import type { CourseFiltersParams } from '../model/parseCourseFiltersParams';

export function useCourseFiltersParams(): CourseFiltersParams & {
  setFilters: (
    updates: Partial<CourseFiltersParams>,
    options?: { replace?: boolean }
  ) => void;
} {
  const [searchParams, setSearchParams] = useSearchParams();
  const { level, search, page } = parseCourseFiltersParams(searchParams);

  const setFilters = useCallback(
    (
      updates: Partial<CourseFiltersParams>,
      options?: { replace?: boolean }
    ) => {
      setSearchParams(
        (prev) => {
          const newParams = new URLSearchParams(prev);

          if (updates.level !== undefined) {
            if (updates.level === 'all') newParams.delete('level');
            else newParams.set('level', updates.level);
          }

          if (updates.search !== undefined) {
            const trimmed = updates.search.trim();
            if (trimmed) newParams.set('search', trimmed);
            else newParams.delete('search');
          }

          if (updates.page !== undefined) {
            if (updates.page === 1) newParams.delete('page');
            else newParams.set('page', String(updates.page));
          }

          return newParams;
        },
        { replace: options?.replace ?? false }
      );
    },
    [setSearchParams]
  );

  return { level, search, page, setFilters };
}
