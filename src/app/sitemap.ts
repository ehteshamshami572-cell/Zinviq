import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site-config';
import { PROJECTS_DATA } from '@/constants/projects-data';
import { SERVICES_DETAILED_DATA } from '@/constants/services-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/services`, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/case-studies`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/about`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/contact`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/privacy-policy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/terms`, changeFrequency: 'yearly', priority: 0.3 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = Object.keys(SERVICES_DETAILED_DATA).map(
    (slug) => ({
      url: `${baseUrl}/services/${slug}`,
      changeFrequency: 'weekly',
      priority: 0.9,
    })
  );

  const caseStudyRoutes: MetadataRoute.Sitemap = PROJECTS_DATA.map((project) => ({
    url: `${baseUrl}/case-studies/${project.slug}`,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  return [...staticRoutes, ...serviceRoutes, ...caseStudyRoutes];
}
