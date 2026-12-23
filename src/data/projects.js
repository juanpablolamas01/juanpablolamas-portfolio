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
        contentSections: [
            {
                type: "heading",
                level: 2,
                text: "Overview"
            },
            {
                type: "paragraph",
                text: "TL;DR — I led the product design that turned Geekhunter from a developer marketplace into a full Applicant Tracking System (ATS) with a deeply integrated talent pool. We shipped the MVP in roughly three months, and the product moved from a cost-heavy operation to a revenue-driving one, expanding from Brazil to international clients."
            },
            {
                type: "paragraph",
                text: "Geekhunter is one of the largest developer marketplaces in Brazil, connecting companies with highly qualified tech talent. Initially, the platform functioned as a talent marketplace where companies could create job openings and invite candidates to apply."
            },
            {
                type: "paragraph",
                text: "I led the product design of a strategic shift that transformed Geekhunter from a marketplace-first platform into a full Applicant Tracking System (ATS) with a deeply integrated talent marketplace, enabling companies to manage their entire hiring process in one place."
            },
            {
                type: "heading",
                level: 2,
                text: "Context & Problem"
            },
            {
                type: "paragraph",
                text: "Despite having a strong marketplace with high-quality, responsive, and well-vetted candidates, the platform presented significant challenges:"
            },
            {
                type: "list",
                items: [
                    "- Lengthy and fragmented job creation flows.",
                    "- Redundant information across steps.",
                    "- A confusing interface for daily operational use.",
                    "- Limited support for the full hiring lifecycle."
                ]
            },
            {
                type: "image",
                src: "/images/projects/single-project1.jpg",
                alt: "Geekhunter challenges illustration"
            },
            {
                type: "paragraph",
                text: "Both internal recruiters (Geekhunter's Tech Recruitment as a Service team) and external clients were using Geekhunter only for a specific stage of the hiring process, then exporting candidates to their preferred ATS to continue the selection flow elsewhere."
            },
            {
                type: "paragraph",
                text: "This revealed a critical gap: Geekhunter was strong at sourcing talent, but not at supporting hiring as a system."
            },
            {
                type: "heading",
                level: 2,
                text: "Discovery & Research"
            },
            {
                type: "paragraph",
                text: "To better understand real usage patterns, I conducted:"
            },
            {
                type: "list",
                items: [
                    "5 in-depth interviews with internal recruiters from Geekhunter's TRaaS team, who used the platform daily",
                    "3 interviews with client-side recruiters and hiring managers, also daily users"
                ]
            },
            {
                type: "paragraph",
                text: "Key insights included:"
            },
            {
                type: "list",
                items: [
                    "- Users valued the quality and responsiveness of the talent marketplace.",
                    "- The platform was consistently used as an entry point, not a system of record.",
                    "- Recruiters needed speed, clarity, and continuity across the hiring process.",
                    "- The lack of an integrated ATS forced teams to rely on external tools, creating friction and operational overhead."
                ]
            },
            {
                type: "carousel",
                images: [
                    { src: "/images/projects/carrusel-1.jpg", alt: "Research insight 1" },
                    { src: "/images/projects/carrusel-2.jpg", alt: "Research insight 2" },
                    { src: "/images/projects/carrusel-3.jpg", alt: "Research insight 3" },
                    { src: "/images/projects/carrusel-4.jpg", alt: "Research insight 4" },
                ]
            },
            {
                type: "heading",
                level: 2,
                text: "Stakeholder Alignment & Product Strategy"
            },
            {
                type: "paragraph",
                text: "At the same time, stakeholders (Geekhunter's founders) were exploring the idea of evolving the platform into a talent-focused social network, where companies and candidates would interact more organically."
            },
            {
                type: "paragraph",
                text: "In October 2024, I traveled to Brazil to work on-site with stakeholders and the product team. We ran a series of workshops focused on:"
            },
            {
                type: "list",
                items: [
                    "- Identifying strengths and weaknesses of the social-network concept.",
                    "- Mapping the idea against real user behaviors and workflows.",
                    "- Stress-testing assumptions with research findings."
                ]
            },
            {
                type: "image",
                src: "/images/projects/single-project3.jpg",
                alt: "Stakeholder workshops in Brazil"
            },
            {
                type: "paragraph",
                text: "After intense discussions and collaborative ideation, a key insight emerged:"
            },
            {
                type: "paragraph",
                text: "Clients were not looking for a social network. They were looking for a better way to run their hiring process."
            },
            {
                type: "heading",
                level: 2,
                text: "Defining the Opportunity"
            },
            {
                type: "paragraph",
                text: "The strategic pivot became clear:"
            },
            {
                type: "paragraph",
                text: "What if Geekhunter offered a full ATS that already included its strongest asset — the marketplace?"
            },
            {
                type: "paragraph",
                text: "This approach would:"
            },
            {
                type: "list",
                items: [
                    "- Centralize the entire hiring flow within Geekhunter.",
                    "- Preserve and amplify the value of the marketplace.",
                    "- Allow hiring for any role, not only tech positions.",
                    "- Position Geekhunter as a scalable, end-to-end B2B SaaS product."
                ]
            },
            {
                type: "image",
                src: "/images/projects/geekhunter-main-dashboard.png",
                alt: "ATS opportunity visualization"
            },
            {
                type: "heading",
                level: 2,
                text: "From Strategy to MVP"
            },
            {
                type: "paragraph",
                text: "Following the on-site workshops:"
            },
            {
                type: "list",
                items: [
                    "- We benchmarked leading ATS platforms (Greenhouse, Lever, among others.)",
                    "- Defined user personas grounded in real data.",
                    "- Designed and validated core flows for an MVP ATS."
                ]
            },
            {
                type: "paragraph",
                text: "Within two weeks, we aligned on the initial scope."
            },
            {
                type: "paragraph",
                text: "By December 2024, high-fidelity designs were ready in Figma for development, covering:"
            },
            {
                type: "list",
                items: [
                    "- Job creation and configuration.",
                    "- Applicant management and pipelines.",
                    "- Marketplace access and candidate invitations."
                ]
            },
            {
                type: "paragraph",
                text: "The goal was to support a complete, basic hiring process inside Geekhunter."
            },
            {
                type: "image",
                src: "/images/projects/geekhunter-pipeline.png",
                alt: "MVP design and flows"
            },
            {
                type: "heading",
                level: 2,
                text: "Launch & Iteration"
            },
            {
                type: "paragraph",
                text: "By March 2025, the ATS MVP was live."
            },
            {
                type: "paragraph",
                text: "Over the following months, we expanded the platform with:"
            },
            {
                type: "list",
                items: [
                    "- Screening questions and structured candidate evaluation.",
                    "- Intelligent insights to support recruiter decision-making (without automation replacing human judgment).",
                    "- A redefinition of the marketplace into a fully integrated Talent Pool.",
                    "- Advanced filters and AI-generated candidate profiles built from uploaded CVs, powered by an LLM API running open-weight models (Qwen, Kimi) through an OpenAI-compatible gateway."
                ]
            },
            {
                type: "image",
                src: "/images/projects/geekhunter-candidate-profile.png",
                alt: "Platform expansion features"
            },
            {
                type: "heading",
                level: 2,
                text: "Impact & Business Outcomes"
            },
            {
                type: "paragraph",
                text: "As adoption grew, the ATS evolved into a core product within Geekhunter's ecosystem."
            },
            {
                type: "paragraph",
                text: "Over time:"
            },
            {
                type: "list",
                items: [
                    "- The platform shifted from a cost-heavy operation to a sustainable revenue-driving product.",
                    "- Geekhunter experienced a strong financial turnaround and consistent growth.",
                    "- The product expanded beyond Brazil, supporting international clients.",
                    "- The company prepared for expansion into the US market."
                ]
            },
            {
                type: "paragraph",
                text: "Currently, the platform is being localized with multi-language and multi-currency support, positioning Geekhunter as a truly global SaaS solution."
            },
            {
                type: "image",
                src: "/images/projects/geekhunter-talent-invite.png",
                alt: "Business impact and growth"
            },
            {
                type: "heading",
                level: 2,
                text: "My Role"
            },
            {
                type: "paragraph",
                text: "I worked as the Product Designer, leading:"
            },
            {
                type: "list",
                items: [
                    "- Product strategy and discovery.",
                    "- UX/UI design.",
                    "- Design and frontend of the AI features, partnering with engineering on the LLM API integration layer.",
                    "- Close collaboration with engineering and stakeholders.",
                    "- Continuous iteration based on real usage and business needs."
                ]
            },
        ],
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