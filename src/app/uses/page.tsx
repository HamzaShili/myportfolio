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
  description: 'The hardware, environments, and specialized tools I rely on to architect scalable SaaS and AI platforms.',
}

export default function Uses() {
  return (
    <SimpleLayout
      title="Hardware, engineering environments, and core tools I rely on."
      intro="Whether I am isolating complex multi-tenant database schemas, orchestrating local multi-agent AI pipelines, or fine-tuning real-time data streaming layers, a reliable, low-latency setup is non-negotiable. Here is the exact tech ecosystem I use daily."
    >
      <div className="space-y-20">
        <ToolsSection title="Workstation">
          <Tool title="16” MacBook Pro (Apple Silicon M-Series, Unified RAM)">
            The ultimate baseline for high-scale local architecture. Spinning up multiple multi-tenant microservices, running Redis pub/sub instances, and executing local Llama 3 weights simultaneously requires heavy, low-latency hardware. Apple Silicon handles it beautifully.
          </Tool>
          <Tool title="Dual 4K Displays & Ergonomic Setup">
            When you are tracking heavy asynchronous API logs on one monitor, engineering NestJS or FastAPI controllers in the center, and monitoring reactive mobile/web client states on the side, screen real estate translates directly into an architectural asset.
          </Tool>
        </ToolsSection>

        <ToolsSection title="Core Engineering & AI Stack">
          <Tool title="Cursor AI & VS Code">
            My primary IDE environment. I pair Cursor with strict manual design patterns to rapidly scaffold Prisma schemas, write TypeScript types, and accelerate boilerplate code generation while keeping absolute control over clean code standards.
          </Tool>
          <Tool title="Ollama & Local LLM Environments">
            Crucial for developing privacy-first AI pipelines. Running models like Llama 3 locally allows me to test and benchmark multi-agent frameworks (CrewAI) and test custom semantic layers before pushing production inferences to the cloud.
          </Tool>
          <Tool title="Docker Desktop">
            Indispensable for mirroring complex production environments locally. I use it to containerize microservices, manage isolated databases, and run local caching systems like Redis without creating dependency hell on my main OS.
          </Tool>
          <Tool title="TablePlus">
            A fast, native database client. When verifying Prisma migrations, checking raw SQL execution plans, or auditing strict multi-tenant row-level and schema isolations, TablePlus offers the speed and visual clarity needed.
          </Tool>
          <Tool title="Bruno / Postman">
            My go-to tools for building, testing, and documenting clean RESTful APIs. Excellent for validating complex custom headers, token states, and multi-tenant subpath routing rules.
          </Tool>
        </ToolsSection>

        <ToolsSection title="Design & Architecture Mapping">
          <Tool title="Figma & Eraser.io">
            Figma serves as my canvas for frontend prototyping and mapping out interactive layout strategies. For deep infrastructure architecture, I use whiteboards to visually map microservice dependencies, token-based SSO flows, and multi-tenant schema isolation models.
          </Tool>
        </ToolsSection>

        <ToolsSection title="Productivity & Terminal">
          <Tool title="iTerm2 + Oh My Zsh">
            Where a lot of the execution happens. Highly optimized with automated aliases, multi-pane splits, and Git hooks to navigate between separate frontend and backend repositories smoothly.
          </Tool>
          <Tool title="Notion">
            The central nervous system for my development backlogs, technical specifications, and system documentation. If an API specification or architectural rule isn't detailed here, it doesn't exist yet.
          </Tool>
        </ToolsSection>
      </div>
    </SimpleLayout>
  )
}