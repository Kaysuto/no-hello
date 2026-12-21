import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"

export const alt = "No Hello — S’il vous plaît, ne dites pas juste « Bonjour »"
export const size = {
    width: 1200,
    height: 630,
}
export const contentType = "image/png"

// Same colours as app/globals.css, which ImageResponse cannot read
const PAPER = "#ececea"
const INK = "#1b1c1e"

export default async function OpenGraphImage() {
    const font = await readFile(join(process.cwd(), "assets/RadioCanadaBig-Bold.ttf"))

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    backgroundColor: PAPER,
                    color: INK,
                    padding: "56px 72px 64px",
                    fontFamily: "Radio Canada Big",
                    letterSpacing: "-0.035em",
                }}
            >
                <div style={{ display: "flex", flexDirection: "column", fontSize: 116, lineHeight: 1.05 }}>
                    <span>S’il vous plaît,</span>
                    <span>ne dites pas juste</span>
                </div>
                <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
                    <span style={{ fontSize: 40, letterSpacing: "-0.02em" }}>nohello.fr</span>
                    <div
                        style={{
                            display: "flex",
                            backgroundColor: INK,
                            color: PAPER,
                            fontSize: 148,
                            lineHeight: 1.1,
                            padding: "18px 58px 34px",
                            borderRadius: "56px 56px 12px 56px",
                        }}
                    >
                        Bonjour
                    </div>
                </div>
            </div>
        ),
        {
            ...size,
            fonts: [{ name: "Radio Canada Big", data: font, weight: 700, style: "normal" }],
        }
    )
}
