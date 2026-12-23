'use client'
import React, { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { RiCheckLine, RiFileCopyLine } from '@remixicon/react'
import { site } from '@/data/site'
import pill from './pill.module.css'

// Outline pill that copies the email and swaps to a "Copied" state
const CopyEmail = () => {
    const [copied, setCopied] = useState(false)

    const copy = async () => {
        await navigator.clipboard.writeText(site.email)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <button type="button" onClick={copy} className={`${pill.pill} ${pill.outline}`} aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
                <motion.span
                    key={copied ? 'copied' : 'email'}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}
                >
                    {copied ? 'Copied to clipboard' : site.email}
                    {copied ? <RiCheckLine size={18} aria-hidden="true" /> : <RiFileCopyLine size={18} aria-hidden="true" />}
                </motion.span>
            </AnimatePresence>
        </button>
    )
}

export default CopyEmail
