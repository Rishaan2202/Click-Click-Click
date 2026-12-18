"use client"

import { useState, useEffect } from 'react'

type ClickAnimationProps = {
    x: number;
    y: number;
    multiplier_level: number;
    is_critical_hit: boolean;
}

const ClickAnimation = ({ x, y, multiplier_level, is_critical_hit }: ClickAnimationProps) => {

    const [values, setValues] = useState<ClickAnimationProps | null>(null)
    const [animation_key, setAnimation_key] = useState(0)

    useEffect(() => {
        setValues({ x, y, multiplier_level, is_critical_hit })
        setAnimation_key(prevKey => prevKey + 1)

        setTimeout(() => {
            setValues(null)
        }, 1000)

    }, [x, y])

    if (values === null) {
        return null;
    }

    return (
        <div key={animation_key} style={{ position: 'absolute', left: values.x, top: values.y }} className="animate-upward-fade pointer-events-none animate-fade-out">
            <h1 className="text-6xl text-[var(--muted-teal)]">{values.is_critical_hit ? 'CRITICAL!' : `+${values.multiplier_level + 1}`}</h1>
        </div>
    )
}

export default ClickAnimation
