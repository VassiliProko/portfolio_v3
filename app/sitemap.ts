import type { MetadataRoute } from 'next';
import { PAGES } from '@/src/constants/pages';
import { getLastUpdatedIso } from '@/src/utils/get-last-updated-iso';
import { SITE_URL, absoluteUrl } from '@/src/utils/page-metadata';

const LAST_MODIFIED = getLastUpdatedIso();

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(PAGES).map(({ path, image }) => ({
    url: absoluteUrl(path),
    lastModified: LAST_MODIFIED,
    images: [`${SITE_URL}${image}`],
  }));
}
