"use client"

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

    const toggle = () => setTheme(isDark ? "light" : "dark")

    if (expanded) {
        return (
            <Button
                variant="ghost"
                onClick={toggle}
                className="pressable h-12 w-full cursor-pointer justify-start gap-3 px-3 text-base"
                aria-label={label}
            >
                <ThemeIcon isDark={isDark} sizeClass="size-4" />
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
            className="pressable size-11 cursor-pointer"
        >
            <ThemeIcon isDark={isDark} sizeClass="size-5" />
        </Button>
    )
}
