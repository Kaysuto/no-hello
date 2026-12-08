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
}

export function TranslationSelector({ className }: TranslationSelectorProps) {
    const { language, setLanguage, t } = useTranslation()
    const mounted = useMounted()

    if (!mounted) {
        return (
            <div className="flex items-center">
                <div
                    aria-hidden="true"
                    className="skeleton-shimmer w-24 h-8 rounded-lg"
                />
            </div>
        )
    }

    return (
        <div className="flex items-center">
            <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger
                    aria-label={t.menuPreferences}
                    className={cn(
                        "btn-tactile border-none shadow-none bg-transparent hover:bg-muted/60 text-muted-foreground hover:text-foreground cursor-pointer w-auto min-w-24 h-8 px-2.5 rounded-lg text-xs",
                        className
                    )}
                >
                    <div className="flex items-center gap-1.5">
                        <Globe className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                        <SelectValue placeholder="Langue" />
                    </div>
                </SelectTrigger>
                <SelectContent position="popper" side="top" align="end" sideOffset={8} className="min-w-36">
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
