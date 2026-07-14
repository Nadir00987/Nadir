'use client';
import { useQuery } from '@tanstack/react-query';
export function useKeyword(q?: string) {
  return useQuery({
    queryKey: ['kw', q],
    queryFn: () => fetch(`/api/keyword/research?q=${encodeURIComponent(q ?? '')}`).then(r => r.json()),
    enabled: !!q,
  });
}