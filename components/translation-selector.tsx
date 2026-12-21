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
            <div aria-hidden="true" className="h-11 w-32" />
        )
    }

    return (
        <div className="flex items-center">
            <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger
                    aria-label={t.menuPreferences}
                    className={cn(
                        "pressable w-auto min-w-32 cursor-pointer border-none bg-transparent px-3 text-base font-medium shadow-none hover:bg-muted data-[size=default]:h-11 dark:bg-transparent",
                        className
                    )}
                >
                    <div className="flex items-center gap-2">
                        <Globe className="size-4" aria-hidden="true" />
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
