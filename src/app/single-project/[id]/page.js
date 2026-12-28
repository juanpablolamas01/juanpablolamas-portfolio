import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { notFound } from 'next/navigation'
import { RiArrowLeftLine, RiArrowRightUpLine } from '@remixicon/react'
import { projectsData } from '@/data/projects'
import InfiniteCarousel from '@/components/InfiniteCarousel'
import RevealText from '@/components/animations/revealText'
import SlideUp from '@/components/animations/slideUp'
import ParallaxImage from '@/components/animations/parallaxImage'
import CaseStudy from '@/components/caseStudy/caseStudy'
import styles from './page.module.css'

const sortedProjects = [...projectsData].sort((a, b) => (a.order ?? a.id) - (b.order ?? b.id))
const getProject = (id) => projectsData.find(p => p.id === parseInt(id))

// Generar rutas estáticas en build time
export async function generateStaticParams() {
    return projectsData.map((project) => ({
        id: project.id.toString(),
    }))
}

export function generateMetadata({ params }) {
    const project = getProject(params.id)
    return project ? { title: `${project.title} — Juan Pablo Lamas` } : {}
}

// Content Section Renderer
const ContentSection = ({ section }) => {
    switch (section.type) {
        case 'heading':
            const HeadingTag = `h${section.level}`;
            return <HeadingTag className={styles[`h${section.level}`]}>{section.text}</HeadingTag>;

        case 'paragraph':
            return <p className={styles.p}>{section.text}</p>;

        case 'image':
            return (
                <SlideUp>
                    <Image
                        width={1920}
                        height={1249}
                        sizes="(max-width: 1100px) 100vw, 1100px"
                        className={styles.media}
                        src={section.src}
                        alt={section.alt}
                    />
                </SlideUp>
            );

        case 'image-with-caption':
            return (
                <SlideUp>
                    <figure className={styles.figure}>
                        <Image
                            width={1920}
                            height={1249}
                            sizes="(max-width: 1100px) 100vw, 1100px"
                            className={styles.media}
                            src={section.src}
                            alt={section.alt}
                        />
                        <figcaption>{section.caption}</figcaption>
                    </figure>
                </SlideUp>
            );

        case 'list':
            return (
                <ul className={styles.list}>
                    {section.items.map((item, index) => (
                        // Data items start with "- "; the bullet is drawn in CSS
                        <li key={index}>{item.replace(/^-\s*/, '')}</li>
                    ))}
                </ul>
            );

        case 'carousel':
            return (
                <div className={styles.wide}>
                    <InfiniteCarousel images={section.images} />
                </div>
            );

        default:
            return null;
    }
}

const SingleProject = ({ params }) => {
    const project = getProject(params.id)

    if (!project) notFound()

    const index = sortedProjects.findIndex(p => p.id === project.id)
    const next = sortedProjects[(index + 1) % sortedProjects.length]

    const nextLink = next.id !== project.id && (
        <div className="container">
            <Link href={`/single-project/${next.id}`} className={styles.next}>
                <span className="eyebrow">Next project</span>
                <span className={styles.nextTitle}>
                    {next.title}
                    <span className={styles.nextArrow} aria-hidden="true"><RiArrowRightUpLine size={28} /></span>
                </span>
            </Link>
        </div>
    )

    // Structured case studies use the block-based layout; the rest keep the legacy renderer below
    if (project.caseStudy) {
        return (
            <article>
                <CaseStudy project={project} />
                {nextLink}
            </article>
        )
    }

    const facts = [
        { label: 'Year', value: project.year },
        { label: 'Client', value: project.client },
        { label: 'Services', value: project.services },
        { label: 'Project', value: project.projectType },
    ]

    return (
        <article>
            <header className={`container ${styles.intro}`}>
                <SlideUp>
                    <Link href="/works" className={styles.back}><RiArrowLeftLine size={16} aria-hidden="true" /> All work</Link>
                </SlideUp>
                <SlideUp>
                    <p className={`eyebrow ${styles.eyebrow}`}>{project.subtitle}</p>
                </SlideUp>
                <RevealText as="h1" className={styles.title} segments={[{ text: project.title }]} />
                <dl className={styles.facts}>
                    {facts.map(({ label, value }, i) => (
                        <SlideUp key={label} delay={i + 2}>
                            <div>
                                <dt>{label}</dt>
                                <dd>{value}</dd>
                            </div>
                        </SlideUp>
                    ))}
                </dl>
            </header>

            <div className="container">
                <ParallaxImage
                    src={project.coverImage || project.mainImage}
                    alt={project.title}
                    width={1920}
                    height={1249}
                    className={styles.cover}
                    priority
                />
            </div>

            <div className={`container ${styles.body}`}>
                {project.contentSections ? (
                    project.contentSections.map((section, i) => (
                        <ContentSection key={i} section={section} />
                    ))
                ) : (
                    // FALLBACK para proyectos sin contentSections
                    <>
                        <h2 className={styles.h2}>Description</h2>
                        {project.description?.map((paragraph, i) => (
                            <p key={i} className={styles.p}>{paragraph}</p>
                        ))}
                    </>
                )}

                {project.galleryImages?.length > 0 && project.galleryImages.map((image, i) => (
                    <Image key={i} width={1920} height={1249} sizes="(max-width: 1100px) 100vw, 1100px" className={styles.media} src={image} alt={`${project.title} gallery ${i + 1}`} />
                ))}
            </div>

            {nextLink}
        </article>
    )
}

export default SingleProject
