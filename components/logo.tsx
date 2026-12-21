import { cn } from "@/lib/utils"

// A message with almost nothing in it. Keep in step with app/icon.svg.
export function Logo({ className }: { className?: string }) {
    return (
        <span className={cn("inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight", className)}>
            <svg viewBox="0 0 32 28" className="h-6 w-auto" aria-hidden="true">
                <path
                    d="M8 0h16a8 8 0 0 1 8 8v18a2 2 0 0 1-2 2H8a8 8 0 0 1-8-8V8a8 8 0 0 1 8-8Z"
                    className="fill-foreground"
                />
                <path d="M8 9.5h7" strokeWidth="4" strokeLinecap="round" className="stroke-background" />
            </svg>
            No Hello
        </span>
    )
}
