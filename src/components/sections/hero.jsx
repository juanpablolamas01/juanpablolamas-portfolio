'use client'
import React from 'react'
import Image from 'next/image'
import { motion } from 'motion/react'
import { RiArrowDownLine, RiArrowRightLine } from '@remixicon/react'
import RevealText from '@/components/animations/revealText'
import Pill from '@/components/ui/pill'
import Companies from './companies'
import HeroLoop from './heroLoop'
import styles from './hero.module.css'

const ease = [0.16, 1, 0.3, 1]

// Fades a block in after the headline has started revealing
const fadeUp = (delay, y = 16) => ({
    initial: { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease, delay },
})

const Hero = () => {
    return (
        <section className={styles.hero} aria-label="Intro">
            <div className={styles.top}>
                <div className={styles.intro}>
                    <motion.p className={styles.greeting} {...fadeUp(0)}>
                        {/* Cut-out portrait, head and shoulders */}
                        <span className={styles.avatar}>
                            <Image src="/images/jp.png" alt="Juan Pablo Lamas" width={533} height={862} sizes="96px" priority />
                        </span>
                        Hello, I’m JP
                    </motion.p>

                    <RevealText
                        as="h1"
                        className={styles.title}
                        delay={0.1}
                        segments={[
                            { text: 'From business goals' },
                            { text: 'to pull requests.', className: styles.titleMuted },
                        ]}
                    />

                    <motion.p className={styles.sub} {...fadeUp(0.5)}>
                        Product Designer with a Design Engineer’s toolkit. I translate business needs into product strategy, design end-to-end flows and systems, and contribute code alongside engineering, so what ships stays true to what was designed.
                    </motion.p>

                    <motion.div className={styles.ctas} {...fadeUp(0.6)}>
                        <Pill href="#portfolio" icon={<RiArrowDownLine size={18} />} direction="down">See my work</Pill>
                        <Pill href="/contact" variant="outline" icon={<RiArrowRightLine size={18} />}>Let’s talk</Pill>
                    </motion.div>
                </div>

                {/* Product loop: goal → strategy → flows → AI behavior → PR → shipped */}
                <HeroLoop className={styles.visual} />
            </div>

            <motion.div {...fadeUp(0.85)}>
                <Companies />
            </motion.div>
        </section>
    )
}

export default Hero
