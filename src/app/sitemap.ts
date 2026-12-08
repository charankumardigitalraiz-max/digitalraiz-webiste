import { MetadataRoute } from 'next';
import { SITE_URL } from '@/constants/site';
import { blogPostsData } from '@/data/blogsData';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;
  const lastModified = new Date('2026-12-08');

  const routes = [
    { path: '', priority: 1.0 },
    { path: '/portfolio', priority: 0.9 },
    { path: '/about-us', priority: 0.9 },
    { path: '/insights/blog', priority: 0.8 },
    { path: '/contact', priority: 0.9 },
    { path: '/services', priority: 0.9 },
    { path: '/website-development-company-in-hyderabad', priority: 0.9 },
    { path: '/mobile-app-development-company-in-hyderabad', priority: 0.9 },
    { path: '/ai-ml-generative-ai-services', priority: 0.9 },
    { path: '/data-analytics-business-intelligence', priority: 0.9 },
    { path: '/cybersecurity-services', priority: 0.9 },
    { path: '/sap-cloud-services', priority: 0.9 },
    { path: '/salesforce-services', priority: 0.9 },
    { path: '/cloud-devops-services', priority: 0.9 },
    { path: '/software-testing-quality-assurance', priority: 0.9 },
    { path: '/digital-marketing-services-in-hyderabad', priority: 0.9 },
    { path: '/influencer-marketing', priority: 0.9 },
    { path: '/machine-learning', priority: 0.8 },
    { path: '/privacy-policy', priority: 0.9 },
    { path: '/terms-and-conditions', priority: 0.9 },
    ...blogPostsData.map((post) => ({
      path: `/insights/blog/${post.slug}`,
      priority: 0.7,
    })),
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified,
    priority: route.priority,
  }));
}

