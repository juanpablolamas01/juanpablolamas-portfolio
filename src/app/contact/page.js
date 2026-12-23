import React from 'react'
import SectionHeading from '@/components/ui/sectionHeading'
import ContactOption from '@/components/sections/contact/contactOption'

export const metadata = {
  title: "Contact — Juan Pablo Lamas",
}

const Contact = () => {
  return (
    <section className="container" style={{ paddingBottom: 'var(--section-y)' }}>
      <SectionHeading as="h1" size="page" eyebrow="Contact" title="Get in touch" mutedTitle="with me.">
        <p>I’m open to full-time remote roles at product-led and AI-native B2B SaaS companies. If that sounds like your team, let’s talk.</p>
      </SectionHeading>
      <ContactOption />
    </section>
  )
}

export default Contact
