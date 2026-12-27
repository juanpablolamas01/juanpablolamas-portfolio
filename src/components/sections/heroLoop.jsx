'use client'
import React, { useEffect, useRef, useState } from 'react'
import s from './heroLoop.module.css'

/*
 * Hero visual: the product loop as an isometric orbit.
 * Six blocks (goal → strategy → flows → AI behavior → code → shipped) sit on an orbit
 * around a glowing "product" core. A signal travels the orbit block to block and loops;
 * each block lifts and lights up when it arrives, and a spark runs out from the core.
 *
 * Everything runs on one CSS clock: looped animations last CYCLE seconds and are offset
 * per block with animation-delay. JS only pauses them while the hero is off-screen.
 */

const STEP = 2.4 // seconds per block (dwell + travel), must match the orbit keyframes
const CYCLE = STEP * 6 // must match --cycle in heroLoop.module.css
const INTRO = 2.4 // the orbit has assembled; the signal starts on the first block

const STEPS = ['Goal', 'Strategy', 'Flows', 'AI behavior', 'Code', 'Shipped']

const LAYOUTS = {
    desktop: { w: 560, h: 530, cx: 280, cy: 265, rx: 212, cube: 30, core: 42, font: 10, coreTag: true },
    mobile: { w: 360, h: 280, cx: 180, cy: 140, rx: 130, cube: 17, core: 26, font: 9.5, coreTag: false, sideTagsUp: true },
}

const ISO = Math.tan(Math.PI / 6) // ellipse ratio of a circle lying on the isometric floor

const delay = (t) => ({ animationDelay: `${t.toFixed(2)}s` })
const at = (k, offset = 0) => delay(INTRO + k * STEP + offset)
const cx = (...names) => names.filter(Boolean).join(' ')
const r1 = (n) => Math.round(n * 10) / 10

/* ---------- isometric block ---------- */

// Cube centred on (0, 0) with edge `e`: top rhombus, left and right faces, dashed hidden edges
const Cube = ({ e, faces, edges, hidden = true }) => {
    const a = r1(e * 0.866)
    const h = r1(e / 2)
    return (
        <>
            <path className={faces[0]} d={`M0 ${-e}L${a} ${-h}L0 0L${-a} ${-h}Z`} />
            <path className={faces[1]} d={`M${-a} ${-h}L0 0L0 ${e}L${-a} ${h}Z`} />
            <path className={faces[2]} d={`M0 0L${a} ${-h}L${a} ${h}L0 ${e}Z`} />
            {hidden && <path className={s.hiddenEdge} d={`M0 0V${-e}M0 0L${-a} ${h}M0 0L${a} ${h}`} />}
            <path className={edges} d={`M0 ${-e}L${a} ${-h}V${h}L0 ${e}L${-a} ${h}V${-h}ZM${-a} ${-h}L0 0L${a} ${-h}M0 0V${e}`} />
        </>
    )
}

/* ---------- orbit ---------- */

