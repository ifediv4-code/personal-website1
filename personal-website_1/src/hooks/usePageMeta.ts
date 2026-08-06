import { useEffect } from 'react';

/**
 * Updates the document title and meta description for the current page.
 * For a fully crawlable/social-preview-ready site, pair this with a
 * prerendering step (see README) since client-side title changes alone
 * won't appear in a crawler's initial HTML snapshot.
 */
export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    const fullTitle = `${title} — Steeven Xself`;
    document.title = fullTitle;

    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', fullTitle);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', description);
  }, [title, description]);
}
