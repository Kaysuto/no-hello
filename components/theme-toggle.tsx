"use client"

import { flushSync } from "react-dom"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { useMounted } from "@/lib/hooks/use-mounted"
import { useTranslation } from "@/components/translation-context"
import { cn } from "@/lib/utils"

interface ThemeToggleProps {
    /** When true, renders a wide button with a label (mobile menu). Otherwise icon-only (navbar). */
    expanded?: boolean
}

function ThemeIcon({ isDark, sizeClass }: { isDark: boolean; sizeClass: string }) {
    return (
        <span className={cn("relative inline-flex shrink-0 items-center justify-center", sizeClass)}>
            <Sun
                aria-hidden="true"
                className={cn(
                    sizeClass,
                    "transition-[opacity,transform] duration-200 ease-(--ease-out)",
                    isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-45 scale-75 opacity-0"
                )}
            />
            <Moon
                aria-hidden="true"
                className={cn(
                    "absolute inset-0",
                    sizeClass,
                    "transition-[opacity,transform] duration-200 ease-(--ease-out)",
                    isDark ? "rotate-45 scale-75 opacity-0" : "rotate-0 scale-100 opacity-100"
                )}
            />
        </span>
    )
}

export function ThemeToggle({ expanded = false }: ThemeToggleProps) {
    const { resolvedTheme, setTheme } = useTheme()
    const mounted = useMounted()
    const { t } = useTranslation()

    const isDark = mounted ? resolvedTheme === "dark" : true
    const label = isDark ? t.themeToggleLight : t.themeToggleDark

    const toggle = () => {
        const nextTheme = isDark ? "light" : "dark"

        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches

        if (
            prefersReducedMotion ||
            typeof document.startViewTransition !== "function"
        ) {
            setTheme(nextTheme)
            return
        }

        const root = document.documentElement
        root.dataset.themeTransition = nextTheme === "light" ? "to-light" : "to-dark"

        const transition = document.startViewTransition(() => {
            flushSync(() => {
                setTheme(nextTheme)
            })
        })

        void transition.finished.finally(() => {
            delete root.dataset.themeTransition
        })
    }

    if (expanded) {
        return (
            <Button
                variant="ghost"
                onClick={toggle}
                className="btn-tactile justify-start text-base h-12 px-4 w-full gap-3 text-muted-foreground hover:text-foreground cursor-pointer"
                aria-label={label}
            >
                <ThemeIcon isDark={isDark} sizeClass="h-5 w-5 opacity-70" />
                {label}
            </Button>
        )
    }

    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={toggle}
            aria-label={label}
            className="btn-tactile h-9 w-9 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 cursor-pointer"
        >
            <ThemeIcon isDark={isDark} sizeClass="h-4 w-4" />
            <span className="sr-only">{label}</span>
        </Button>
    )
}
