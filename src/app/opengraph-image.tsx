import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 600,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(65% 65% at 50% 95%, rgba(255,78,26,0.45) 0%, rgba(12,10,12,0) 70%), #0a0a0c",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
          gap: "28px",
        }}
      >
        <div
          style={{
            display: "flex",
            padding: "16px",
            borderRadius: "20px",
            background: "rgba(18, 18, 22, 0.9)",
            border: "2px solid rgba(255, 255, 255, 0.14)",
            gap: "10px",
          }}
        >
          {[
            { label: "esc", bg: "#F57644", fg: "rgba(0,0,0,0.7)", w: 74 },
            { label: "K", bg: "#F5F5F5", fg: "rgba(0,0,0,0.75)", w: 74 },
            { label: "E", bg: "#F5F5F5", fg: "rgba(0,0,0,0.75)", w: 74 },
            { label: "Y", bg: "#F5F5F5", fg: "rgba(0,0,0,0.75)", w: 74 },
            { label: "B", bg: "#F5F5F5", fg: "rgba(0,0,0,0.75)", w: 74 },
          ].map((k) => (
            <div
              key={k.label}
              style={{
                width: `${k.w}px`,
                height: "74px",
                borderRadius: "12px",
                background: k.bg,
                border: "2px solid rgba(0,0,0,0.4)",
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "center",
                paddingTop: "12px",
                fontSize: "20px",
                fontWeight: 600,
                color: k.fg,
              }}
            >
              {k.label}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
          <div style={{ fontSize: "34px", fontWeight: 500, color: "#fafafa" }}>
            thekeyboardproject — Mechanical Keyboard
          </div>
          <div style={{ fontSize: "18px", color: "#a1a1aa" }}>
            made by Vignesh Durishetty
          </div>
        </div>
      </div>
    ),
    size
  );
}
