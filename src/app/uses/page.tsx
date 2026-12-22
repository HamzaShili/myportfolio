import { Card } from '@/components/Card'
import { Section } from '@/components/Section'
import { SimpleLayout } from '@/components/SimpleLayout'

function ToolsSection({
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof Section>) {
  return (
    <Section {...props}>
      <ul role="list" className="space-y-16">
        {children}
      </ul>
    </Section>
  )
}

function Tool({
  title,
  href,
  children,
}: {
  title: string
  href?: string
  children: React.ReactNode
}) {
  return (
    <Card as="li">
      <Card.Title as="h3" href={href}>
        {title}
      </Card.Title>
      <Card.Description>{children}</Card.Description>
    </Card>
  )
}

export const metadata = {
  title: 'Uses & Engineering Stack',
  description:
    'The hardware, development environments, and tools I rely on daily to build and ship scalable multi-tenant SaaS platforms.',
}

export default function Uses() {
  return (
    <SimpleLayout
      title="Hardware, development environments, and core tools I rely on."
      intro="Whether I am isolating multi-tenant PostgreSQL schemas, building Next.js merchant dashboards, or debugging NestJS APIs and Redis queues, a fast, reliable local setup makes a real difference. Here is the stack I use daily."
    >
      <div className="space-y-20">
        <ToolsSection title="Workstation">
          <Tool title="16” MacBook Pro (Apple Silicon M-Series, Unified RAM)">
            My daily driver for full-stack SaaS development. Spinning up containerized Next.js apps, NestJS services, PostgreSQL, and Redis instances simultaneously runs smoothly and quietly with zero friction.
          </Tool>
          <Tool title="Dual 4K Displays & Ergonomic Setup">
            Tracking API logs on one screen, writing TypeScript and NestJS controllers in the center, and inspecting Next.js UI states on the side speeds up debugging and code reviews.
          </Tool>
        </ToolsSection>

        <ToolsSection title="Core Engineering Stack">
          <Tool title="Cursor AI & VS Code">
            My primary IDE setup. I use Cursor alongside strict TypeScript and Clean Code patterns to speed up boilerplate, refactor components, and scaffold database schemas while keeping full control over architecture.
          </Tool>
          <Tool title="Docker Desktop">
            Indispensable for mirroring production environments locally. I use it to containerize services, manage isolated PostgreSQL databases, and run Redis instances consistently across staging and production.
          </Tool>
          <Tool title="TablePlus">
            A fast, native database client. Ideal for verifying migrations, checking SQL execution plans, and auditing multi-tenant row-level and schema isolation in PostgreSQL.
          </Tool>
          <Tool title="Bruno / Postman">
            My go-to tools for building, testing, and documenting RESTful APIs—especially useful for validating auth tokens, webhooks, and multi-tenant headers.
          </Tool>
        </ToolsSection>

        <ToolsSection title="Design & Architecture Mapping">
          <Tool title="Figma & Eraser.io">
            Figma is where I review UI/UX prototypes and component systems. Eraser.io handles architecture diagrams—mapping service boundaries, SSO/RBAC flows, and PostgreSQL tenant schemas.
          </Tool>
        </ToolsSection>

        <ToolsSection title="Productivity & Terminal">
          <Tool title="iTerm2 + Oh My Zsh">
            Optimized with aliases, split panes, and Git workflows for jumping smoothly between frontend, backend, and deployment repositories.
          </Tool>
          <Tool title="Notion">
            My workspace for technical specs, sprint backlogs, and API documentation.
          </Tool>
        </ToolsSection>
      </div>
    </SimpleLayout>
  )
}