import { ImageResponse } from "next/og"

export const alt = "No Hello — S'il vous plaît, ne dites pas juste « Bonjour »"
export const size = {
    width: 1200,
    height: 630,
}
export const contentType = "image/png"

export default function OpenGraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    backgroundColor: "#131419",
                    backgroundImage:
                        "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.05) 0%, transparent 55%), radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
                    backgroundSize: "100% 100%, 24px 24px",
                    padding: "64px 72px",
                    color: "#f2efe9",
                    fontFamily: "sans-serif",
                }}
            >
                {/* Left column — Brand & Headline */}
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        width: "56%",
                        height: "100%",
                    }}
                >
                    {/* Domain pill */}
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                        }}
                    >
                        <div
                            style={{
                                width: "14px",
                                height: "14px",
                                borderRadius: "9999px",
                                backgroundColor: "#f43f5e",
                            }}
                        />
                        <span
                            style={{
                                fontSize: "24px",
                                fontWeight: 600,
                                letterSpacing: "-0.02em",
                                color: "#d6d3cd",
                            }}
                        >
                            nohello.fr
                        </span>
                    </div>

                    {/* Main Title */}
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "6px",
                        }}
                    >
                        <span
                            style={{
                                fontSize: "58px",
                                fontWeight: 700,
                                lineHeight: 1.08,
                                letterSpacing: "-0.035em",
                                color: "#f2efe9",
                            }}
                        >
                            S&apos;il vous plaît,
                        </span>
                        <span
                            style={{
                                fontSize: "58px",
                                fontWeight: 700,
                                lineHeight: 1.08,
                                letterSpacing: "-0.035em",
                                color: "#f2efe9",
                            }}
                        >
                            ne dites pas juste
                        </span>
                        <span
                            style={{
                                fontSize: "62px",
                                fontWeight: 700,
                                lineHeight: 1.12,
                                letterSpacing: "-0.035em",
                                color: "#fb7185",
                                textDecoration: "line-through",
                            }}
                        >
                            « Bonjour »
                        </span>
                    </div>

                    {/* Subtitle */}
                    <span
                        style={{
                            fontSize: "24px",
                            lineHeight: 1.45,
                            color: "#a1a1aa",
                        }}
                    >
                        Posez votre question dans le même message pour gagner du temps.
                    </span>
                </div>

                {/* Right column — Compact Visual Comparison */}
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "24px",
                        width: "40%",
                    }}
                >
                    {/* Bad Practice Card */}
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "14px",
                            backgroundColor: "#1b1d24",
                            border: "1px solid rgba(244, 63, 94, 0.28)",
                            borderRadius: "24px",
                            padding: "26px 28px",
                        }}
                    >
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                fontSize: "18px",
                                fontWeight: 600,
                                color: "#fda4af",
                            }}
                        >
                            <span>Sans contexte</span>
                            <span>6 min · 3 msg</span>
                        </div>
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "flex-end",
                            }}
                        >
                            <div
                                style={{
                                    display: "flex",
                                    backgroundColor: "#292c36",
                                    color: "#f2efe9",
                                    padding: "12px 18px",
                                    borderRadius: "16px",
                                    fontSize: "20px",
                                }}
                            >
                                Salut
                            </div>
                        </div>
                        <div
                            style={{
                                display: "flex",
                                fontSize: "17px",
                                color: "#a1a1aa",
                            }}
                        >
                            ··· 5 min d&apos;attente ···
                        </div>
                    </div>

                    {/* Good Practice Card */}
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "14px",
                            backgroundColor: "#1b1d24",
                            border: "1px solid rgba(16, 185, 129, 0.32)",
                            borderRadius: "24px",
                            padding: "26px 28px",
                        }}
                    >
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                fontSize: "18px",
                                fontWeight: 600,
                                color: "#6ee7b7",
                            }}
                        >
                            <span>Avec contexte</span>
                            <span>1 min · 2 msg</span>
                        </div>
                        <div
                            style={{
                                display: "flex",
                                backgroundColor: "rgba(16, 185, 129, 0.14)",
                                border: "1px solid rgba(16, 185, 129, 0.24)",
                                color: "#f2efe9",
                                padding: "14px 18px",
                                borderRadius: "16px",
                                fontSize: "19px",
                                lineHeight: 1.4,
                            }}
                        >
                            Salut ! On doit vider le cache avant le build ?
                        </div>
                    </div>
                </div>
            </div>
        ),
        {
            ...size,
        }
    )
}
