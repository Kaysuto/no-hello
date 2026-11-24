import React from "react"

interface FormattedTextProps {
    text: string
    codeClassName?: string
}

/**
 * Renders plain text with inline `backtick` segments styled as sober monospace chips.
 */
export function FormattedText({ text, codeClassName }: FormattedTextProps) {
    if (!text.includes("`")) {
        return <>{text}</>
    }

    const parts = text.split(/(`[^`]+`)/g)

    return (
        <>
            {parts.map((part, idx) => {
                if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
                    return (
                        <code
                            key={idx}
                            className={
                                codeClassName ??
                                "rounded-md bg-muted/90 px-1.5 py-0.5 font-mono text-[0.85em] text-foreground ring-1 ring-border/60"
                            }
                        >
                            {part.slice(1, -1)}
                        </code>
                    )
                }
                return <React.Fragment key={idx}>{part}</React.Fragment>
            })}
        </>
    )
}
