'use client'
import React from 'react'
import { motion } from 'motion/react'

// Word-by-word reveal: each word slides up from behind a mask when the text
// enters the viewport. `segments` lets parts of the sentence carry their own
// class (e.g. a muted second half) while animating as one sentence.
const RevealText = ({ as = 'h2', segments, className, delay = 0, stagger = 0.035 }) => {
    const Tag = motion[as]
    const words = segments.flatMap(({ text, className }) =>
        text.split(' ').filter(Boolean).map((word) => ({ word, className }))
    )

    return (
        <Tag
            className={className}
            aria-label={segments.map(({ text }) => text).join(' ')}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ staggerChildren: stagger, delayChildren: delay }}
        >
            {words.map(({ word, className }, index) => (
                <React.Fragment key={index}>
                    <span aria-hidden="true" className={className} style={wordMask}>
                        <motion.span
                            style={{ display: 'inline-block' }}
                            variants={{ hidden: { y: '110%' }, visible: { y: 0 } }}
                            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                        >
                            {word}
                        </motion.span>
                    </span>
                    {index < words.length - 1 && ' '}
                </React.Fragment>
            ))}
        </Tag>
    )
}

// Clip each word so it rises from an invisible baseline. The mask is padded on every side
// (and pulled back with negative margins, so layout is unchanged) so tight letter-spacing,
// side bearings and descenders are never cut off.
const wordMask = {
    display: 'inline-block',
    overflow: 'hidden',
    verticalAlign: 'top',
    padding: '0.06em 0.14em 0.16em',
    margin: '-0.06em -0.14em -0.16em',
}

export default RevealText
