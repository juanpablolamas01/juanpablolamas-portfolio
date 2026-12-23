'use client'
import React, { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'motion/react'

// Image that drifts slightly slower than the page while it scrolls through the viewport
const ParallaxImage = ({ src, alt, width, height, className, priority, sizes = '100vw', strength = 8 }) => {
    const ref = useRef(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
    const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`])

    return (
        <div ref={ref} className={className} style={{ overflow: 'hidden', isolation: 'isolate' }}>
            <motion.div style={{ y, scale: 1 + strength / 50 }}>
                <Image src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority} style={{ width: '100%', height: 'auto' }} />
            </motion.div>
        </div>
    )
}

export default ParallaxImage
