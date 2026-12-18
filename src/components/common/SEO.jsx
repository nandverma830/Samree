import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://samree.store';
const DEFAULT_TITLE = 'SAMREE — Quality Fashion, Accessories & Everyday Essentials | Online Shopping India';
const DEFAULT_DESCRIPTION = 'SAMREE (samree.store) — Curated Indian online shopping destination for quality fashion, fine jewellery, watches, accessories, and everyday grocery essentials.';
const DEFAULT_IMAGE = `${SITE_URL}/logo.png`;

function setMetaTag(selector, attrName, attrValue, content) {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/**
 * Dynamic SEO component for managing document title, meta tags, canonical URLs,
 * robots directives, Open Graph / Twitter metadata, and page-level JSON-LD schema.
 */
export default function SEO({
  title,
  description = DEFAULT_DESCRIPTION,
  keywords,
  canonical,
  ogImage = DEFAULT_IMAGE,
  type = 'website',
  noindex = false,
  schema = null,
}) {
  const location = useLocation();

  useEffect(() => {
    const fullTitle = title
      ? (title.includes('SAMREE') ? title : `${title} | SAMREE`)
      : DEFAULT_TITLE;
    document.title = fullTitle;

    const resolvedCanonical = canonical || `${SITE_URL}${location.pathname === '/' ? '/' : location.pathname}`;
    const resolvedImage = ogImage?.startsWith('http') ? ogImage : `${SITE_URL}${ogImage?.startsWith('/') ? ogImage : `/${ogImage || 'logo.png'}`}`;
    const robotsContent = noindex
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

    // Standard meta tags
    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[name="robots"]', 'name', 'robots', robotsContent);
    if (keywords) {
      setMetaTag('meta[name="keywords"]', 'name', 'keywords', keywords);
    }

    // Open Graph
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', type);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', resolvedCanonical);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', resolvedImage);

    // Twitter Card
    setMetaTag('meta[name="twitter:url"]', 'name', 'twitter:url', resolvedCanonical);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', resolvedImage);

    // Canonical link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', resolvedCanonical);

    // Page-level JSON-LD structured data
    const existingScript = document.getElementById('samree-page-schema');
    if (existingScript) {
      existingScript.remove();
    }

    if (schema) {
      const script = document.createElement('script');
      script.id = 'samree-page-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(
        Array.isArray(schema)
          ? { '@context': 'https://schema.org', '@graph': schema }
          : schema
      );
      document.head.appendChild(script);
    }

    return () => {
      const s = document.getElementById('samree-page-schema');
      if (s) s.remove();
    };
  }, [title, description, keywords, canonical, ogImage, type, noindex, schema, location.pathname]);

  return null;
}
