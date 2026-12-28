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
                                { label: "The challenge", text: "Companies sourced tech talent on Geekhunter, then exported candidates to another ATS to run the rest of hiring. The platform was an entry point, not a system of record." },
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
                    id: "context",
                    nav: "Context",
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
        caseStudy: {
            summary: "I designed and helped ship a performance-first, SEO-driven website for Howdy from scratch. Within a year it ranked organically with no paid media, and the share of developers hired through the platform more than doubled.",
            meta: [
                { label: "Role", value: "Product Designer" },
                { label: "Timeline", value: "Dec 2023 – 2024" },
                { label: "Team", value: "Design, engineering, SEO specialists", todo: "Add team size and the key roles you worked with." },
                { label: "Scope", value: "UX/UI · Scalable components · Design-to-code" },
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
                                { label: "The challenge", text: "Make Howdy a top-of-mind hiring solution across search engines and AI-assisted search, without relying on paid media." },
                                { label: "What I did", text: "Designed a performance-first, search-driven website from scratch, with product-like components that preview talent quality, working closely with engineering and SEO." },
                                { label: "The result", text: "Strong organic positioning in less than a year with no paid media, and the share of developers hired through the platform more than doubled." },
                            ],
                        },
                        {
                            type: "stats",
                            title: "Key outcomes",
                            items: [
                                { value: "2×+", label: "Share of developers hired through the platform, more than doubled" },
                                { value: "< 1 yr", label: "To strong organic positioning" },
                                { value: "$0", label: "Paid media behind that growth" },
                                { todo: "Add verified organic metrics (traffic growth, rankings for key queries, Core Web Vitals, AI-search visibility)." },
                            ],
                        },
                    ],
                },
                {
                    id: "context",
                    nav: "Context",
                    tone: "alt",
                    title: "Top of mind for hiring, in search engines and AI assistants",
                    blocks: [
                        {
                            type: "text",
                            paragraphs: [
                                "Howdy is one of the leading platforms connecting US companies with top Latin American developers. In December 2023 we took on the challenge of repositioning Howdy as a top-of-mind hiring solution across search engines and AI-assisted search experiences.",
                                "The goal was not to redesign a marketing website, but to build a high-performance, search-driven product experience from scratch.",
                            ],
                        },
                        {
                            type: "cards",
                            title: "What the website had to do",
                            numbered: true,
                            columns: 3,
                            items: [
                                { title: "Be recognized as a top hiring platform", text: "In traditional search engines and AI-powered assistants." },
                                { title: "Earn authority without paid media", text: "High visibility built organically." },
                                { title: "Show talent quality and scale", text: "Immediately, to hiring companies." },
                                { title: "Load extremely fast", text: "To maximize SEO and performance metrics." },
                                { title: "Feel like a product", text: "Product-like interactions, beyond a static corporate website." },
                            ],
                        },
                        {
                            type: "media",
                            src: "/images/projects/howdy1.jpg",
                            alt: "Howdy.com home page",
                            caption: "The new Howdy.com home page.",
                            width: 1440,
                            height: 900,
                        },
                        {
                            type: "callout",
                            label: "The bet",
                            text: "Treat Howdy.com as a growth-oriented product, not a brand website.",
                        },
                    ],
                },
                {
                    id: "decisions",
                    nav: "Decisions",
                    title: "Decisions & trade-offs",
                    intro: "Efficiency, performance and clarity were the primary design drivers.",
                    blocks: [
                        {
                            type: "decisions",
                            items: [
                                {
                                    title: "Performance first",
                                    why: "Loading speed and Core Web Vitals were maximized because the site had to win on SEO and performance metrics.",
                                    tradeoff: "A minimalist, business-oriented visual language where aesthetics were secondary to function.",
                                },
                                {
                                    title: "Position on hiring outcomes, not features",
                                    why: "A clear, direct journey focused on hiring intent.",
                                },
                                {
                                    title: "Show talent early, like a product",
                                    why: "Product-like components such as developer search by skills and seniority gave companies a fast, credible preview of the talent they could access.",
                                },
                                {
                                    title: "Invest in content foundations",
                                    why: "A blog, a glossary and structured pages built long-term authority, designed to perform in both traditional search and AI-driven queries.",
                                },
                            ],
                        },
                        { type: "todo", text: "Add the trade-off behind decisions 02–04: what did each one cost or rule out?" },
                    ],
                },
                {
                    id: "execution",
                    nav: "Execution",
                    tone: "alt",
                    title: "Designed and built from scratch",
                    blocks: [
                        {
                            type: "text",
                            paragraphs: ["We designed and built the site from scratch, with close collaboration between design, development and SEO strategy."],
                        },
                        {
                            type: "cards",
                            variant: "check",
                            columns: 3,
                            items: [
                                { title: "A fast, scalable web architecture optimized for organic discovery." },
                                { title: "A clear and direct user journey focused on hiring intent." },
                                { title: "Content structures that perform in traditional search engines and AI-driven queries." },
                            ],
                        },
                        {
                            type: "gallery",
                            images: [
                                {
                                    src: "/images/projects/howdy2.jpg",
                                    alt: "Developer search by skill category on Howdy.com",
                                    caption: "Developer search by skills: a product-like preview of the talent pool.",
                                    width: 1440,
                                    height: 900,
                                },
                                {
                                    src: "/images/projects/howdy3.jpg",
                                    alt: "Developer profiles with bio and skills",
                                    caption: "Developer profiles that show skills and experience up front.",
                                    width: 1440,
                                    height: 900,
                                },
                            ],
                        },
                        { type: "todo", text: "Add how the work ran: phases, how design and SEO fed into each other, and any AI tools you used in the build." },
                    ],
                },
                {
                    id: "impact",
                    nav: "Impact",
                    tone: "dark",
                    title: "From a passive presence to a growth driver",
                    blocks: [
                        {
                            type: "callout",
                            variant: "quote",
                            label: "Within less than a year",
                            text: "The share of developers hired through the platform more than doubled.",
                        },
                        {
                            type: "cards",
                            variant: "check",
                            columns: 3,
                            items: [
                                { title: "Strong organic positioning without any paid media investment." },
                                { title: "Visibility across search engines and AI-assisted searches increased significantly." },
                                { title: "The website became a key growth driver rather than a passive institutional presence." },
                            ],
                        },
                        { type: "todo", text: "Add a short reflection: what you'd do differently, or what the site still doesn't solve." },
                    ],
                },
                {
                    id: "role",
                    nav: "My role",
                    title: "My role",
                    blocks: [
                        {
                            type: "split",
                            text: ["I worked as Product Designer, responsible for:"],
                            list: [
                                "UX and UI design with a performance-first mindset",
                                "Close collaboration with engineering and SEO specialists",
                                "Designing scalable components aligned with long-term content and growth goals",
                            ],
                            aside: {
                                type: "cards",
                                title: "Who I worked with",
                                columns: 1,
                                items: [
                                    { title: "Engineering", text: "Designed and built the site from scratch together." },
                                    { title: "SEO specialists", text: "Search and content strategy behind every page structure." },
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
        caseStudy: {
            summary: "I redesigned and rebuilt Geekhunter's Brazilian website in a tight 30-day window, aligning it with the new ATS product and its visual language on a modern, faster, more maintainable stack.",
            meta: [
                { label: "Role", value: "Product Designer, leading UX/UI and content alignment" },
                { label: "Timeline", value: "June 2025 · 30 days" },
                { label: "Team", value: "Design and engineering", todo: "Add team size and the key roles you worked with." },
                { label: "Scope", value: "UX/UI · Content · Design-to-code" },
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
                                { label: "The challenge", text: "After the ATS launch, the Brazilian website still sold a marketplace, on UI and technology from 2015–2016." },
                                { label: "What I did", text: "Redesigned the site around the ATS's visual language and messaging, and rebuilt it with engineering on a modern, performance-oriented stack." },
                                { label: "The result", text: "A modern, cohesive website that clearly communicates the ATS to the Brazilian market, shipped in 30 days." },
                            ],
                        },
                        {
                            type: "stats",
                            title: "Key outcomes",
                            items: [
                                { value: "30 days", label: "To redesign and rebuild the site" },
                                { value: "~10 yrs", label: "Age of the site it replaced, built in 2015–2016" },
                                { todo: "Add a verified result (demo requests, page speed before/after, bounce rate)." },
                            ],
                        },
                    ],
                },
                {
                    id: "context",
                    nav: "Context",
                    tone: "alt",
                    title: "The product had become an ATS. The website still sold a marketplace.",
                    blocks: [
                        {
                            type: "text",
                            paragraphs: [
                                "After launching the ATS, it became clear that Geekhunter's main website for the Brazilian market no longer reflected the product, the strategy, or the company's positioning.",
                                "The website was outdated both in content, still focused almost exclusively on the marketplace, and in UI and technology, having been originally built between 2015 and 2016.",
                            ],
                        },
                        {
                            type: "cards",
                            title: "What had to change",
                            numbered: true,
                            columns: 4,
                            items: [
                                { title: "The site no longer represented the full ATS platform" },
                                { title: "Messaging was misaligned with the new offering" },
                                { title: "The visual language and stack felt outdated" },
                                { title: "It was still a critical entry point for candidates and clients" },
                            ],
                        },
                        {
                            type: "media",
                            src: "/images/projects/geekhunter-web-1.png",
                            alt: "New Geekhunter.br home page hero",
                            caption: "The new home page puts the all-in-one ATS front and center.",
                            width: 1878,
                            height: 946,
                        },
                        {
                            type: "callout",
                            label: "The brief",
                            text: "A fast but well-executed update, essential to support the new product strategy.",
                        },
                    ],
                },
                {
                    id: "decisions",
                    nav: "Decisions",
                    title: "Decisions & trade-offs",
                    blocks: [
                        {
                            type: "decisions",
                            items: [
                                {
                                    title: "Borrow the ATS's visual language",
                                    why: "The website and the product needed to feel like one experience across product, brand and marketing touchpoints.",
                                },
                                {
                                    title: "Rewrite the content around the end-to-end platform",
                                    why: "The messaging was misaligned with the new product offering and still sold only the marketplace.",
                                },
                                {
                                    title: "Move to a modern, performance-oriented stack",
                                    why: "The original site dated from 2015–2016; the new one had to be faster and more maintainable.",
                                },
                                {
                                    title: "Clarity, trust and scalability over visual excess",
                                    why: "The site remained a critical entry point for both candidates and clients.",
                                    tradeoff: "Less visual flourish, by design.",
                                },
                            ],
                        },
                        { type: "todo", text: "Add the trade-offs behind decisions 01–03, and what the 30-day window forced you to cut." },
                    ],
                },
                {
                    id: "execution",
                    nav: "Execution",
                    tone: "alt",
                    title: "Redesigned and rebuilt in 30 days",
                    blocks: [
                        {
                            type: "text",
                            paragraphs: ["In June 2025 we redesigned and rebuilt Geekhunter.br in a tight 30-day timeframe, covering both design and development."],
                        },
                        {
                            type: "gallery",
                            images: [
                                {
                                    src: "/images/projects/geekhunter-web-2.png",
                                    alt: "Client logos and platform proof points on Geekhunter.br",
                                    caption: "Social proof and scale for hiring companies.",
                                    width: 1928,
                                    height: 1022,
                                },
                                {
                                    src: "/images/projects/geekhunter-web-3.png",
                                    alt: "Three-step hiring explanation on Geekhunter.br",
                                    caption: "How hiring works, explained in three steps.",
                                    width: 1921,
                                    height: 1021,
                                },
                            ],
                        },
                        {
                            type: "media",
                            src: "/images/projects/geekhunter-web-mobile.png",
                            alt: "Geekhunter.br on mobile: navigation, job search and job listings",
                            caption: "Mobile: navigation, job search and job listings for candidates.",
                            width: 1440,
                            height: 900,
                        },
                        { type: "todo", text: "Add how the 30 days ran: how design and build overlapped, and any AI tools you used to move faster." },
                    ],
                },
                {
                    id: "outcome",
                    nav: "Outcome",
                    tone: "dark",
                    title: "One story across product, brand and marketing",
                    blocks: [
                        {
                            type: "cards",
                            variant: "check",
                            columns: 2,
                            items: [
                                { title: "A modern, cohesive web experience aligned with Geekhunter's core product." },
                                { title: "Clear communication of the ATS offering to the Brazilian market." },
                                { title: "Improved consistency across product, brand and marketing touchpoints." },
                                { title: "A faster, more maintainable website ready to scale." },
                            ],
                        },
                        { type: "todo", text: "Add a short reflection: what you'd do with more time, or what the site still doesn't solve." },
                    ],
                },
                {
                    id: "role",
                    nav: "My role",
                    title: "My role",
                    blocks: [
                        {
                            type: "split",
                            text: ["Product Designer, leading:"],
                            list: [
                                "UX and UI design",
                                "Content alignment",
                                "Close collaboration with engineering under tight deadlines",
                            ],
                            aside: {
                                type: "cards",
                                title: "Who I worked with",
                                columns: 1,
                                items: [
                                    { title: "Engineering", text: "Rebuilt the site together under a 30-day deadline." },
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
        caseStudy: {
            summary: "End-to-end product design and build for Gravia, an early-stage AI-first SaaS for marketing agencies. I owned the full execution, from design decisions straight to production code, and shipped the launch experience and waitlist in about 7 days, with no separate Figma phase.",
            meta: [
                { label: "Role", value: "Product Designer & Web Builder" },
                { label: "Timeline", value: "2026 · about 7 days" },
                { label: "Ownership", value: "Full execution, from design decisions to production" },
                { label: "Stack", value: "React · CSS · Spline · Vercel" },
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
                                { label: "The challenge", text: "Launch a high-quality experience quickly, to activate the product waitlist and establish a strong, AI-oriented brand presence." },
                                { label: "What I did", text: "Designed and built the site directly in code, with no Figma phase, customizing a simple base layout and integrating 3D assets built in Spline." },
                                { label: "The result", text: "A fast, lightweight website, shipped in about 7 days, that successfully activated the product waitlist." },
                            ],
                        },
                        {
                            type: "stats",
                            title: "Key outcomes",
                            items: [
                                { value: "~7 days", label: "From first decision to production" },
                                { value: "Code-first", label: "Design decisions made directly in code, no Figma phase" },
                                { todo: "Add waitlist numbers (sign-ups, conversion rate) if they can be shared." },
                            ],
                        },
                    ],
                },
                {
                    id: "context",
                    nav: "Context",
                    tone: "alt",
                    title: "An AI-first SaaS that needed to launch, fast",
                    blocks: [
                        {
                            type: "text",
                            paragraphs: [
                                "Gravia is an early-stage SaaS product focused on improving performance for marketing agencies.",
                                "The goal of this project was to quickly launch a high-quality experience to activate the product waitlist and establish a strong, AI-oriented brand presence.",
                            ],
                        },
                        {
                            type: "media",
                            src: "/images/projects/gravia-1.png",
                            alt: "Gravia launch site hero",
                            caption: "The launch site's hero, positioning Gravia for marketing teams.",
                            width: 1921,
                            height: 1017,
                        },
                    ],
                },
                {
                    id: "decisions",
                    nav: "Decisions",
                    title: "Decisions & trade-offs",
                    intro: "Speed and clarity over exploration.",
                    blocks: [
                        {
                            type: "decisions",
                            items: [
                                {
                                    title: "Skip the Figma phase; decide in code",
                                    why: "Speed and clarity mattered more than exploration for a waitlist launch.",
                                    tradeoff: "Less upfront exploration of alternatives.",
                                },
                                {
                                    title: "Customize a simple base layout",
                                    why: "Starting from a simple base and modifying components and styles was the fastest path to a polished result.",
                                },
                                {
                                    title: "3D assets built in Spline",
                                    why: "They reinforce a modern, AI-driven aesthetic.",
                                },
                                {
                                    title: "A static React build on Vercel",
                                    why: "Fast iteration, excellent performance and a smooth path to production.",
                                },
                            ],
                        },
                        { type: "todo", text: "Add the trade-offs behind decisions 02–04 (e.g. what the base layout limited, the performance cost of 3D)." },
                    ],
                },
                {
                    id: "build",
                    nav: "Build",
                    tone: "alt",
                    title: "Designed and shipped in about 7 days",
                    blocks: [
                        {
                            type: "cards",
                            title: "Stack",
                            columns: 4,
                            items: [
                                { title: "React", text: "Components customized from a simple base layout." },
                                { title: "CSS", text: "Style modifications for the brand." },
                                { title: "Static build", text: "A React-based static build." },
                                { title: "Vercel", text: "Deployment and hosting." },
                            ],
                        },
                        {
                            type: "split",
                            eyebrow: "Design-to-code",
                            title: "Decisions made directly in code",
                            text: ["This setup allowed for fast iteration, excellent performance and a smooth path to production."],
                            todo: "Describe your AI-assisted workflow honestly, if you used one: what sped up, and what you had to fix by hand.",
                            media: {
                                src: "/images/projects/gravia-2.png",
                                alt: "Gravia product pillars, including human-in-the-loop AI",
                                caption: "Feature sections for the product's pillars, including human-in-the-loop AI.",
                                width: 1928,
                                height: 1009,
                            },
                        },
                        {
                            type: "media",
                            src: "/images/projects/gravia-3.png",
                            alt: "Gravia on mobile, including the waitlist form",
                            caption: "Mobile, down to the waitlist form.",
                            width: 1440,
                            height: 900,
                        },
                    ],
                },
                {
                    id: "outcome",
                    nav: "Outcome",
                    tone: "dark",
                    title: "Ready to capture early demand",
                    blocks: [
                        {
                            type: "cards",
                            variant: "check",
                            columns: 3,
                            items: [
                                { title: "A fast, lightweight website ready to capture early demand." },
                                { title: "Clear positioning aligned with an AI-first SaaS product." },
                                { title: "A successful activation of the product waitlist." },
                            ],
                        },
                        { type: "todo", text: "Add a short reflection: what you'd change with more time." },
                    ],
                },
                {
                    id: "why",
                    nav: "Why it matters",
                    title: "Why this project matters",
                    intro: "A practical example of how I bridge design and development to move quickly.",
                    blocks: [
                        {
                            type: "cards",
                            numbered: true,
                            columns: 3,
                            items: [
                                { title: "Ship simple web products end to end, independently" },
                                { title: "Make pragmatic technical decisions as a designer" },
                                { title: "Collaborate with engineers by speaking the same language" },
                            ],
                        },
                    ],
                },
            ],
        },
        galleryImages: []
    }
]