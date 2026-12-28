'use client'
import React, { useEffect, useRef, useState } from 'react'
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

// Reveals the background grid around the pointer. Mouse/trackpad only; the CSS variables
// are written at most once per frame.
const useGridReveal = () => {
    const ref = useRef(null)
    const [active, setActive] = useState(false)

    useEffect(() => {
        const el = ref.current
        if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
        let frame = 0
        let x = 0
        let y = 0
        const paint = () => {
            frame = 0
            el.style.setProperty('--mx', `${x}px`)
            el.style.setProperty('--my', `${y}px`)
        }
        const onMove = (e) => {
            if (e.pointerType !== 'mouse') return
            setActive(true) // also covers a pointer that was already inside on load
            const rect = el.getBoundingClientRect()
            x = e.clientX - rect.left
            y = e.clientY - rect.top
            if (!frame) frame = requestAnimationFrame(paint)
        }
        const onEnter = (e) => e.pointerType === 'mouse' && setActive(true)
        const onLeave = () => setActive(false)
        el.addEventListener('pointermove', onMove)
        el.addEventListener('pointerenter', onEnter)
        el.addEventListener('pointerleave', onLeave)
        return () => {
            cancelAnimationFrame(frame)
            el.removeEventListener('pointermove', onMove)
            el.removeEventListener('pointerenter', onEnter)
            el.removeEventListener('pointerleave', onLeave)
        }
    }, [])

    return [ref, active]
}

const Hero = () => {
    const [heroRef, gridOn] = useGridReveal()

    return (
        <section ref={heroRef} className={`${styles.hero} ${gridOn ? styles.gridOn : ''}`} aria-label="Intro">
            <div className={styles.grid} aria-hidden="true" />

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
