import React from 'react'
import Image from 'next/image'
import { RiArrowRightLine } from '@remixicon/react'
import SectionHeading from '@/components/ui/sectionHeading'
import SlideUp from '@/components/animations/slideUp'
import Pill from '@/components/ui/pill'
import { site } from '@/data/site'
import styles from './aboutPreview.module.css'

const facts = [
    { label: 'Based in', value: `${site.location} (GMT-3)` },
    { label: 'Currently', value: 'Senior Product Designer at Geekhunter' },
    { label: 'Focus', value: 'AI-native B2B SaaS' },
    { label: 'Education', value: 'Architecture — FADU, Udelar' },
]

// Home teaser for the About page
const AboutPreview = () => {
    return (
        <section className="section section-alt">
            <div className="container">
                <div className={styles.grid}>
                    <SlideUp>
                        <div className={styles.photo}>
                            <Image src="/images/about/profile.png" alt="Juan Pablo Lamas" width={732} height={979} sizes="(max-width: 860px) 60vw, 30vw" />
                        </div>
                    </SlideUp>
                    <div>
                        <SectionHeading eyebrow="About me" title="I lead with product thinking" mutedTitle="and ship with engineering in mind." />
                        <SlideUp>
                            <div className={styles.copy}>
                                <p>I’m a Senior Product Designer based in Montevideo, Uruguay, working with U.S. and international teams to build B2B SaaS products — and I design AI features for real end users, not just use AI to design.</p>
                                <p>I studied Architecture, which trained me in systems thinking. Today I design AI-native products and reach into the code, so my design decisions are grounded in what can actually be built.</p>
                            </div>
                        </SlideUp>
                        <SlideUp delay={2}>
                            <Pill href="/about" variant="outline" icon={<RiArrowRightLine size={18} />}>More about me</Pill>
                        </SlideUp>
                    </div>
                </div>

                <dl className={styles.facts}>
                    {facts.map(({ label, value }, index) => (
                        <SlideUp key={label} delay={index + 1}>
                            <div className={styles.fact}>
                                <dt>{label}</dt>
                                <dd>{value}</dd>
                            </div>
                        </SlideUp>
                    ))}
                </dl>
            </div>
        </section>
    )
}

export default AboutPreview