const Orbit = ({ variant }) => {
    const L = LAYOUTS[variant]
    const ry = L.rx * ISO
    const id = (name) => `hl-${variant}-${name}`

    // Blocks clockwise from the left: angle 180°, 240°, ... Back blocks are smaller (depth)
    const nodes = STEPS.map((label, k) => {
        const t = ((180 + k * 60) * Math.PI) / 180
        const x = r1(L.cx + L.rx * Math.cos(t))
        const y = r1(L.cy + ry * Math.sin(t))
        const depth = k === 1 || k === 2 ? 0.86 : k === 0 || k === 3 ? 0.93 : 1
        const back = k === 1 || k === 2
        return { k, label, x, y, depth, back, up: back || (L.sideTagsUp && (k === 0 || k === 3)) }
    })

    // Direction chevrons halfway between blocks, tangent to the orbit
    const chevrons = [210, 270, 330, 30, 90, 150].map((deg) => {
        const t = (deg * Math.PI) / 180
        const x = r1(L.cx + L.rx * Math.cos(t))
        const y = r1(L.cy + ry * Math.sin(t))
        const rot = r1((Math.atan2(ry * Math.cos(t), -L.rx * Math.sin(t)) * 180) / Math.PI)
        return { x, y, rot }
    })

    const back = nodes.filter((n) => n.back)
    const front = nodes.filter((n) => !n.back)

    const renderNode = (n) => {
        const e = L.cube
        return (
            <g key={n.k} transform={`translate(${n.x} ${n.y}) scale(${n.depth})`}>
                <g className={s.introFromCore} style={{ ...delay(0.7 + n.k * 0.1), '--fx': `${r1((L.cx - n.x) / n.depth)}px`, '--fy': `${r1((L.cy - n.y) / n.depth)}px` }}>
                    <g className={cx(s.loop, s.lift)} style={at(n.k, -0.25)}>
                        <circle className={cx(s.loop, s.glow)} style={at(n.k, -0.25)} r={e * 2.2} fill={`url(#${id('glow')})`} />
                        <Cube e={e} faces={[s.faceTop, s.faceLeft, s.faceRight]} edges={s.edge} />
                        <g className={cx(s.loop, s.glow)} style={at(n.k, -0.25)}>
                            <Cube e={e} faces={[s.accentTop, s.accentLeft, s.accentRight]} edges={s.accentEdge} hidden={false} />
                        </g>
                    </g>
                </g>
            </g>
        )
    }

    const renderTag = (n) => {
        const f = L.font
        const th = r1(f * 1.9)
        const sq = r1(f * 0.5)
        const idxW = f * 0.6 * 2
        const tw = Math.round(6 + sq + 5 + idxW + 5 + n.label.length * f * 0.52 + 7)
        const dir = n.up ? -1 : 1
        const edgeY = n.y + dir * L.cube * n.depth * 1.05
        const ty = r1(n.y + dir * (L.cube * n.depth + f * 2.2 + th / 2))
        // centred on the block, but kept inside the frame
        const x0 = Math.round(Math.min(Math.max(n.x - tw / 2, 2), L.w - tw - 2))
        const y0 = r1(ty - th / 2)
        const base = r1(ty + f * 0.35)
        return (
            <g key={n.k} className={s.introFade} style={delay(1.4 + n.k * 0.08)}>
                <path className={s.leader} d={`M${n.x} ${r1(edgeY)}V${r1(ty - dir * th / 2)}`} />
                <rect className={s.tag} x={x0} y={y0} width={tw} height={th} />
                <rect className={s.tagSquare} x={x0 + 6} y={r1(ty - sq / 2)} width={sq} height={sq} />
                <text className={s.tagIndex} x={r1(x0 + 6 + sq + 5)} y={base} style={{ fontSize: f * 0.9 }}>{`0${n.k + 1}`}</text>
                <text className={s.tagText} x={r1(x0 + 6 + sq + 5 + idxW + 5)} y={base} style={{ fontSize: f }}>{n.label}</text>
                <g className={cx(s.loop, s.glow)} style={at(n.k, -0.25)}>
                    <rect className={s.tagActive} x={x0} y={y0} width={tw} height={th} />
                    <rect className={s.accentFill} x={x0 + 6} y={r1(ty - sq / 2)} width={sq} height={sq} />
                </g>
            </g>
        )
    }

    const spokes = nodes.map((n) => {
        const dx = n.x - L.cx
        const dy = n.y - L.cy
        const len = Math.hypot(dx, dy)
        const ux = dx / len
        const uy = dy / len
        const x1 = r1(L.cx + ux * L.core * 1.25)
        const y1 = r1(L.cy + uy * L.core * 1.25)
        const x2 = r1(n.x - ux * L.cube * n.depth * 1.25)
        const y2 = r1(n.y - uy * L.cube * n.depth * 1.25)
        const rot = r1((Math.atan2(uy, ux) * 180) / Math.PI)
        return { ...n, x1, y1, x2, y2, rot }
    })

    return (
        <svg className={cx(s.svg, s[variant])} viewBox={`0 0 ${L.w} ${L.h}`} role="img" aria-labelledby={id('title')}>
            <title id={id('title')}>
                The product loop: business goal, strategy, flows and systems, AI behavior, code, shipped, and back to the next goal.
            </title>
            <defs>
                <radialGradient id={id('glow')}>
                    <stop offset="0" stopColor="var(--color-accent)" stopOpacity=".22" />
                    <stop offset="1" stopColor="var(--color-accent)" stopOpacity="0" />
                </radialGradient>
                <radialGradient id={id('coreGlow')}>
                    <stop offset="0" stopColor="var(--color-accent)" stopOpacity=".2" />
                    <stop offset=".45" stopColor="var(--color-accent)" stopOpacity=".07" />
                    <stop offset="1" stopColor="var(--color-accent)" stopOpacity="0" />
                </radialGradient>
            </defs>

            {/* construction guides, drawn out from the centre */}
            <g className={s.guides}>
                <line className={s.introScaleX} style={{ ...delay(0), transformOrigin: `${L.cx}px ${L.cy}px` }} x1="0" y1={L.cy} x2={L.w} y2={L.cy} />
                <line className={s.introScaleY} style={{ ...delay(0.1), transformOrigin: `${L.cx}px ${L.cy}px` }} x1={L.cx} y1="0" x2={L.cx} y2={L.h} />
                <circle className={s.introFade} style={delay(0.3)} cx={L.cx} cy={L.cy} r={r1(L.rx + L.cube * 1.6)} />
            </g>

            {/* core glow on the floor plane */}
            <ellipse className={s.breathe} style={delay(0.2)} cx={L.cx} cy={L.cy} rx={L.rx * 1.05} ry={r1(L.rx * 0.75)} fill={`url(#${id('coreGlow')})`} />

            {/* the loop path */}
            <ellipse className={cx(s.orbit, s.introDraw)} style={delay(0.4)} cx={L.cx} cy={L.cy} rx={L.rx} ry={r1(ry)} pathLength="1" />
            <g className={s.introFade} style={delay(1.2)}>
                {chevrons.map((c) => (
                    <path key={`${c.x}-${c.y}`} className={s.chevron} transform={`translate(${c.x} ${c.y}) rotate(${c.rot})`} d="M-2.5 -3L1.5 0L-2.5 3" />
                ))}
            </g>

            {/* the signal travels under the blocks: it rotates on a circle squashed onto the isometric floor;
                the dot counter-rotates and is pre-stretched so it stays round */}
            <g className={s.introFade} style={delay(INTRO - 0.4)}>
                <g transform={`translate(${L.cx} ${L.cy}) scale(1 ${ISO.toFixed(4)})`}>
                    <g className={cx(s.loop, s.orbitSpin)} style={delay(INTRO)}>
                        <g className={cx(s.loop, s.orbitCounter)} style={delay(INTRO)}>
                            <ellipse className={s.signalHalo} cx={-L.rx} cy="0" rx="10" ry={r1(10 / ISO)} />
                            <ellipse className={s.signal} cx={-L.rx} cy="0" rx="4" ry={r1(4 / ISO)} />
                        </g>
                    </g>
                </g>
            </g>

            {/* spokes: the core touches every step */}
            {spokes.map((p) => (
                <g key={p.k} className={s.introSpoke} style={{ ...delay(0.9 + p.k * 0.08), transformOrigin: `${L.cx}px ${L.cy}px` }}>
                    <path className={s.spoke} d={`M${p.x1} ${p.y1}L${p.x2} ${p.y2}`} />
                    <path className={s.spokeArrow} transform={`translate(${p.x2} ${p.y2}) rotate(${p.rot})`} d="M-3.5 -2.5L0 0L-3.5 2.5" />
                </g>
            ))}

            {back.map(renderNode)}

            {/* product core */}
            <g className={s.introCore} style={delay(0.15)}>
                <circle className={s.coreOrbit} cx={L.cx} cy={L.cy} r={r1(L.core * 1.9)} />
                <g transform={`translate(${L.cx} ${L.cy})`}>
                    <g className={s.float}>
                        <Cube e={L.core} faces={[s.coreTop, s.coreLeft, s.coreRight]} edges={s.coreEdge} />
                    </g>
                </g>
                {L.coreTag && (
                    <g>
                        <rect className={s.tag} x={L.cx - 26} y={r1(L.cy + L.core * 1.9 + 8)} width="52" height={r1(L.font * 1.9)} />
                        <text className={s.tagText} x={L.cx} y={r1(L.cy + L.core * 1.9 + 8 + L.font * 1.3)} textAnchor="middle" style={{ fontSize: L.font }}>Product</text>
                    </g>
                )}
            </g>

            {/* sparks from the core out to the active block */}
            {spokes.map((p) => (
                <circle
                    key={p.k}
                    className={cx(s.loop, s.spark)}
                    style={{ ...at(p.k, 0.05), '--dx': `${r1(p.x2 - p.x1)}px`, '--dy': `${r1(p.y2 - p.y1)}px` }}
                    cx={p.x1}
                    cy={p.y1}
                    r="2.2"
                />
            ))}

            {front.map(renderNode)}

            {nodes.map(renderTag)}
        </svg>
    )
}

const HeroLoop = ({ className }) => {
    const ref = useRef(null)
    const [paused, setPaused] = useState(false)

    // Pause every animation while the hero is off-screen; they all pause together, so they stay in sync
    useEffect(() => {
        const el = ref.current
        if (!el) return
        const io = new IntersectionObserver(([entry]) => setPaused(!entry.isIntersecting))
        io.observe(el)
        return () => io.disconnect()
    }, [])

    return (
        <div ref={ref} className={cx(s.stage, className)} data-paused={paused || undefined} style={{ '--cycle': `${CYCLE}s` }}>
            <Orbit variant="desktop" />
            <Orbit variant="mobile" />
        </div>
    )
}

export default HeroLoop
