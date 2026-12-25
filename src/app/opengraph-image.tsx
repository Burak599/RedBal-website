import { ImageResponse } from "next/og";

export const alt =
  "RedBal — STEM Racing team from Bornova Anadolu Lisesi, Izmir, Turkiye";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Generated social share card (1200×630) built from the current palette tokens.
 * Swap it for a designed image in public/assets/og/ once the official logo is available.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FFF8EC",
          padding: "64px 72px",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        {/* Decorative colour blocks */}
        <div
          style={{
            position: "absolute",
            top: -110,
            right: -80,
            width: 360,
            height: 360,
            borderRadius: 360,
            background: "#FFC531",
            border: "8px solid #17121A",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 70,
            right: 96,
            width: 170,
            height: 170,
            borderRadius: 36,
            background: "#7A4DFF",
            border: "8px solid #17121A",
            transform: "rotate(-10deg)",
            display: "flex",
          }}
        />

        {/* Top badge */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              background: "#17121A",
              color: "#FFC531",
              padding: "14px 28px",
              borderRadius: 999,
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: 2,
            }}
          >
            STEM RACING · SEASON 2027
          </div>
        </div>

        {/* Main copy */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 132,
              fontWeight: 900,
              lineHeight: 1,
              letterSpacing: -5,
              color: "#17121A",
            }}
          >
            RedBal
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 52,
              fontWeight: 800,
              color: "#E5232E",
              marginTop: 14,
            }}
          >
            Fast by design. Red by name.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              color: "#5B5260",
              marginTop: 20,
            }}
          >
            Six students · Bornova Anadolu Lisesi · Izmir, Turkiye
          </div>
        </div>

        {/* Bottom chips */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              background: "#E5232E",
              color: "#FFFFFF",
              padding: "14px 28px",
              borderRadius: 999,
              fontSize: 26,
              fontWeight: 800,
              border: "4px solid #17121A",
            }}
          >
            Secondary — Professional
          </div>
          <div
            style={{
              display: "flex",
              background: "#2BC4F3",
              color: "#17121A",
              padding: "14px 28px",
              borderRadius: 999,
              fontSize: 26,
              fontWeight: 800,
              border: "4px solid #17121A",
            }}
          >
            2027 season
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
