'use client'
import React, { useEffect, useState } from 'react'

// Live clock for a given time zone. Renders a fixed-width placeholder on the
// server and fills in on mount, so there is no hydration mismatch.
const LocalTime = ({ timeZone, className }) => {
    const [time, setTime] = useState(null)

    useEffect(() => {
        const format = new Intl.DateTimeFormat('en-US', { timeZone, hour: 'numeric', minute: '2-digit' })
        const tick = () => setTime(format.format(new Date()))
        tick()
        const interval = setInterval(tick, 10_000)
        return () => clearInterval(interval)
    }, [timeZone])

    return (
        <time className={className} suppressHydrationWarning>
            {time ?? '--:-- --'}
        </time>
    )
}

export default LocalTime
