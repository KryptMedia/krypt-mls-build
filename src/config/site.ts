/**
 * Site Configuration
 *
 * SEO and metadata configuration for S3K Tech applications.
 */

export const siteConfig = {
  name: "S3K Next.js Template",
  description: "Internal Next.js 16 template for S3K Tech applications",
  url: "https://s3ktech.ai",
  ogImage: "https://s3ktech.ai/og.jpg",
  links: {
    docs: "https://nextjs.org/docs",
    github: "https://github.com/s3k-tech",
  },
  creator: "S3K Tech",
  keywords: ["Next.js", "React", "TypeScript", "Tailwind CSS", "S3K Tech"],
} as const;

export type SiteConfig = typeof siteConfig;
