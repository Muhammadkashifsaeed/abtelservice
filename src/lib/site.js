'use client';

import { createContext, useContext, useEffect } from 'react';
import siteData from './site.json';

export const site = siteData;

export const SiteContext = createContext(siteData);
export const useSite = () => useContext(SiteContext);

export function useText() {
  const siteContext = useSite();
  if (!siteContext) {
    return (key) => '';
  }
  const { content } = siteContext;
  return (key) => content[key] || '';
}

export function usePageMeta(title, description) {
  useEffect(() => {
    if (title) document.title = title;
    if (description === undefined) return;
    let tag = document.querySelector('meta[name="description"]');
    if (!tag) {
      tag = document.createElement('meta');
      tag.name = 'description';
      document.head.append(tag);
    }
    tag.content = description;
  }, [title, description]);
}