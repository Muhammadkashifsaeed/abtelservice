'use client';

import { createContext, useContext, useEffect } from 'react';
import siteData from './site.json';

export const site = siteData;
export type SiteData = typeof siteData;
export type ContentKey = keyof SiteData['content'];

export const SiteContext = createContext<SiteData>(siteData);

export function useSite(): SiteData {
  return useContext(SiteContext);
}

export function useText() {
  const { content } = useSite();
  return <K extends ContentKey>(key: K): SiteData['content'][K] => content[key];
}

export function usePageMeta(title?: string, description?: string): void {
  useEffect(() => {
    if (title) document.title = title;
    if (description === undefined) return;

    let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!tag) {
      tag = document.createElement('meta');
      tag.name = 'description';
      document.head.append(tag);
    }
    tag.content = description;
  }, [title, description]);
}
