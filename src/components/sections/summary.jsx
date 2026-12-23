import React from 'react'
import Image from 'next/image'
import { RiArrowRightLine } from '@remixicon/react'
import SectionHeading from '@/components/ui/sectionHeading'
import SlideUp from '@/components/animations/slideUp'
import Pill from '@/components/ui/pill'
import { site } from '@/data/site'
import styles from './summary.module.css'

const Summary = () => {
    return (
        <section className={styles.summary}>
            <div className="container">
                <SectionHeading as="h1" size="page" eyebrow="About" title="A little" mutedTitle="about me." />

                <div className={styles.grid}>
                    <figure className={styles.photo}>
                        <SlideUp>
                            <Image src="/images/about/profile.png" alt="Juan Pablo Lamas" width={732} height={979} sizes="(max-width: 860px) 50vw, 25vw" priority />
                            <figcaption>{site.location} · GMT-3</figcaption>
                        </SlideUp>
                    </figure>
                    <div className={styles.copy}>
                        <SlideUp>
                            <p className={styles.lead}>I’m a Senior Product Designer based in Montevideo, Uruguay (GMT-3), working with U.S. and international teams to build B2B SaaS products. I lead with product thinking, ship with engineering in mind, and design AI features for real end users — not just use AI to design.</p>
                        </SlideUp>
                        <SlideUp>
                            <p>My path to product design isn’t accidental. I grew up around computing — my father is an engineer and ran a family computing academy — so software was part of the household long before it was a career. I studied Architecture at FADU (Universidad de la República), which trained me in systems thinking: how space, function, and accessibility come together into something people actually use and that holds up over time.</p>
                        </SlideUp>
                        <SlideUp>
                            <p>That background is exactly why I bridge design and engineering so naturally. Today I design AI-native products and reach into the code — using Claude Code to prototype, validate, and ship real frontend (HTML, CSS, JavaScript, React). I understand APIs, environment variables, and the real limits and timelines of development, so my design decisions are grounded in what can actually be built.</p>
                        </SlideUp>
                        <SlideUp>
                            <Pill href="/contact" icon={<RiArrowRightLine size={18} />}>Let’s talk</Pill>
                        </SlideUp>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Summary
