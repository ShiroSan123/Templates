// src/shared/hooks/useErrorCounts.ts
import { useEffect, useState } from 'react';

export function useErrorCounts() {
  const [counts, setCounts] = useState({ red: 0, yellow: 0 });

  useEffect(() => {
    // пример: слушаем глобальные события ошибок
    const onError = (e: CustomEvent<{ level: 'red' | 'yellow' }>) => {
      setCounts((c) => ({
        ...c,
        [e.detail.level]: c[e.detail.level] + 1,
      }));
    };
    window.addEventListener('appError', onError as any);
    return () => window.removeEventListener('appError', onError as any);
  }, []);

  return counts;
}