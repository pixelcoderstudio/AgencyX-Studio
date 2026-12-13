import { useEffect } from 'react';
import { siteConfig } from '@/config/siteConfig';

function setMeta(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export function useDocumentTitle(title: string, description?: string, image?: string) {
  useEffect(() => {
    const pageTitle = title
      ? `${title} | ${siteConfig.brandName}`
      : `${siteConfig.brandName} — ${siteConfig.tagline}`;
    const pageDescription = description ?? siteConfig.description;
    const pageImage = image ?? siteConfig.socialImage;
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    const pageType = window.location.pathname.startsWith('/journal/') ? 'article' : 'website';

    document.title = pageTitle;
    setMeta('meta[name="description"]', 'name', 'description', pageDescription);
    setMeta('meta[property="og:title"]', 'property', 'og:title', pageTitle);
    setMeta('meta[property="og:description"]', 'property', 'og:description', pageDescription);
    setMeta('meta[property="og:type"]', 'property', 'og:type', pageType);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMeta('meta[property="og:image"]', 'property', 'og:image', pageImage);
    setMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', `${pageTitle} — ${siteConfig.brandName}`);
    setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', `${siteConfig.brandName} Studio`);
    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', pageTitle);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', pageDescription);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', pageImage);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }, [title, description, image]);
}
