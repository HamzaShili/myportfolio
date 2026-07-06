import { Container } from '@/components/Container'
import { type Metadata } from 'next'
import Link from 'next/link'

function ArrowDownIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
    return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
            <path d="M4.75 8.75 8 12.25m0 0 3.25-3.5M8 12.25v-8.5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}

export const metadata: Metadata = {
    title: 'Resume | Hamza Shili',
    description: 'Professional Curriculum Vitae of Hamza Shili, AI-Driven Solution Architect & Technical Leader.',
}

export default function ResumePage() {
    return (
        <Container className="mt-16 sm:mt-24 print:mt-0 print:px-0">
            <div className="mx-auto max-w-4xl">

                {/* Action Header — Completely Hidden during Print */}
                <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-zinc-100 pb-6 dark:border-zinc-700/40 print:hidden">
                    <Link
                        href="/"
                        className="group flex text-sm font-medium text-zinc-600 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                    >
                        ← Back Home
                    </Link>
                    <a
                        href="/resume.pdf"
                        download="Hamza_Shili_CV.pdf"
                        className="inline-flex items-center gap-2 rounded-md bg-zinc-800 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                    >
                        Download PDF Version
                        <ArrowDownIcon className="h-4 w-4 stroke-current" />
                    </a>
                </div>

                {/* CV Document Body */}
                <article className="text-zinc-800 dark:text-zinc-200 print:text-black">

                    {/* Header Contact Section */}
                    <header className="border-b border-zinc-100 pb-8 dark:border-zinc-700/40 print:border-zinc-300 print:pb-4">
                        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl dark:text-zinc-100 print:text-black print:text-3xl">
                            Hamza Shili
                        </h1>
                        <p className="mt-2 text-xl font-medium text-teal-600 dark:text-teal-400 print:text-zinc-800 print:text-base print:font-bold">
                            AI-Driven Solution Architect & Technical Leader
                        </p>
                        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-600 dark:text-zinc-400 print:text-zinc-700 print:text-xs">
                            <span>📍 Tunis, Tunisia</span>
                            <span>✉️ <a href="mailto:hamzashili.pro@gmail.com" className="hover:underline">hamzashili.pro@gmail.com</a></span>
                            <span>🔗 <a href="https://linkedin.com/in/hamza-shili" target="_blank" className="hover:underline">linkedin.com/in/hamza-shili</a></span>
                            <span>💻 <a href="https://github.com/HamzaShili" target="_blank" className="hover:underline">github.com/HamzaShili</a></span>
                        </div>
                    </header>

                    {/* Professional Summary */}
                    <section className="py-8 border-b border-zinc-100 dark:border-zinc-700/40 print:border-zinc-300 print:py-4">
                        <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 print:text-black print:text-xs">
                            Professional Summary
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 print:text-zinc-700 print:text-xs">
                            Results-driven Solution Architect, Technical Product Leader, and former startup CTO with a proven track record of engineering scalable B2B SaaS platforms, cross-platform mobile ecosystems, and intelligent asynchronous AI pipelines. Combines a rigorous analytical foundation (Electrical Engineering Degree from ENIS) with top-tier full-stack execution. Expert in transforming high-level business vision into production-grade software, designing decoupled microservices, enforcing multi-tenant database isolation, and deploying data-private local multi-agent AI frameworks. Focused on architectural excellence, defensive security protocols, and aligning engineering outcomes with strategic business metrics.
                        </p>
                    </section>

                    {/* Core Competencies */}
                    <section className="py-8 border-b border-zinc-100 dark:border-zinc-700/40 print:border-zinc-300 print:py-4">
                        <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 print:text-black print:text-xs">
                            Core Competencies
                        </h2>
                        <div className="mt-4 grid grid-cols-1 gap-y-4 gap-x-8 sm:grid-cols-2 print:grid-cols-2 print:gap-y-3 print:gap-x-4">
                            <div>
                                <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 print:text-black print:text-xs">SaaS & AI Architecture</h3>
                                <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400 print:text-zinc-700">Multi-tenant schema isolation, distributed microservices, local multi-agent orchestration (CrewAI, LangChain), Retrieval-Augmented Generation (RAG), OpenAPI/Swagger specifications.</p>
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 print:text-black print:text-xs">Backend, Asynchrony & Security</h3>
                                <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400 print:text-zinc-700">NestJS, FastAPI, Python (asyncio), Node.js, PostgreSQL, Redis Pub/Sub, Server-Sent Events (SSE), Better-Auth, Keycloak (SSO), Role-Based Access Control (RBAC), secure dependency auditing.</p>
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 print:text-black print:text-xs">Frontend & Mobile</h3>
                                <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400 print:text-zinc-700">Next.js (App Router), React, React Native, Expo, Tailwind CSS, Zustand, TanStack Query.</p>
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 print:text-black print:text-xs">Deep Tech & Green Tech</h3>
                                <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400 print:text-zinc-700">IoT access control systems, Virtual Power Plant (VPP) simulation and modeling, native OCPP international standard implementations for smart EV charging fleets.</p>
                            </div>
                            <div className="sm:col-span-2 print:col-span-2">
                                <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 print:text-black print:text-xs">DevOps & Quality Assurance</h3>
                                <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400 print:text-zinc-700">Docker, Cloud Environments, CI/CD pipelines (Jenkins), automated code quality guardrails (SonarQube).</p>
                            </div>
                        </div>
                    </section>

                    {/* Professional Experience */}
                    <section className="py-8 border-b border-zinc-100 dark:border-zinc-700/40 print:border-zinc-300 print:py-4">
                        <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 print:text-black print:text-xs mb-6 print:mb-4">
                            Professional Experience
                        </h2>
                        <div className="space-y-8 print:space-y-4">

                            {/* Role 1 */}
                            <div className="print:break-inside-avoid">
                                <div className="flex flex-wrap justify-between items-baseline gap-x-2">
                                    <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 print:text-black print:text-sm">
                                        SaaS Architect & Lead AI Engineer <span className="text-sm font-normal text-zinc-500 print:text-zinc-600">| Freelance / Independent Projects</span>
                                    </h3>
                                    <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400 print:text-zinc-600 print:text-xs">01/2026 – Present</span>
                                </div>
                                <div className="text-xs text-zinc-500 dark:text-zinc-400 font-medium mt-0.5 print:text-zinc-600">Tunis, Tunisia</div>
                                <ul className="mt-3 list-disc pl-5 space-y-1.5 text-sm text-zinc-600 dark:text-zinc-400 print:text-zinc-700 print:text-xs print:pl-4 print:space-y-1">
                                    <li><strong>AI Sports Analytics Pipeline:</strong> Designed and deployed a production-grade asynchronous AI pipeline using FastAPI and CrewAI to orchestrate sequential multi-agent tactical analysis. Modeled a custom PostgreSQL semantic layer for context-rich data extraction feeding local Llama 3 inference models via Ollama.</li>
                                    <li><strong>Real-Time Data Streaming:</strong> Built a live progress-tracking dashboard leveraging Redis Pub/Sub and Server-Sent Events (SSE) to seamlessly handle asynchrony and latency in heavy LLM generation without client disconnection.</li>
                                    <li><strong>ScanOps SaaS:</strong> Architected a heavy B2B industrial SaaS featuring strict multi-tenant schema isolation, offline-first mobile workflows for field technicians, and an AI semantic data layer for natural language log querying.</li>
                                    <li><strong>Flow Drive Infrastructure:</strong> Engineered a microservices-driven driving school infrastructure, integrating an AI semantic business layer to abstract complex relational metrics into intuitive admin dashboards.</li>
                                </ul>
                            </div>

                            {/* Role 2 */}
                            <div className="print:break-inside-avoid">
                                <div className="flex flex-wrap justify-between items-baseline gap-x-2">
                                    <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 print:text-black print:text-sm">
                                        Co-Founder & Chief Technology Officer (CTO) <span className="text-sm font-normal text-zinc-500 print:text-zinc-600">| NeoPunic Tech</span>
                                    </h3>
                                    <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400 print:text-zinc-600 print:text-xs">07/2025 – 05/2026</span>
                                </div>
                                <div className="text-xs text-zinc-500 dark:text-zinc-400 font-medium mt-0.5 print:text-zinc-600">Sfax, Tunisia</div>
                                <ul className="mt-3 list-disc pl-5 space-y-1.5 text-sm text-zinc-600 dark:text-zinc-400 print:text-zinc-700 print:text-xs print:pl-4 print:space-y-1">
                                    <li><strong>Tech Strategy & Leadership:</strong> Co-founded the company, owning the global technical roadmap, product architecture, and engineering execution, effectively aligning development velocity with funding and business milestones.</li>
                                    <li><strong>Space Enhance PropTech OS:</strong> Designed and developed a PropTech OS for coworking space management featuring interactive layouts, automated billing workflows, real-time IoT access control, and a decoupled PWA client (Next.js & NestJS).</li>
                                    <li><strong>E-Mobility R&D:</strong> Architected an OCPP-compliant smart EV charging infrastructure, creating digital twins for fleet optimization and grid load balancing via Virtual Power Plants (VPP).</li>
                                </ul>
                            </div>

                            {/* Role 3 */}
                            <div className="print:break-inside-avoid">
                                <div className="flex flex-wrap justify-between items-baseline gap-x-2">
                                    <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 print:text-black print:text-sm">
                                        Lead Full-Stack Engineer (Frontend Web & Mobile) <span className="text-sm font-normal text-zinc-500 print:text-zinc-600">| SiFAST</span>
                                    </h3>
                                    <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400 print:text-zinc-600 print:text-xs">04/2022 – 06/2025</span>
                                </div>
                                <div className="text-xs text-zinc-500 dark:text-zinc-400 font-medium mt-0.5 print:text-zinc-600">Sfax/Tunis, Tunisia</div>
                                <ul className="mt-3 list-disc pl-5 space-y-1.5 text-sm text-zinc-600 dark:text-zinc-400 print:text-zinc-700 print:text-xs print:pl-4 print:space-y-1">
                                    <li><strong>Flow Up SaaS Ecosystem (Web & Mobile):</strong> Co-architected the global multi-platform ecosystem (native Web and Mobile applications using Expo / React Native) for enterprise governance and multi-tier regulatory compliance. Implemented enterprise SSO via Keycloak, dynamic business workflow routing, and designed a highly reusable, modular design system (Next.js, Shadcn/ui).</li>
                                    <li><strong>Field Mobile Application (Good Job Project):</strong> Developed a high-performance cross-platform mobile application (React Native, Expo) for real-time field operations tracking. Integrated advanced native hardware APIs and established complex synchronization pipelines with Microsoft Graph (SharePoint).</li>
                                    <li><strong>Performance Optimization:</strong> Boosted overall rendering and interface fluidity by 25% across both Web and Mobile platforms by implementing advanced code-splitting, lazy loading, and an aggressive client-side caching strategy (TanStack Query, Zustand).</li>
                                    <li><strong>DevOps & Security:</strong> Maintained automated code quality gates and CI/CD pipelines (Docker, Jenkins, SonarQube) while enforcing defensive security standards to safeguard applications against OWASP vulnerabilities.</li>
                                </ul>
                            </div>

                            {/* Role 4 */}
                            <div className="print:break-inside-avoid">
                                <div className="flex flex-wrap justify-between items-baseline gap-x-2">
                                    <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 print:text-black print:text-sm">
                                        Full-Stack JS Instructor <span className="text-sm font-normal text-zinc-500 print:text-zinc-600">| DevMastery</span>
                                    </h3>
                                    <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400 print:text-zinc-600 print:text-xs">01/2023 – 02/2024</span>
                                </div>
                                <div className="text-xs text-zinc-500 dark:text-zinc-400 font-medium mt-0.5 print:text-zinc-600">Sfax, Tunisia (Concurrent / Part-Time Role)</div>
                                <ul className="mt-3 list-disc pl-5 space-y-1.5 text-sm text-zinc-600 dark:text-zinc-400 print:text-zinc-700 print:text-xs print:pl-4 print:space-y-1">
                                    <li><strong>Curriculum Engineering:</strong> Designed advanced pedagogical tracks covering JavaScript/TypeScript, React.js, Node.js/NestJS, and global state management architectures.</li>
                                    <li><strong>Mentorship & Delivery:</strong> Supervised engineering students on graduation projects, enforcing production-grade industry standards: Clean Code, decoupled architectures, strict code reviews, and Agile methodologies.</li>
                                </ul>
                            </div>

                            {/* Role 5 */}
                            <div className="print:break-inside-avoid">
                                <div className="flex flex-wrap justify-between items-baseline gap-x-2">
                                    <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 print:text-black print:text-sm">
                                        Freelance Software Engineer <span className="text-sm font-normal text-zinc-500 print:text-zinc-600">| Self-Employed</span>
                                    </h3>
                                    <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400 print:text-zinc-600 print:text-xs">06/2020 – 03/2022</span>
                                </div>
                                <div className="text-xs text-zinc-500 dark:text-zinc-400 font-medium mt-0.5 print:text-zinc-600">Tunis/Sfax, Tunisia</div>
                                <ul className="mt-3 list-disc pl-5 space-y-1.5 text-sm text-zinc-600 dark:text-zinc-400 print:text-zinc-700 print:text-xs print:pl-4 print:space-y-1">
                                    <li><strong>End-to-End Delivery:</strong> Analyzed business requirements for diverse clients, modeled relational database schemas, and deployed tailor-made web applications.</li>
                                    <li><strong>Technical Integration:</strong> Built dynamic frontends and robust REST APIs using modern JavaScript/TypeScript ecosystems.</li>
                                </ul>
                            </div>

                            {/* Role 6 */}
                            <div className="print:break-inside-avoid">
                                <div className="flex flex-wrap justify-between items-baseline gap-x-2">
                                    <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 print:text-black print:text-sm">
                                        Software Engineer Intern (Graduation Project / PFE) <span className="text-sm font-normal text-zinc-500 print:text-zinc-600">| Primatec Engineering</span>
                                    </h3>
                                    <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400 print:text-zinc-600 print:text-xs">02/2020 – 05/2020</span>
                                </div>
                                <div className="text-xs text-zinc-500 dark:text-zinc-400 font-medium mt-0.5 print:text-zinc-600">Sfax, Tunisia</div>
                                <ul className="mt-3 list-disc pl-5 space-y-1.5 text-sm text-zinc-600 dark:text-zinc-400 print:text-zinc-700 print:text-xs print:pl-4 print:space-y-1">
                                    <li><strong>Machine Learning Automation:</strong> Researched and integrated Machine Learning algorithms to automate software test case generation, successfully reducing manual QA overhead.</li>
                                    <li><strong>Full-Stack Implementation:</strong> Built a monitoring dashboard using Angular for the frontend and a processing API using Python (Flask). Handled test scenario persistence utilizing MongoDB.</li>
                                </ul>
                            </div>

                        </div>
                    </section>

                    {/* Project Focus Grid */}
                    <section className="py-8 border-b border-zinc-100 dark:border-zinc-700/40 print:border-zinc-300 print:py-4 print:break-inside-avoid">
                        <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 print:text-black print:text-xs mb-4">
                            Project Focus Highlights
                        </h2>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 print:grid-cols-2 print:gap-3">
                            <div className="rounded-xl border border-zinc-100 p-4 dark:border-zinc-800 print:border-zinc-200 print:p-2">
                                <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 print:text-black print:text-xs">Multi-Agent Sports Analytics Pipeline (2026)</h3>
                                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 print:text-zinc-700">FastAPI, CrewAI, Ollama (Llama 3), Redis Pub/Sub, PostgreSQL, SSE.</p>
                            </div>
                            <div className="rounded-xl border border-zinc-100 p-4 dark:border-zinc-800 print:border-zinc-200 print:p-2">
                                <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 print:text-black print:text-xs">ScanOps</h3>
                                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 print:text-zinc-700">B2B Industrial SaaS — NestJS, PostgreSQL Multi-tenancy, AI Semantic Data Layer.</p>
                            </div>
                            <div className="rounded-xl border border-zinc-100 p-4 dark:border-zinc-800 print:border-zinc-200 print:p-2">
                                <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 print:text-black print:text-xs">Space Enhance (NeoPunic Tech)</h3>
                                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 print:text-zinc-700">PropTech OS — Next.js, TypeScript Microservices, IoT Protocols, Automated Billing.</p>
                            </div>
                            <div className="rounded-xl border border-zinc-100 p-4 dark:border-zinc-800 print:border-zinc-200 print:p-2">
                                <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 print:text-black print:text-xs">Flow Drive</h3>
                                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 print:text-zinc-700">Infrastructure SaaS — TypeScript Microservices, OpenAPI, Advanced Scheduling APIs.</p>
                            </div>
                        </div>
                    </section>

                    {/* Education and Languages */}
                    <section className="py-8 print:py-4 print:break-inside-avoid">
                        <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 print:text-black print:text-xs">
                            Education & Professional Training
                        </h2>
                        <div className="mt-4 space-y-4 print:space-y-2">
                            <div>
                                <div className="flex flex-wrap justify-between items-baseline gap-x-2">
                                    <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 print:text-black print:text-xs">
                                        National Engineering Degree in Electrical Engineering
                                    </h3>
                                    <span className="text-xs text-zinc-500 dark:text-zinc-400 print:text-zinc-600">Graduated 2020</span>
                                </div>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium print:text-zinc-600">National School of Engineers of Sfax (ENIS)</p>
                                <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400 print:text-zinc-700">Core focus on theoretical electrical systems, network logic, industrial automation, and IoT fundamentals.</p>
                            </div>

                            <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 print:border-zinc-200 print:pt-1">
                                <div className="flex flex-wrap justify-between items-baseline gap-x-2">
                                    <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 print:text-black print:text-xs">
                                        Professional Certification in Software Engineering
                                    </h3>
                                    <span className="text-xs text-zinc-500 dark:text-zinc-400 print:text-zinc-600">2021 – 2022</span>
                                </div>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium print:text-zinc-600">ESPS Sfax</p>
                                <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400 print:text-zinc-700">Intensive specialization curriculum focused on advanced programming paradigms and enterprise software architecture.</p>
                            </div>

                            <div className="pt-4 print:pt-2">
                                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 print:text-black print:text-[10px]">Languages</h3>
                                <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-xs text-zinc-600 dark:text-zinc-400 print:text-zinc-700">
                                    <span><strong>English:</strong> Full Professional Proficiency</span>
                                    <span><strong>French:</strong> Full Professional Proficiency</span>
                                    <span><strong>Arabic:</strong> Native Proficiency</span>
                                </div>
                            </div>
                        </div>
                    </section>

                </article>
            </div>
        </Container>
    )
}