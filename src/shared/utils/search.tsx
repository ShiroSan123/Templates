import React from 'react';
import type { Page } from '@/data/pages';

export const highlightMatch = (
  text: string,
  query: string,
  darkMode: boolean
): React.ReactNode => {
  if (!query) return text;
  const regex = new RegExp(`(${query})`, 'gi');
  return text.split(regex).map((part, i) =>
    part.toLowerCase() === query.toLowerCase() ? (
      <span
        key={i}
        className={`${
          darkMode
            ? 'bg-teal-500/30 text-teal-300'
            : 'bg-teal-100 text-teal-800'
        } px-0.5 rounded`}
      >
        {part}
      </span>
    ) : (
      part
    )
  );
};

export const filterPages = (pages: Page[], query: string): Page[] => {
  if (!query.trim()) return pages;
  const searchLower = query.toLowerCase();
  const results = new Set<string>();

  const collectMatches = (list: Page[], path: string[] = []) => {
    list.forEach((p) => {
      const currentPath = [...path, p.name];
      if (p.name.toLowerCase().includes(searchLower)) {
        currentPath.forEach((name) => results.add(name));
      }
      if (p.subPages) collectMatches(p.subPages, currentPath);
    });
  };
  collectMatches(pages);

  const buildTree = (list: Page[]): Page[] =>
    list
      .filter(
        (p) =>
          results.has(p.name) ||
          (p.subPages && buildTree(p.subPages).length > 0)
      )
      .map((p) => ({
        ...p,
        subPages: p.subPages ? buildTree(p.subPages) : undefined,
      }));
  return buildTree(pages);
};