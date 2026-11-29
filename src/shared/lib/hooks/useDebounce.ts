// src/shared/lib/hooks/useDebounce.ts
import { useState, useEffect } from 'react';

/**
 * Хук для отложенного обновления значения (debounce).
 * @param value - Исходное значение (строка, число, объект и т.д.)
 * @param delay - Задержка в миллисекундах (по умолчанию 500)
 * @returns Отложенное значение
 */
export function useDebounce<T>(value: T, delay: number = 500): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // Устанавливаем таймер, который обновит значение через `delay` мс
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Функция очистки: срабатывает перед следующим вызовом эффекта или при размонтировании
    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]); // Эффект перезапускается при изменении value или delay

  return debouncedValue;
}
