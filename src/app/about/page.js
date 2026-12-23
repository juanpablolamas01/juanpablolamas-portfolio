import React from 'react'
import Summary from '@/components/sections/summary'
import Skills from '@/components/sections/skills'
import Resume from '@/components/sections/resume'

export const metadata = {
    title: "About — Juan Pablo Lamas",
}

const About = () => {
    return (
        <>
            <Summary />
            <Skills />
            <Resume />
        </>
    )
}

export default About
