import { type Metadata } from 'next'

import { Providers } from '@/app/providers'
import { Layout } from '@/components/Layout'

import '@/styles/tailwind.css'

export const metadata: Metadata = {
  title: {
    template: '%s - Hamza Shili',
    default:
      'Hamza Shili - Senior Full-Stack SaaS Engineer (Next.js, NestJS, PostgreSQL)',
  },
  description:
    'I’m Hamza, a Senior Full-Stack SaaS Engineer specializing in multi-tenant B2B platforms, merchant dashboards, and scalable APIs built with React, Next.js, TypeScript, Node.js, NestJS, PostgreSQL, Redis, and Docker.',
  keywords: [
    'Full-Stack SaaS Engineer',
    'Senior Full-Stack Developer',
    'Next.js',
    'React.js',
    'TypeScript',
    'Node.js',
    'NestJS',
    'PostgreSQL',
    'Redis',
    'Docker',
    'Multi-Tenant Architecture',
    'E-Commerce SaaS',
    'Freelance Remote',
  ],
  openGraph: {
    title: 'Hamza Shili - Senior Full-Stack SaaS Engineer',
    description:
      'Building multi-tenant B2B SaaS platforms, merchant back-offices, and scalable APIs with Next.js, NestJS, TypeScript, PostgreSQL & Redis.',
    url: process.env.NEXT_PUBLIC_SITE_URL,
    siteName: 'Hamza Shili',
    type: 'website',
  },
  alternates: {
    types: {
      'application/rss+xml': `${process.env.NEXT_PUBLIC_SITE_URL}/feed.xml`,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="flex h-full bg-zinc-50 dark:bg-black">
        <Providers>
          <div className="flex w-full">
            <Layout>{children}</Layout>
          </div>
        </Providers>
      </body>
    </html>
  )
}