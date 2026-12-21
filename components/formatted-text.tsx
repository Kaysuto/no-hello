import React from "react"

interface FormattedTextProps {
    text: string
}

/**
 * Renders plain text with inline `backtick` segments set in monospace.
 */
export function FormattedText({ text }: FormattedTextProps) {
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
                            className="rounded-sm bg-muted px-1 py-0.5 font-mono text-[0.9em] text-foreground"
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
