import React from 'react'
import { RiArrowRightLine } from '@remixicon/react'
import SectionHeading from '@/components/ui/sectionHeading'
import Pill from '@/components/ui/pill'

const NotFound = () => {
    return (
        <section className="container" style={{ paddingBottom: 'var(--section-y)' }}>
            <SectionHeading as="h1" size="page" eyebrow="404" title="This page" mutedTitle="doesn’t exist.">
                <p>The link may be broken or the page may have moved.</p>
            </SectionHeading>
            <Pill href="/" icon={<RiArrowRightLine size={18} />}>Back to home</Pill>
        </section>
    )
}

export default NotFound
