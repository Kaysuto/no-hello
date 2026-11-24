"use client"

import { Heart } from "lucide-react"

export function AnimatedHeart() {
    return (
        <span
            className="heart-beat inline-flex items-center justify-center align-middle mx-0.5 text-rose-500/85"
            aria-hidden="true"
        >
            <Heart className="h-3.5 w-3.5 fill-current" />
        </span>
    )
}
