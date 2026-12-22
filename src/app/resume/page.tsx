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
    description: 'Curriculum Vitae of Hamza Shili, Senior Full-Stack SaaS Engineer specializing in React, Next.js, TypeScript, Node.js, NestJS, PostgreSQL, Redis, and Docker.',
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
                            Senior Full-Stack SaaS Engineer · Next.js, NestJS, PostgreSQL &amp; Redis
                        </p>
                        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-600 dark:text-zinc-400 print:text-zinc-700 print:text-xs">
                            <span>📍 Tunis, Tunisia (100% Remote — FR/EN)</span>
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
                            Senior Full-Stack SaaS Engineer with 5+ years of experience architecting and shipping multi-tenant B2B platforms, merchant back-offices, and scalable REST APIs. Strong hands-on mastery of React, Next.js (App Router), TypeScript, Node.js, NestJS, PostgreSQL, Redis, and Docker, backed by an engineering degree from ENIS and 0-to-1 product delivery experience. Focused on strict tenant data isolation, RBAC/SSO security, checkout/subscription reliability, and fast remote execution for European teams.
                        </p>
                    </section>

                    {/* Core Competencies */}
                    <section className="py-8 border-b border-zinc-100 dark:border-zinc-700/40 print:border-zinc-300 print:py-4">
                        <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 print:text-black print:text-xs">
                            Core Competencies
                        </h2>
                        <div className="mt-4 grid grid-cols-1 gap-y-4 gap-x-8 sm:grid-cols-2 print:grid-cols-2 print:gap-y-3 print:gap-x-4">
                            <div>
                                <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 print:text-black print:text-xs">Frontend &amp; SaaS Dashboards</h3>
                                <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400 print:text-zinc-700">React.js, Next.js (App Router), TypeScript, Tailwind CSS, Shadcn/ui, TanStack Query, Zustand, React Native / Expo.</p>
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 print:text-black print:text-xs">Backend, APIs &amp; Multi-Tenancy</h3>
                                <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400 print:text-zinc-700">Node.js, NestJS, REST/OpenAPI, PostgreSQL (schema &amp; row-level isolation), Redis (caching, queues, Pub/Sub), Keycloak, OIDC, Better-Auth, RBAC, OWASP.</p>
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 print:text-black print:text-xs">Cloud, DevOps &amp; Quality</h3>
                                <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400 print:text-zinc-700">Docker, Docker Compose, Linux/Cloud VPS, Git, CI/CD pipelines (Jenkins, GitHub Actions), Nginx/Traefik, SonarQube.</p>
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 print:text-black print:text-xs">Commerce, AI &amp; Data Extensions</h3>
                                <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400 print:text-zinc-700">Multi-tenant merchant workflows, subscription &amp; loyalty pass systems, FastAPI, pgvector semantic search, SSE streaming.</p>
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
                                        Senior Full-Stack SaaS Engineer <span className="text-sm font-normal text-zinc-500 print:text-zinc-600">| Freelance / Independent</span>
                                    </h3>
                                    <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400 print:text-zinc-600 print:text-xs">06/2026 – Present</span>
                                </div>
                                <div className="text-xs text-zinc-500 dark:text-zinc-400 font-medium mt-0.5 print:text-zinc-600">Tunis, Tunisia · Remote</div>
                                <ul className="mt-3 list-disc pl-5 space-y-1.5 text-sm text-zinc-600 dark:text-zinc-400 print:text-zinc-700 print:text-xs print:pl-4 print:space-y-1">
                                    <li><strong>Multi-Tenant SaaS &amp; Security:</strong> Architected B2B backends with strict PostgreSQL tenant isolation, REST/OpenAPI services (Node.js, NestJS, TypeScript), and unified authentication (Keycloak, OIDC) hardened against OWASP BOLA vulnerabilities.</li>
                                    <li><strong>Real-Time State &amp; Performance:</strong> Built live dashboards leveraging Redis Pub/Sub and Server-Sent Events (SSE) for low-latency state updates and resilient client-server communication.</li>
                                    <li><strong>ScanOps &amp; Flow Drive:</strong> Delivered multi-tenant SaaS modules and microservices with clean relational schemas, RBAC access controls, and admin reporting interfaces.</li>
                                </ul>
                            </div>

                            {/* Role 2 */}
                            <div className="print:break-inside-avoid">
                                <div className="flex flex-wrap justify-between items-baseline gap-x-2">
                                    <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 print:text-black print:text-sm">
                                        Co-Founder &amp; Founding Full-Stack Engineer <span className="text-sm font-normal text-zinc-500 print:text-zinc-600">| NeoPunic Tech</span>
                                    </h3>
                                    <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400 print:text-zinc-600 print:text-xs">07/2025 – 05/2026</span>
                                </div>
                                <div className="text-xs text-zinc-500 dark:text-zinc-400 font-medium mt-0.5 print:text-zinc-600">Remote</div>
                                <ul className="mt-3 list-disc pl-5 space-y-1.5 text-sm text-zinc-600 dark:text-zinc-400 print:text-zinc-700 print:text-xs print:pl-4 print:space-y-1">
                                    <li><strong>NeoPass Multi-Tenant Retail SaaS:</strong> Defined the technical roadmap and engineered a merchant platform from 0 to 1 for digital loyalty cards, subscriptions, and Apple/Google Wallet passes using Next.js, NestJS, and PostgreSQL.</li>
                                    <li><strong>Tenant Isolation &amp; Billing Workflows:</strong> Implemented isolated merchant workspaces, RBAC permissions, and tiered subscription flows.</li>
                                    <li><strong>Cloud &amp; CI/CD:</strong> Deployed containerized staging and production environments with Docker, automated CI/CD, and reverse-proxy routing.</li>
                                </ul>
                            </div>

                            {/* Role 3 */}
                            <div className="print:break-inside-avoid">
                                <div className="flex flex-wrap justify-between items-baseline gap-x-2">
                                    <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 print:text-black print:text-sm">
                                        Lead Full-Stack Engineer (Web &amp; Mobile) <span className="text-sm font-normal text-zinc-500 print:text-zinc-600">| SiFAST</span>
                                    </h3>
                                    <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400 print:text-zinc-600 print:text-xs">04/2022 – 06/2025</span>
                                </div>
                                <div className="text-xs text-zinc-500 dark:text-zinc-400 font-medium mt-0.5 print:text-zinc-600">Sfax, Tunisia</div>
                                <ul className="mt-3 list-disc pl-5 space-y-1.5 text-sm text-zinc-600 dark:text-zinc-400 print:text-zinc-700 print:text-xs print:pl-4 print:space-y-1">
                                    <li><strong>Flow Up B2B SaaS:</strong> Architected a compliance and workflow platform using Next.js, TypeScript, Tailwind CSS, Shadcn/ui, and TanStack Table with Keycloak SSO.</li>
                                    <li><strong>Good Job Field App:</strong> Built a React Native / Expo mobile application with hardware integrations and Microsoft Graph API sync pipelines.</li>
                                    <li><strong>Performance Optimization:</strong> Improved frontend performance by 25% via code-splitting, lazy loading, and caching (TanStack Query, Zustand).</li>
                                    <li><strong>Security &amp; DevOps:</strong> Maintained OWASP controls and automated CI/CD quality gates (Docker, Jenkins, SonarQube).</li>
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
                                <div className="text-xs text-zinc-500 dark:text-zinc-400 font-medium mt-0.5 print:text-zinc-600">Sfax, Tunisia · Hybrid</div>
                                <ul className="mt-3 list-disc pl-5 space-y-1.5 text-sm text-zinc-600 dark:text-zinc-400 print:text-zinc-700 print:text-xs print:pl-4 print:space-y-1">
                                    <li>Designed curricula and mentored developers in JavaScript/TypeScript, React.js, Node.js/NestJS, Clean Code, Git workflows, and code reviews.</li>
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
                                <div className="text-xs text-zinc-500 dark:text-zinc-400 font-medium mt-0.5 print:text-zinc-600">Tunis / Sfax, Tunisia</div>
                                <ul className="mt-3 list-disc pl-5 space-y-1.5 text-sm text-zinc-600 dark:text-zinc-400 print:text-zinc-700 print:text-xs print:pl-4 print:space-y-1">
                                    <li>Delivered end-to-end web applications, relational database schemas, and RESTful APIs for commercial clients.</li>
                                </ul>
                            </div>

                            {/* Role 6 */}
                            <div className="print:break-inside-avoid">
                                <div className="flex flex-wrap justify-between items-baseline gap-x-2">
                                    <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 print:text-black print:text-sm">
                                        Software Engineer Intern (PFE) <span className="text-sm font-normal text-zinc-500 print:text-zinc-600">| Primatec Engineering</span>
                                    </h3>
                                    <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400 print:text-zinc-600 print:text-xs">02/2020 – 05/2020</span>
                                </div>
                                <div className="text-xs text-zinc-500 dark:text-zinc-400 font-medium mt-0.5 print:text-zinc-600">Sfax, Tunisia</div>
                                <ul className="mt-3 list-disc pl-5 space-y-1.5 text-sm text-zinc-600 dark:text-zinc-400 print:text-zinc-700 print:text-xs print:pl-4 print:space-y-1">
                                    <li>Built an automated QA dashboard (Angular, Python/Flask, MongoDB) and applied ML models to generate test cases.</li>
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
                                <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 print:text-black print:text-xs">NeoPass (NeoPunic Tech)</h3>
                                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 print:text-zinc-700">Multi-tenant retail loyalty &amp; pass SaaS — Next.js, NestJS, PostgreSQL, Redis, Docker.</p>
                            </div>
                            <div className="rounded-xl border border-zinc-100 p-4 dark:border-zinc-800 print:border-zinc-200 print:p-2">
                                <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 print:text-black print:text-xs">Flow Up (SiFAST)</h3>
                                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 print:text-zinc-700">Enterprise compliance SaaS — Next.js, TypeScript, Tailwind CSS, TanStack Table, Keycloak.</p>
                            </div>
                            <div className="rounded-xl border border-zinc-100 p-4 dark:border-zinc-800 print:border-zinc-200 print:p-2">
                                <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 print:text-black print:text-xs">ScanOps</h3>
                                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 print:text-zinc-700">B2B SaaS — Multi-tenant PostgreSQL isolation, RBAC, reporting dashboards.</p>
                            </div>
                            <div className="rounded-xl border border-zinc-100 p-4 dark:border-zinc-800 print:border-zinc-200 print:p-2">
                                <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 print:text-black print:text-xs">Space Enhance (NeoPunic)</h3>
                                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 print:text-zinc-700">PropTech SaaS — Merchant/admin back-office, billing workflows, REST APIs.</p>
                            </div>
                        </div>
                    </section>

                    {/* Education and Languages */}
                    <section className="py-8 print:py-4 print:break-inside-avoid">
                        <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 print:text-black print:text-xs">
                            Education &amp; Professional Training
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
                            </div>

                            <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 print:border-zinc-200 print:pt-1">
                                <div className="flex flex-wrap justify-between items-baseline gap-x-2">
                                    <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 print:text-black print:text-xs">
                                        Professional Certification in Software Engineering
                                    </h3>
                                    <span className="text-xs text-zinc-500 dark:text-zinc-400 print:text-zinc-600">2021 – 2022</span>
                                </div>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium print:text-zinc-600">ESPS Sfax</p>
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