// src/components/Seo.jsx
import { useEffect } from 'react';

export const SITE_URL = 'https://vitap-faculty-ranker.vercel.app';
const SITE_NAME = 'VIT-AP Faculty Ranker';

// Update an existing tag in <head> or create it. Reusing the tag from
// public/index.html avoids duplicate description / canonical tags.
function upsert(tag, matchAttr, matchValue, attrs) {
  let el = document.head.querySelector(`${tag}[${matchAttr}="${matchValue}"]`);
  if (!el) {
    el = document.createElement(tag);
    el.setAttribute(matchAttr, matchValue);
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
}

/**
 * Per-page head management for the single-page app.
 * path:     route path used for the canonical URL, e.g. "/about"
 * noindex:  keep the page out of search results
 * jsonLd:   optional structured data object (or array of objects)
 */
export default function Seo({ title, description, path = '/', noindex = false, jsonLd }) {
  const url = `${SITE_URL}${path}`;
  const jsonLdText = jsonLd ? JSON.stringify(jsonLd) : null;

  useEffect(() => {
    document.title = title;
    upsert('meta', 'name', 'description', { content: description });
    upsert('meta', 'name', 'robots', {
      content: noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large',
    });
    upsert('link', 'rel', 'canonical', { href: url });
    upsert('meta', 'property', 'og:title', { content: title });
    upsert('meta', 'property', 'og:description', { content: description });
    upsert('meta', 'property', 'og:url', { content: url });
    upsert('meta', 'property', 'og:site_name', { content: SITE_NAME });
    upsert('meta', 'name', 'twitter:title', { content: title });
    upsert('meta', 'name', 'twitter:description', { content: description });
  }, [title, description, url, noindex]);

  useEffect(() => {
    if (!jsonLdText) return undefined;
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-page-jsonld', 'true');
    script.text = jsonLdText;
    document.head.appendChild(script);
    return () => script.remove();
  }, [jsonLdText]);

  return null;
}
