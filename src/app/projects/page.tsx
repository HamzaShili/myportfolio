import { type Metadata } from 'next'
import Image from 'next/image'

import { Card } from '@/components/Card'
import { SimpleLayout } from '@/components/SimpleLayout'

import logoFlowDrive from '@/images/logos/flowdrive.svg'
import logoFlowUp from '@/images/logos/flowup.svg'
import logoGoodJob from '@/images/logos/goodjob.svg'
import logoSpaceEnhance from '@/images/logos/neopunic.svg'
import logoScanOps from '@/images/logos/scanops.svg'

const projects = [
  {
    name: 'AI Sports Analytics Pipeline',
    description:
      'A production-grade asynchronous AI pipeline using FastAPI and CrewAI to orchestrate sequential multi-agent tactical analysis, powered by a custom PostgreSQL semantic layer and local Llama 3 inference models.',
    link: { href: 'https://github.com/HamzaShili/world-cup-analytics', label: 'github.com/world-cup-analytics' },
    logo: logoScanOps, // Remplacer par l'icône appropriée si nécessaire
  },
  {
    name: 'Space Enhance (NeoPunic)',
    description:
      'A PropTech OS for coworking ecosystems integrating interactive floorplans (AssetMap), automated local billing workflows, real-time IoT access controls, and a fully decoupled PWA client portal.',
    link: { href: 'https://github.com/HamzaShili', label: 'neopunic.tech' },
    logo: logoSpaceEnhance,
  },
  {
    name: 'ScanOps',
    description:
      'A B2B Industrial Scan SaaS engineered with strict multi-tenant schema isolation and an integrated AI semantic data layer, allowing executive teams to safely query fragmented telemetry and reporting logs using natural language.',
    link: { href: 'https://github.com/HamzaShili', label: 'github.com/scanops' },
    logo: logoScanOps,
  },
  {
    name: 'Flow Drive',
    description:
      'A microservices-driven driving school infrastructure featuring an AI semantic business layer to abstract raw database structures, enabling non-technical admins to pull complex metrics and schedule insights intuitively.',
    link: { href: 'https://github.com/HamzaShili', label: 'github.com/flow-drive' },
    logo: logoFlowDrive,
  },
  {
    name: 'E-Mobility Smart Charging',
    description:
      'An R&D Virtual Power Plant (VPP) architecture blueprint tailored for fleet optimization, complying natively with the OCPP standard to safely balance local electrical grids.',
    link: { href: 'https://github.com/HamzaShili', label: 'github.com/e-mobility' },
    logo: logoSpaceEnhance,
  },
  {
    name: 'Flow Up (SiFAST)',
    description:
      'An enterprise B2B governance and compliance application built to streamline complex multi-tiered project regulations, automated approval workflows, and master resource scheduling.',
    link: { href: 'https://linkedin.com/in/hamza-shili', label: 'sifast.com' },
    logo: logoFlowUp,
  },
  {
    name: 'Good Job (SiFAST)',
    description:
      'A high-performance cross-platform field operations application built with React Native/Expo, leveraging hardware APIs and complex Microsoft Graph sync pipelines for real-time data persistence.',
    link: { href: 'https://linkedin.com/in/hamza-shili', label: 'sifast.com' },
    logo: logoGoodJob,
  },
]

function LinkIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M15.712 11.823a.75.75 0 1 0 1.06 1.06l-1.06-1.06Zm-4.95 1.768a.75.75 0 0 0 1.06-1.06l-1.06 1.06Zm-2.475-1.414a.75.75 0 1 0-1.06-1.06l1.06 1.06Zm4.95-1.768a.75.75 0 1 0-1.06 1.06l1.06-1.06Zm3.359.53-.884.884 1.06 1.06.885-.883-1.061-1.06Zm-4.95-2.12 1.414-1.415L12 6.344l-1.415 1.413 1.061 1.061Zm0 3.535a2.5 2.5 0 0 1 0-3.536l-1.06-1.06a4 4 0 0 0 0 5.656l1.06-1.06Zm4.95-4.95a2.5 2.5 0 0 1 0 3.535L17.656 12a4 4 0 0 0 0-5.657l-1.06 1.06Zm1.06-1.06a4 4 0 0 0-5.656 0l1.06 1.06a2.5 2.5 0 0 1 3.536 0l1.06-1.06Zm-7.07 7.07.176.177 1.06-1.06-.176-.177-1.06 1.06Zm-3.183-.353.884-.884-1.06-1.06-.884.883 1.06 1.06Zm4.95 2.121-1.414 1.414 1.06 1.06 1.415-1.413-1.06-1.061Zm0-3.536a2.5 2.5 0 0 1 0 3.536l1.06 1.06a4 4 0 0 0 0-5.656l-1.06 1.06Zm-4.95 4.95a2.5 2.5 0 0 1 0-3.535L6.344 12a4 4 0 0 0 0 5.656l1.06-1.06Zm-1.06 1.06a4 4 0 0 0 5.657 0l-1.061-1.06a2.5 2.5 0 0 1-3.535 0l-1.061 1.06Zm7.07-7.07-.176-.177-1.06 1.06.176.178 1.06-1.061Z"
        fill="currentColor"
      />
    </svg>
  )
}

export const metadata: Metadata = {
  title: 'Projects & Systems Architecture',
  description: 'A collection of multi-tenant B2B SaaS platforms, deep-tech systems, and core applications I have engineered.',
}

export default function Projects() {
  return (
    <SimpleLayout
      title="Production platforms and deep-tech architectures I've brought to life."
      intro="From orchestrating secure, multi-tenant infrastructures as a startup CTO to optimizing enterprise software and field-operation tech stacks, here is the selection of systems defining my architectural output."
    >
      <ul
        role="list"
        className="grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((project) => (
          <Card as="li" key={project.name}>
            <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-md ring-1 shadow-zinc-800/5 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
              <Image
                src={project.logo}
                alt={`${project.name} logo`}
                className="h-7 w-7 object-contain"
                unoptimized
              />
            </div>
            <h2 className="mt-6 text-base font-semibold text-zinc-800 dark:text-zinc-100">
              <Card.Link href={project.link.href} target="_blank">
                {project.name}
              </Card.Link>
            </h2>
            <Card.Description>{project.description}</Card.Description>
            <p className="relative z-10 mt-6 flex text-sm font-medium text-zinc-400 transition group-hover:text-teal-500 dark:text-zinc-200">
              <LinkIcon className="h-6 w-6 flex-none" />
              <span className="ml-2">{project.link.label}</span>
            </p>
          </Card>
        ))}
      </ul>
    </SimpleLayout>
  )
}