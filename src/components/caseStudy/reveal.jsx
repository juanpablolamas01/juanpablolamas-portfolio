'use client'
import React, { useEffect, useRef, useState } from 'react'
import styles from './caseStudy.module.css'

// Scroll reveal: fades + lifts its children the first time they enter the viewport.
// Pure CSS transitions toggled by one IntersectionObserver per element (transform/opacity only).
// `index` staggers siblings in a grid; `variant="media"` adds a subtle zoom-out on images.
const Reveal = ({ as: Tag = 'div', index = 0, variant, className = '', children, ...rest }) => {
    const ref = useRef(null)
    const [shown, setShown] = useState(false)

    useEffect(() => {
        const el = ref.current
        if (!el) return
        const io = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setShown(true)
                io.disconnect()
            }
        }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 })
        io.observe(el)
        return () => io.disconnect()
    }, [])

    return (
        <Tag
            ref={ref}
            className={`${styles.reveal} ${variant === 'media' ? styles.revealMedia : ''} ${className}`}
            data-shown={shown || undefined}
            style={{ '--i': index }}
            {...rest}
        >
            {children}
        </Tag>
    )
}

export default Reveal
