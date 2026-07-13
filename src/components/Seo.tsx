import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const pageMeta = {
  '/': {
    title: 'Church of Christ Diobu | Worship, Faith & Community',
    description:
      'Welcome to Church of Christ Diobu, a place of worship, faith, love, and spiritual growth in Port Harcourt.',
  },
  '/spiritual-nourishment': {
    title: 'Spiritual Nourishment | Church of Christ Diobu',
    description:
      'Explore gospel insights, spiritual reflections, and encouraging resources from Church of Christ Diobu.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Church of Christ Diobu',
    description: 'Read the privacy policy for Church of Christ Diobu.',
  },
};

const defaultMeta = {
  title: 'Church of Christ Diobu',
  description: 'A place of worship, faith, love, and spiritual growth where lives are transformed.',
};

export default function Seo() {
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;
    const meta = pageMeta[path as keyof typeof pageMeta] ?? defaultMeta;

    document.title = meta.title;

    const descriptionTag = document.querySelector('meta[name="description"]');
    if (descriptionTag) {
      descriptionTag.setAttribute('content', meta.description);
    }

    const canonicalTag = document.querySelector('link[rel="canonical"]');
    if (canonicalTag) {
      canonicalTag.setAttribute('href', `https://churchofchristdiobu.com${path}`);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    const ogUrl = document.querySelector('meta[property="og:url"]');

    if (ogTitle) ogTitle.setAttribute('content', meta.title);
    if (ogDescription) ogDescription.setAttribute('content', meta.description);
    if (ogUrl) ogUrl.setAttribute('content', `https://churchofchristdiobu.com${path}`);

    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    const twitterDescription = document.querySelector('meta[name="twitter:description"]');

    if (twitterTitle) twitterTitle.setAttribute('content', meta.title);
    if (twitterDescription) twitterDescription.setAttribute('content', meta.description);
  }, [location.pathname]);

  return null;
}
