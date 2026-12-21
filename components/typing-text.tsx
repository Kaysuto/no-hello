"use client"

import { useEffect, useState } from "react"
import { useMotionValue, useReducedMotion, animate, type AnimationPlaybackControls } from "framer-motion"

export interface TypingTextProps {
    words: string[]
    className?: string
}

export function TypingText({ words, className }: TypingTextProps) {
    const shouldReduceMotion = useReducedMotion()
    const [index, setIndex] = useState(0)
    const count = useMotionValue(0)
    const [displayedText, setDisplayedText] = useState(words[0] ?? "")

    const baseText = words[index] ?? ""

    useEffect(() => {
        if (shouldReduceMotion) {
            return
        }

        let deleteControls: AnimationPlaybackControls | null = null
        let pauseTimer: ReturnType<typeof setTimeout> | null = null

        count.set(0)

        const typeControls = animate(count, baseText.length, {
            type: "tween",
            duration: 1.35,
            ease: "easeInOut",
            onUpdate: (latest) => {
                setDisplayedText(baseText.slice(0, Math.round(latest)))
            },
            onComplete: () => {
                pauseTimer = setTimeout(() => {
                    deleteControls = animate(count, 0, {
                        type: "tween",
                        duration: 0.9,
                        ease: "easeInOut",
                        onUpdate: (latest) => {
                            setDisplayedText(baseText.slice(0, Math.round(latest)))
                        },
                        onComplete: () => {
                            setIndex((prev) => (prev + 1) % words.length)
                        },
                    })
                }, 1900)
            },
        })

        return () => {
            typeControls.stop()
            deleteControls?.stop()
            if (pauseTimer) clearTimeout(pauseTimer)
        }
    }, [index, baseText, count, words.length, shouldReduceMotion])

    const visibleText = shouldReduceMotion ? (words[0] ?? "") : displayedText

    return (
        <span className={className}>
            {visibleText}
            {!shouldReduceMotion && (
                <span
                    aria-hidden="true"
                    className="typing-caret ml-[0.04em] inline-block h-[0.8em] w-[0.05em] bg-current align-[-0.06em]"
                />
            )}
        </span>
    )
}
