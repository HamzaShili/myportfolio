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
    'I’m Hamza Shili. AI-Driven Solution Architect and Technical Leader bridging the gap between high-scale systems, multi-tenancy, and local intelligent pipelines.',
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
            I’m Hamza Shili. I bridge the gap between heavy software architecture, secure multi-tenancy, and local AI orchestration.
          </h1>
          <div className="mt-6 space-y-7 text-base text-zinc-600 dark:text-zinc-400">
            <p>
              My journey started with an engineering degree in Electrical Engineering, where I developed a rigorous problem-solving mindset. However, my passion for building at scale quickly led me to core software engineering, where I have spent years architecting high-performance B2B SaaS platforms, complex multi-tenant backends, and decoupled client-server ecosystems.
            </p>
            <p>
              As a former startup co-founder and CTO based in Tunisia, I learned early on that great software isn’t just about writing code—it’s about structural ownership, robust data modeling, and strategic execution. I specialize in designing rock-solid multi-tenant database isolations, secure session architectures (using modern stacks like Better-Auth or Keycloak), and scalable APIs that systematically eliminate technical debt.
            </p>
            <p>
              Currently, my work focuses on intelligent product development—taking complex business logic from initial idea to robust, production-grade deployment. This includes designing architectures like **ScanOps**, a heavy industrial SaaS mapping physical workflows into complex web layers. I am also deeply invested in the local AI ecosystem, building production-grade **asynchronous AI pipelines** using FastAPI and CrewAI to orchestrate multi-agent tactical execution, powered by custom PostgreSQL semantic layers and local LLMs (Llama 3 via Ollama) for absolute data privacy.
            </p>
            <p>
              At the intersection of code and infrastructure, I still leverage my electrical roots. Through green tech research, I actively model software solutions for smart-charging EV fleets, Virtual Power Plant (VPP) systems, and native compliance with international standards like OCPP.
            </p>
            <p>
              Today, I operate as an AI-Driven Solution Architect and Technical Leader, helping teams build ultra-reliable web and mobile applications using Next.js, NestJS, React Native, and Python. Whether I'm designing an enterprise framework from scratch or leading agile engineering squads, my ultimate focus is architectural excellence in every single commit.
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