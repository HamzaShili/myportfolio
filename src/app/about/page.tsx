import clsx from 'clsx'
import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { Container } from '@/components/Container'
import {
  GitHubIcon,
  LinkedInIcon,
  XIcon,
} from '@/components/SocialIcons'
import portraitImage from '@/images/portrait.jpeg'

function SocialLink({
  className,
  href,
  children,
  icon: Icon,
}: {
  className?: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  children: React.ReactNode
}) {
  return (
    <li className={clsx(className, 'flex')}>
      <Link
        href={href}
        className="group flex text-sm font-medium text-zinc-800 transition hover:text-teal-500 dark:text-zinc-200 dark:hover:text-teal-500"
      >
        <Icon className="h-6 w-6 flex-none fill-zinc-500 transition group-hover:fill-teal-500" />
        <span className="ml-4">{children}</span>
      </Link>
    </li>
  )
}

function MailIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M6 5a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H6Zm.245 2.187a.75.75 0 0 0-.99 1.126l6.25 5.5a.75.75 0 0 0 .99 0l6.25-5.5a.75.75 0 0 0-.99-1.126L12 12.251 6.245 7.187Z"
      />
    </svg>
  )
}

export const metadata: Metadata = {
  title: 'About',
  description:
    'I’m Hamza Shili, a Senior Full-Stack SaaS Engineer building multi-tenant B2B platforms, merchant dashboards, and scalable APIs with Next.js, NestJS, TypeScript, PostgreSQL, and Redis.',
}

export default function About() {
  return (
    <Container className="mt-16 sm:mt-32">
      <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12">
        <div className="lg:pl-20">
          <div className="max-w-xs px-2.5 lg:max-w-none">
            <Image
              src={portraitImage}
              alt="Hamza Shili"
              sizes="(min-width: 1024px) 32rem, 20rem"
              className="aspect-square rotate-3 rounded-2xl bg-zinc-100 object-cover dark:bg-zinc-800"
            />
          </div>
        </div>
        <div className="lg:order-first lg:row-span-2">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
            I’m Hamza Shili. I build scalable multi-tenant SaaS platforms and modern web applications.
          </h1>
          <div className="mt-6 space-y-7 text-base text-zinc-600 dark:text-zinc-400">
            <p>
              My journey started with an engineering degree from ENIS, where I built a rigorous, systems-first problem-solving mindset. My focus quickly centered on full-stack software engineering—architecting production B2B SaaS platforms, clean merchant back-offices, and resilient client-server ecosystems.
            </p>
            <p>
              As a founding engineer and former startup co-founder, I learned early on that great software isn’t just about shipping features—it’s about data integrity, performance, and business impact. I specialize in <strong>strict multi-tenant database isolation in PostgreSQL</strong>, secure authentication and RBAC flows (<strong>Keycloak, OIDC, Better-Auth</strong>), and well-structured <strong>REST/OpenAPI</strong> services built with Node.js, NestJS, and TypeScript.
            </p>
            <p>
              On the front end, I craft fast, intuitive admin dashboards, customer portals, and user flows using <strong>React, Next.js (App Router), TypeScript, Tailwind CSS, and TanStack Query</strong>. Whether it’s building <strong>NeoPass</strong>—a multi-tenant retail and digital loyalty platform for merchants—or shipping enterprise compliance workflows at SiFAST, I focus on clean architecture and maintainable code that teams can scale with confidence.
            </p>
            <p>
              For infrastructure and performance, I rely on <strong>Redis</strong> for caching and real-time state, <strong>Docker</strong> for consistent containerized deployments, and automated CI/CD pipelines to keep releases fast and predictable.
            </p>
            <p>
              Today, I work remotely as a Senior Full-Stack SaaS Engineer with startups and product teams across Europe (FR/EN)—helping them turn complex product requirements into secure, high-performing web platforms.
            </p>
          </div>
        </div>
        <div className="lg:pl-20">
          <ul role="list">
            <SocialLink href="https://github.com/HamzaShili" icon={GitHubIcon}>
              Follow on GitHub
            </SocialLink>
            <SocialLink href="https://linkedin.com/in/hamza-shili" icon={LinkedInIcon} className="mt-4">
              Connect on LinkedIn
            </SocialLink>
            <SocialLink href="https://x.com/ShiliHamza" icon={XIcon} className="mt-4">
              Follow on X
            </SocialLink>
            <SocialLink
              href="mailto:hamzashili.pro@gmail.com"
              icon={MailIcon}
              className="mt-8 border-t border-zinc-100 pt-8 dark:border-zinc-700/40"
            >
              hamzashili.pro@gmail.com
            </SocialLink>
          </ul>
        </div>
      </div>
    </Container>
  )
}