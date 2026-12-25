import { ImageResponse } from "next/og";

export const alt =
  "RedBal — STEM Racing team from Bornova Anadolu Lisesi, Izmir, Turkiye";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const checkerCells = Array.from({ length: 30 }, (_, index) => index);

/**
 * Generated social share card (1200×630) in the black / yellow / red palette.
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
          background: "#070708",
          padding: "60px 68px 0 68px",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        {/* Colour blocks on the right */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: 150,
            height: 630,
            background: "#E10600",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 170,
            width: 26,
            height: 630,
            background: "#FFD400",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: -80,
            bottom: 120,
            width: 260,
            height: 260,
            borderRadius: 260,
            background: "#E10600",
            opacity: 0.35,
            display: "flex",
          }}
        />

        {/* Top chips */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              background: "#FFD400",
              color: "#070708",
              padding: "12px 22px",
              borderRadius: 8,
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: 1.5,
              fontStyle: "italic",
            }}
          >
            STEM RACING · SEASON 2027
          </div>
          <div
            style={{
              display: "flex",
              border: "2px solid #2B2B33",
              color: "#FFFFFF",
              padding: "10px 20px",
              borderRadius: 8,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 1.5,
              fontStyle: "italic",
            }}
          >
            SECONDARY — PROFESSIONAL
          </div>
        </div>

        {/* Main copy */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 150,
              fontWeight: 900,
              fontStyle: "italic",
              lineHeight: 0.95,
              letterSpacing: -3,
              color: "#FFD400",
            }}
          >
            REDBAL
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 46,
              fontWeight: 800,
              fontStyle: "italic",
              color: "#FFFFFF",
              marginTop: 10,
            }}
          >
            FAST BY DESIGN. RED BY NAME.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 27,
              color: "#A8A8B5",
              marginTop: 16,
            }}
          >
            Six students · Bornova Anadolu Lisesi · Izmir, Turkiye
          </div>
        </div>

        {/* Checker strip */}
        <div
          style={{
            display: "flex",
            marginLeft: -68,
            marginRight: 180,
            height: 22,
          }}
        >
          {checkerCells.map((cell) => (
            <div
              key={cell}
              style={{
                display: "flex",
                flex: 1,
                height: 22,
                background: cell % 2 === 0 ? "#FFD400" : "#2B2B33",
              }}
            />
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
