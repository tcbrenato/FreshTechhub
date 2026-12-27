import { useEffect } from 'react';

const SITE_URL = 'https://freshtechhub.com';

// Gives each page its own title, description and canonical URL.
export function usePageMeta(title: string, description: string, path: string) {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE_URL + path);
  }, [title, description, path]);
}
