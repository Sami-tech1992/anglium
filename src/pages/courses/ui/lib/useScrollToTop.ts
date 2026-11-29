// src/pages/courses/ui/lib/useScrollToTop.ts
import { useEffect, useRef } from 'react';

export function useScrollToTop<T extends HTMLElement>(dependency: unknown) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const resultsRef = useRef<T>(null);

  useEffect(() => {
    // Фокусируемся на заголовке, чтобы клавиатурный пользователь начал с начала
    if (titleRef.current) {
      titleRef.current.focus({ preventScroll: true });
    }
    // Плавно прокручиваем к результатам
    if (resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [dependency]);

  return { titleRef, resultsRef };
}
