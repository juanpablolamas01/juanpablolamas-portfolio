export const projectsData = [
    {
        id: 1,
        order: 1,
        src: "/images/projects/work1.jpg",
        category: "Product Design",
        title: "Geekhunter — From Marketplace to ATS Platform",
        subtitle: "PRODUCT DESIGN - B2B SAAS PLATFORM",
        coverImage: "/images/projects/single-project.jpg",
        year: "2024 - Present",
        client: "Geekhunter",
        services: "Product Design · UX/UI · Design-to-code",
        projectType: "B2B SaaS Platform",
        // Structured case study (rendered by src/components/caseStudy). Every fact below comes
        // from the original write-up; anything marked `todo` is a placeholder Juan still has to
        // fill in. TODOs render as dashed notes in `next dev` and are hidden in production builds.
        caseStudy: {
            summary: "I led the product design that turned Geekhunter from a developer marketplace into a full Applicant Tracking System (ATS) with a deeply integrated talent pool. The MVP shipped in roughly three months, and the product moved from a cost-heavy operation to a revenue-driving one, expanding from Brazil to international clients.",
            meta: [
                { label: "Role", value: "Product Designer, leading strategy, UX/UI and AI features" },
                { label: "Timeline", value: "2024 – Present · MVP live March 2025" },
                { label: "Team", value: "Founders, product team, engineering", todo: "Add team size and the key roles you worked with (PM, engineering lead, etc.)." },
                { label: "Scope", value: "Discovery · Product strategy · UX/UI · Design-to-code" },
            ],
            sections: [
                {
                    id: "overview",
                    nav: "Overview",
                    title: "At a glance",
                    blocks: [
                        {
                            type: "glance",
                            items: [
                                { label: "The problem", text: "Companies sourced tech talent on Geekhunter, then exported candidates to another ATS to run the rest of hiring. The platform was an entry point, not a system of record." },
                                { label: "What I did", text: "Led discovery and on-site strategy workshops with the founders, reframed the product as an ATS built around the marketplace, and designed the MVP and its AI features through to frontend." },
                                { label: "The result", text: "The ATS MVP went live in March 2025 and became a core, revenue-driving product that took Geekhunter beyond Brazil." },
                            ],
                        },
                        {
                            type: "stats",
                            title: "Key outcomes",
                            items: [
                                { value: "~3 mo", label: "To ship the ATS MVP" },
                                { value: "8", label: "In-depth interviews with daily users" },
                                { value: "Cost → revenue", label: "From a cost-heavy operation to a revenue-driving product" },
                                { value: "Brazil → global", label: "International clients, with the US market next" },
                                { todo: "Add one verified business metric (e.g. revenue growth, companies running hiring end to end in the ATS, time-to-hire). No estimates." },
                            ],
                        },
                    ],
                },
                {
                    id: "problem",
                    nav: "Problem",
                    tone: "alt",
                    title: "Strong at sourcing talent. Weak at running hiring.",
                    blocks: [
                        {
                            type: "text",
                            paragraphs: [
                                "Geekhunter is one of the largest developer marketplaces in Brazil, connecting companies with highly qualified tech talent. Companies created job openings and invited candidates to apply.",
                                "Both internal recruiters (Geekhunter's Tech Recruitment as a Service team) and external clients used Geekhunter for one specific stage of hiring, then exported candidates to their preferred ATS to continue the selection flow elsewhere.",
                            ],
                        },
                        {
                            type: "cards",
                            title: "What got in the way",
                            numbered: true,
                            columns: 4,
                            items: [
                                { title: "Lengthy, fragmented job creation flows" },
                                { title: "Redundant information across steps" },
                                { title: "A confusing interface for daily operational use" },
                                { title: "Limited support for the full hiring lifecycle" },
                            ],
                        },
                        {
                            type: "media",
                            src: "/images/projects/single-project1.jpg",
                            alt: "Geekhunter marketplace talent search with filters and candidate profiles",
                            caption: "The marketplace's talent search: well-vetted candidates, but only one stage of the hiring process.",
                            width: 1500,
                            height: 981,
                        },
                        {
                            type: "callout",
                            label: "The gap",
                            text: "Geekhunter was strong at sourcing talent, but not at supporting hiring as a system.",
                        },
                    ],
                },
                {
                    id: "discovery",
                    nav: "Discovery",
                    title: "Users treated the platform as an entry point, not a system of record.",
                    blocks: [
                        {
                            type: "split",
                            text: ["To understand real usage patterns, I interviewed the people who used the platform every day, on both sides of the hiring process."],
                            aside: {
                                type: "stats",
                                compact: true,
                                items: [
                                    { value: "5", label: "Internal recruiters from Geekhunter's TRaaS team" },
                                    { value: "3", label: "Client-side recruiters and hiring managers" },
                                ],
                            },
                        },
                        {
                            type: "cards",
                            title: "Key insights",
                            columns: 2,
                            items: [
                                { title: "The marketplace was the asset", text: "Users valued the quality and responsiveness of the talent marketplace." },
                                { title: "An entry point, not a system of record", text: "The platform was consistently used to start hiring, never to run it." },
                                { title: "Speed, clarity, continuity", text: "Recruiters needed all three across the whole hiring process." },
                                { title: "External tools added overhead", text: "Without an integrated ATS, teams relied on other tools, creating friction and operational overhead." },
                            ],
                        },
                        {
                            type: "carousel",
                            images: [
                                { src: "/images/projects/carrusel-1.jpg", alt: "Research insight 1" },
                                { src: "/images/projects/carrusel-2.jpg", alt: "Research insight 2" },
                                { src: "/images/projects/carrusel-3.jpg", alt: "Research insight 3" },
                                { src: "/images/projects/carrusel-4.jpg", alt: "Research insight 4" },
                            ],
                        },
                    ],
                },
                {
                    id: "alignment",
                    nav: "Alignment",
                    tone: "dark",
                    title: "The founders wanted a social network. The research pointed elsewhere.",
                    blocks: [
                        {
                            type: "text",
                            paragraphs: [
                                "At the same time, Geekhunter's founders were exploring the idea of evolving the platform into a talent-focused social network, where companies and candidates would interact more organically.",
                                "In October 2024 I traveled to Brazil to work on-site with the founders and the product team. We ran a series of workshops focused on:",
                            ],
                        },
                        {
                            type: "cards",
                            numbered: true,
                            columns: 3,
                            items: [
                                { title: "Strengths and weaknesses", text: "Of the social-network concept." },
                                { title: "Real behavior", text: "Mapping the idea against real user behaviors and workflows." },
                                { title: "Assumptions under pressure", text: "Stress-testing them with the research findings." },
                            ],
                        },
                        {
                            type: "media",
                            src: "/images/projects/single-project3.jpg",
                            alt: "Flow map from the stakeholder workshops",
                            caption: "Flow mapping from the on-site workshops in Brazil.",
                            width: 1500,
                            height: 790,
                        },
                        {
                            type: "callout",
                            variant: "quote",
                            label: "What emerged",
                            text: "Clients were not looking for a social network. They were looking for a better way to run their hiring process.",
                        },
                    ],
                },
                {
                    id: "opportunity",
                    nav: "Opportunity",
                    tone: "alt",
                    title: "What if Geekhunter offered a full ATS that already included its strongest asset, the marketplace?",
                    blocks: [
                        {
                            type: "compare",
                            before: {
                                label: "Before · Marketplace-first",
                                items: [
                                    "Used for one stage of hiring: sourcing",
                                    "Candidates exported to an external ATS",
                                    "Lengthy, fragmented job creation",
                                    "Focused on tech positions",
                                ],
                            },
                            after: {
                                label: "After · ATS with an integrated marketplace",
                                items: [
                                    "The entire hiring flow centralized in Geekhunter",
                                    "The marketplace's value preserved and amplified",
                                    "Hiring for any role, not only tech",
                                    "A scalable, end-to-end B2B SaaS product",
                                ],
                            },
                        },
                        {
                            type: "media",
                            src: "/images/projects/geekhunter-main-dashboard.png",
                            alt: "ATS selection processes list with open roles",
                            caption: "Selection processes: the ATS home for every open role.",
                            width: 1440,
                            height: 939,
                        },
                    ],
                },
                {
                    id: "decisions",
                    nav: "Decisions",
                    title: "Decisions & trade-offs",
                    intro: "The calls that shaped the product, and what each one cost.",
                    blocks: [
                        {
                            type: "decisions",
                            items: [
                                {
                                    title: "Build an ATS, not a social network",
                                    why: "Research showed recruiters needed speed, clarity and continuity across hiring, and the workshops confirmed clients wanted a better way to run their process.",
                                    tradeoff: "We set aside the founders' social-network concept to own the hiring workflow instead.",
                                },
                                {
                                    title: "Ship a complete basic hiring flow first",
                                    why: "The MVP covered job creation, applicant pipelines and marketplace invitations, so a team could run a whole process inside Geekhunter from day one.",
                                    tradeoff: "Depth came later: screening questions, structured evaluation and recruiter insights shipped after launch.",
                                },
                                {
                                    title: "Make the marketplace part of the ATS",
                                    why: "Its quality and responsiveness were what users valued most, so it became an integrated Talent Pool instead of a separate destination.",
                                    todo: "Add the trade-off: what did integrating the marketplace constrain or cost?",
                                },
                                {
                                    title: "AI informs recruiters; it doesn't decide",
                                    why: "Insights support recruiter decision-making without automation replacing human judgment.",
                                    tradeoff: "Less automation by design, so the final call stays with the recruiter.",
                                },
                            ],
                        },
                    ],
                },
                {
                    id: "process",
                    nav: "Process",
                    tone: "alt",
                    title: "From workshops to a live MVP",
                    blocks: [
                        {
                            type: "timeline",
                            items: [
                                { when: "Discovery", title: "Interviews with daily users", text: "5 internal TRaaS recruiters, 3 client-side recruiters and hiring managers." },
                                { when: "Oct 2024", title: "On-site workshops in Brazil", text: "Stress-tested the social-network concept with the founders and the product team." },
                                { when: "Within 2 weeks", title: "MVP scope aligned", text: "Benchmarked leading ATS platforms (Greenhouse, Lever and others), defined personas grounded in real data, and validated core flows." },
                                { when: "Dec 2024", title: "High-fidelity designs ready", text: "Job creation and configuration, applicant management and pipelines, marketplace access and candidate invitations, ready in Figma for development." },
                                { when: "Mar 2025", title: "ATS MVP live", text: "A complete, basic hiring process running inside Geekhunter." },
                                { when: "After launch", title: "Iteration", text: "Screening questions, recruiter insights, the Talent Pool and AI-generated candidate profiles." },
                                { when: "Now", title: "Going global", text: "Localization with multi-language and multi-currency support." },
                            ],
                        },
                        {
                            type: "media",
                            src: "/images/projects/geekhunter-pipeline.png",
                            alt: "Applicant pipeline for a job opening with screening results",
                            caption: "Applicant management and pipelines, one of the core MVP flows.",
                            width: 1440,
                            height: 900,
                        },
                    ],
                },
                {
                    id: "shipped",
                    nav: "Shipped",
                    title: "What shipped after launch",
                    blocks: [
                        {
                            type: "cards",
                            columns: 4,
                            items: [
                                { title: "Screening questions", text: "Structured candidate evaluation built into each process." },
                                { title: "Recruiter insights", text: "Intelligent insights that support decisions without replacing human judgment." },
                                { title: "Talent Pool", text: "The marketplace redefined as a fully integrated part of the ATS." },
                                { title: "AI candidate profiles", text: "Profiles generated from uploaded CVs, plus advanced filters." },
                            ],
                        },
                        {
                            type: "split",
                            eyebrow: "Design-to-code",
                            title: "AI features, designed and built",
                            text: [
                                "I designed and built the frontend of the AI features, partnering with engineering on the LLM API integration layer.",
                                "Candidate profiles are generated from uploaded CVs by an LLM API running open-weight models (Qwen, Kimi) through an OpenAI-compatible gateway.",
                            ],
                            todo: "Describe your AI-assisted workflow honestly: where AI (e.g. Claude Code) sped up design-to-code, where it got things wrong, and how you corrected it.",
                            media: {
                                src: "/images/projects/geekhunter-candidate-profile.png",
                                alt: "Candidate profile in the ATS",
                                caption: "A candidate profile in the ATS.",
                                width: 1442,
                                height: 954,
                            },
                        },
                        {
                            type: "media",
                            src: "/images/projects/geekhunter-talent-invite.png",
                            alt: "Inviting Talent Pool professionals to a selection process",
                            caption: "Inviting professionals from the Talent Pool straight into a selection process.",
                            width: 1440,
                            height: 901,
                        },
                    ],
                },
                {
                    id: "impact",
                    nav: "Impact",
                    tone: "alt",
                    title: "From a cost center to a core product",
                    blocks: [
                        {
                            type: "text",
                            paragraphs: ["As adoption grew, the ATS evolved into a core product within Geekhunter's ecosystem."],
                        },
                        {
                            type: "cards",
                            variant: "check",
                            columns: 2,
                            items: [
                                { title: "The platform shifted from a cost-heavy operation to a sustainable, revenue-driving product." },
                                { title: "Geekhunter experienced a strong financial turnaround and consistent growth." },
                                { title: "The product expanded beyond Brazil, supporting international clients." },
                                { title: "The company prepared for expansion into the US market." },
                            ],
                        },
                        {
                            type: "callout",
                            label: "Today",
                            text: "The platform is being localized with multi-language and multi-currency support, positioning Geekhunter as a truly global SaaS solution.",
                        },
                        { type: "todo", text: "Add a short reflection: what you'd do differently, or what the team hasn't solved yet." },
                    ],
                },
                {
                    id: "role",
                    nav: "My role",
                    title: "My role",
                    blocks: [
                        {
                            type: "split",
                            text: ["I worked as the Product Designer, leading:"],
                            list: [
                                "Product strategy and discovery",
                                "UX/UI design",
                                "Design and frontend of the AI features, partnering with engineering on the LLM API integration layer",
                                "Close collaboration with engineering and stakeholders",
                                "Continuous iteration based on real usage and business needs",
                            ],
                            aside: {
                                type: "cards",
                                title: "Who I worked with",
                                columns: 1,
                                items: [
                                    { title: "Founders", text: "Product strategy and on-site workshops in Brazil." },
                                    { title: "Internal recruiters (TRaaS)", text: "Daily users and research participants." },
                                    { title: "Engineering", text: "Delivery of the ATS and the LLM API integration layer." },
                                ],
                            },
                        },
                    ],
                },
            ],
        },
        galleryImages: []
    },
    {
        id: 2,
        order: 3,
        src: "/images/projects/work2.jpg",
        category: "UX/UI Design",
        title: "The Howdy.com Website",
        subtitle: "UX/UI DESIGN - GROWTH WEBSITE",
        coverImage: "/images/projects/work2.jpg",
        year: "2023 - 2024",
        client: "Howdy.com",
        services: "UX/UI Design · Design-to-code",
        projectType: "Growth Website",
        contentSections: [
            {
                type: "heading",
                level: 2,
                text: "Overview"
            },
            {
                type: "paragraph",
                text: "TL;DR — I designed and helped ship a performance-first, SEO-driven website for Howdy from scratch. Within a year it ranked organically with no paid media, and the share of developers hired through the platform more than doubled."
            },
            {
                type: "paragraph",
                text: "Howdy is one of the leading platforms connecting US companies with top Latin American developers. In December 2023, we faced the challenge of repositioning Howdy as a top-of-mind hiring solution across search engines and AI-assisted search experiences."
            },
            {
                type: "paragraph",
                text: "The goal was not to redesign a marketing website, but to build a high-performance, search-driven product experience from scratch."
            },
            {
                type: "image",
                src: "/images/projects/howdy1.jpg",
                alt: "Howdy.com overview"
            },
            {
                type: "heading",
                level: 2,
                text: "The Challenge"
            },
            {
                type: "paragraph",
                text: "Howdy needed to:"
            },
            {
                type: "list",
                items: [
                    "Be recognized as a top hiring platform in traditional search engines and AI-powered assistants.",
                    "Achieve high authority and visibility without relying on paid media.",
                    "Communicate talent quality and scale immediately to hiring companies.",
                    "Load extremely fast to maximize SEO and performance metrics.",
                    "Go beyond a static corporate website and offer product-like interactions."
                ]
            },
            {
                type: "paragraph",
                text: "This required designing a site where efficiency, performance, and clarity were the primary design drivers."
            },
            {
                type: "image",
                src: "/images/projects/howdy2.jpg",
                alt: "Howdy challenge visualization"
            },
            {
                type: "heading",
                level: 2,
                text: "Strategy & Approach"
            },
            {
                type: "paragraph",
                text: "From the start, we treated Howdy.com as a growth-oriented product, not a brand website."
            },
            {
                type: "paragraph",
                text: "Key strategic decisions included:"
            },
            {
                type: "list",
                items: [
                    "- Performance-first design to maximize loading speed and Core Web Vitals.",
                    "- A minimalist, business-oriented visual language where aesthetics were secondary to function.",
                    "- Clear positioning focused on hiring outcomes, not features.",
                    "- Early exposure to talent quality through product-like components (developer search by skills and seniority).",
                    "- Strong content foundations (blog, glossary, structured pages) to build long-term authority."
                ]
            },
            {
                type: "paragraph",
                text: "The website needed to give companies a fast, credible \"preview\" of the talent they could access through Howdy."
            },
            {
                type: "image",
                src: "/images/projects/howdy3.jpg",
                alt: "Strategy and approach"
            },
            {
                type: "heading",
                level: 2,
                text: "Design & Execution"
            },
            {
                type: "paragraph",
                text: "We designed and built the site from scratch with a strong collaboration between design, development, and SEO strategy."
            },
            {
                type: "paragraph",
                text: "The result was:"
            },
            {
                type: "list",
                items: [
                    "- A fast, scalable web architecture optimized for organic discovery.",
                    "- A clear and direct user journey focused on hiring intent.",
                    "- Content structures designed to perform well both in traditional search engines and AI-driven queries."
                ]
            },
            {
                type: "heading",
                level: 2,
                text: "Impact"
            },

            {
                type: "paragraph",
                text: "Within less than a year:"
            },
            {
                type: "list",
                items: [
                    "- Howdy achieved strong organic positioning without any paid media investment.",
                    "- Visibility across search engines and AI-assisted searches increased significantly.",
                    "- The percentage of developers hired through the platform more than doubled.",
                    "- The website became a key growth driver rather than a passive institutional presence."
                ]
            },

            {
                type: "heading",
                level: 2,
                text: "My Role"
            },
            {
                type: "paragraph",
                text: "I worked as Product Designer, responsible for:"
            },
            {
                type: "list",
                items: [
                    "- UX and UI design with a performance-first mindset.",
                    "- Close collaboration with engineering and SEO specialists.",
                    "- Designing scalable components aligned with long-term content and growth goals."
                ]
            },

        ],
        galleryImages: []
    },
    {
        id: 3,
        order: 4,
        src: "/images/projects/work3.jpg",
        category: "UX/UI Design",
        title: "The Geekhunter.br Website",
        subtitle: "UX/UI DESIGN - WEBSITE",
        coverImage: "/images/projects/work3.jpg",
        year: "2025",
        client: "Geekhunter",
        services: "UX/UI Design · Design-to-code",
        projectType: "Website",
        contentSections: [
            {
                type: "heading",
                level: 2,
                text: "Overview"
            },
            {
                type: "paragraph",
                text: "TL;DR — I redesigned and rebuilt Geekhunter's Brazilian website in a tight 30-day window, aligning it with the new ATS product and its visual language on a modern, faster, more maintainable stack."
            },
            {
                type: "paragraph",
                text: "After launching the ATS, it became clear that Geekhunter's main website for the Brazilian market no longer reflected the product, the strategy, or the company's positioning."
            },
            {
                type: "paragraph",
                text: "The website was outdated both in content—still focused almost exclusively on the marketplace—and in UI and technology, having been originally built between 2015 and 2016."
            },

            {
                type: "heading",
                level: 2,
                text: "The Challenge"
            },
            {
                type: "list",
                items: [
                    "- The site no longer represented Geekhunter's evolution into a full ATS platform.",
                    "- Messaging was misaligned with the new product offering.",
                    "- The visual language and technical stack felt outdated.",
                    "- The website remained a critical entry point for both candidates and clients."
                ]
            },
            {
                type: "paragraph",
                text: "A fast but well-executed update was essential to support the new product strategy."
            },
            {
                type: "image",
                src: "/images/projects/geekhunter-web-2.png",
                alt: "Challenge visualization"
            },
            {
                type: "heading",
                level: 2,
                text: "Approach & Execution"
            },
            {
                type: "paragraph",
                text: "In June 2025, we redesigned and rebuilt Geekhunter.br in a tight 30-day timeframe, covering both design and development."
            },
            {
                type: "paragraph",
                text: "Key decisions included:"
            },
            {
                type: "list",
                items: [
                    "- Aligning the website's UI with the visual language of the ATS.",
                    "- Updating content to reflect the new end-to-end hiring platform.",
                    "- Using modern, performance-oriented web technologies.",
                    "- Prioritizing clarity, trust, and scalability over visual excess."
                ]
            },
            {
                type: "image",
                src: "/images/projects/geekhunter-web-3.png",
                alt: "Approach and execution"
            },
            {
                type: "heading",
                level: 2,
                text: "Outcome"
            },
            {
                type: "list",
                items: [
                    "A modern, cohesive web experience aligned with Geekhunter's core product.",
                    "Clear communication of the ATS offering to the Brazilian market.",
                    "Improved consistency across product, brand, and marketing touchpoints.",
                    "A faster, more maintainable website ready to scale."
                ]
            },
            {
                type: "image",
                src: "/images/projects/geekhunter-web-mobile.png",
                alt: "Final outcome"
            },
            {
                type: "heading",
                level: 2,
                text: "My Role"
            },
            {
                type: "paragraph",
                text: "Product Designer, leading:"
            },
            {
                type: "list",
                items: [
                    "- UX and UI design.",
                    "- Content alignment.",
                    "- Close collaboration with engineering under tight deadlines."
                ]
            }
        ],
        galleryImages: []
    },
    {
        id: 4,
        order: 2,
        src: "/images/projects/work4.jpg",
        category: "Product Design",
        title: "Gravia — Shipping a 0→1 SaaS Launch",
        subtitle: "PRODUCT DESIGN - 0→1 SAAS LAUNCH",
        coverImage: "/images/projects/work4.jpg",
        year: "2026",
        client: "Gravia",
        services: "Product Design · Design-to-code",
        projectType: "0→1 SaaS Launch",
        contentSections: [
            {
                type: "heading",
                level: 2,
                text: "Overview"
            },
            {
                type: "paragraph",
                text: "TL;DR — End-to-end product design and build for Gravia, an early-stage AI-first SaaS. I owned the full execution — from design decisions straight to production code — and shipped the launch experience and waitlist in about 7 days, with no separate Figma phase."
            },
            {
                type: "paragraph",
                text: "Gravia is an early-stage SaaS product focused on improving performance for marketing agencies. The goal of this project was to quickly launch a high-quality experience to activate the product waitlist and establish a strong, AI-oriented brand presence."
            },
            {
                type: "image",
                src: "/images/projects/gravia-1.png",
                alt: "Gravia website overview"
            },
            {
                type: "heading",
                level: 2,
                text: "Approach"
            },
            {
                type: "paragraph",
                text: "I worked as Product Designer and Web Builder, owning the full execution from design decisions to production."
            },
            {
                type: "paragraph",
                text: "Key aspects of the process:"
            },
            {
                type: "list",
                items: [
                    "- Focus on speed and clarity over exploration.",
                    "- No Figma prototyping phase — decisions were made directly in code.",
                    "- Use of a simple base layout, customized through component and style modifications.",
                    "- Integration of 3D assets built in Spline to reinforce a modern, AI-driven aesthetic."
                ]
            },
            {
                type: "paragraph",
                text: "The website was designed and shipped in approximately 7 days."
            },
            {
                type: "image",
                src: "/images/projects/gravia-2.png",
                alt: "Design approach"
            },
            {
                type: "heading",
                level: 2,
                text: "Execution & Stack"
            },
            {
                type: "list",
                items: [
                    "- React.",
                    "- CSS.",
                    "- React-based static build.",
                    "- Vercel for deployment and hosting."
                ]
            },
            {
                type: "paragraph",
                text: "This setup allowed for fast iteration, excellent performance, and a smooth path to production."
            },
            {
                type: "image",
                src: "/images/projects/gravia-3.png",
                alt: "Technical execution"
            },
            {
                type: "heading",
                level: 2,
                text: "Outcome"
            },
            {
                type: "list",
                items: [
                    "- A fast, lightweight website ready to capture early demand.",
                    "- Clear positioning aligned with an AI-first SaaS product.",
                    "- A successful activation of the product waitlist.",
                    "- A practical example of how I bridge design and development to move quickly."
                ]
            },

            {
                type: "heading",
                level: 2,
                text: "Why This Project Matters?"
            },
            {
                type: "paragraph",
                text: "This project highlights my ability to:"
            },
            {
                type: "list",
                items: [
                    "- Independently ship simple web products end to end.",
                    "- Make pragmatic technical decisions as a designer.",
                    "- Collaborate effectively with engineers by speaking the same language."
                ]
            }
        ],
        galleryImages: []
    }
]