// src/entities/course/api/coursesApi.ts
import { baseApi } from '@/shared/api';
import type {
  Course,
  GetCoursesParams,
  PaginatedResponse,
  UpdateCourseData,
} from '@/entities/course/model/typesCourses';

export const coursesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // 1. Меняем тип возвращаемого значения на PaginatedResponse<Course>
    getCourses: builder.query<
      PaginatedResponse<Course>,
      GetCoursesParams | void
    >({
      query: (params) => {
        // 2. Разрешаем и строки, и числа для параметров
        const queryParams: Record<string, string | number> = {};

        if (params?.level && params.level !== 'all') {
          queryParams.level = params.level;
        }

        const searchTerm = params?.search?.trim();
        if (searchTerm) {
          queryParams['title:contains'] = searchTerm;
        }

        if (params?.page) {
          queryParams._page = params.page;
        }
        if (params?.limit) {
          queryParams._per_page = params.limit;
        }

        return {
          url: '/courses',
          params: queryParams,
        };
      },
      // 3. Используем unknown вместо any и приводим тип
      transformResponse: (response: unknown): PaginatedResponse<Course> => {
        const res = response as {
          data?: Course[];
          items?: number;
          pages?: number;
          first?: number;
          last?: number;
          prev?: number | null;
          next?: number | null;
        };

        return {
          data: res.data || [],
          items: res.items || 0,
          pages: res.pages || 0,
          first: res.first || 1,
          last: res.last || 1,
          prev: res.prev ?? null,
          next: res.next ?? null,
        };
      },
      providesTags: (result) =>
        result
          ? [
              { type: 'Course', id: 'LIST' },
              ...result.data.map(({ id }) => ({ type: 'Course' as const, id })),
            ]
          : [{ type: 'Course', id: 'LIST' }],
    }),

    getCourseById: builder.query<Course, string>({
      query: (id) => `/courses/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Course', id }],
    }),

    updateCourse: builder.mutation<
      Course,
      { id: string; data: UpdateCourseData }
    >({
      query: ({ id, data }) => ({
        url: `/courses/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'Course', id },
        { type: 'Course', id: 'LIST' },
      ],
    }),
  }),
});

export const {
  useGetCoursesQuery,
  useGetCourseByIdQuery,
  useUpdateCourseMutation,
} = coursesApi;
