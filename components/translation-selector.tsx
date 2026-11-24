"use client"

import { useTranslation } from "@/components/translation-context"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Globe } from "lucide-react"
import { cn } from "@/lib/utils"
import { useMounted } from "@/lib/hooks/use-mounted"

interface TranslationSelectorProps {
    className?: string
    /** Full-width row layout for the mobile drawer */
    expanded?: boolean
}

export function TranslationSelector({ className, expanded = false }: TranslationSelectorProps) {
    const { language, setLanguage, t } = useTranslation()
    const mounted = useMounted()

    if (!mounted) {
        return (
            <div className={cn("flex items-center", expanded && "w-full px-1")}>
                <div
                    aria-hidden="true"
                    className={cn(
                        "skeleton-shimmer rounded-lg",
                        expanded ? "w-full h-12 rounded-2xl" : "w-28 h-9"
                    )}
                />
            </div>
        )
    }

    return (
        <div className={cn("flex items-center", expanded && "w-full")}>
            <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger
                    aria-label={t.menuPreferences}
                    className={cn(
                        "btn-tactile border-none shadow-none bg-transparent hover:bg-muted/50 text-muted-foreground hover:text-foreground cursor-pointer",
                        expanded
                            ? "w-full h-12 px-4 rounded-2xl text-base font-medium justify-between"
                            : "w-auto min-w-28 h-9 rounded-lg",
                        className
                    )}
                >
                    <div className={cn("flex items-center", expanded ? "gap-3" : "gap-2")}>
                        <Globe
                            className={cn(expanded ? "h-5 w-5 opacity-70" : "h-4 w-4")}
                            aria-hidden="true"
                        />
                        <SelectValue placeholder="Langue" />
                    </div>
                </SelectTrigger>
                <SelectContent position="popper" align="end" sideOffset={8} className="min-w-40">
                    <SelectItem value="fr">Français</SelectItem>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Español</SelectItem>
                    <SelectItem value="de">Deutsch</SelectItem>
                    <SelectItem value="ja">日本語</SelectItem>
                </SelectContent>
            </Select>
        </div>
    )
}
