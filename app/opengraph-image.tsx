import { ImageResponse } from "next/og";

import { site } from "@/config/site";

// Metadata gambar Open Graph (1200×630, standar share card).
// Semua teks diambil dari config/site.ts — tidak perlu diedit terpisah.
export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const initial = site.name.trim().charAt(0).toUpperCase();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#f5f5f7",
          fontFamily: "system-ui, -apple-system, sans-serif",
          color: "#1d1d1f",
          padding: "80px 96px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            marginBottom: "48px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "72px",
              height: "72px",
              borderRadius: "9999px",
              background: "#0066cc",
              color: "#ffffff",
              fontSize: "36px",
              fontWeight: 600,
            }}
          >
            {initial}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "26px",
              fontWeight: 500,
              color: "#7a7a7a",
            }}
          >
            {site.siteUrl.replace(/^https?:\/\//, "")}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: "72px",
            fontWeight: 600,
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
          }}
        >
          {site.name}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: "16px",
            fontSize: "40px",
            fontWeight: 500,
            color: "#0066cc",
            letterSpacing: "-0.01em",
          }}
        >
          {site.role}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: "40px",
            maxWidth: "900px",
            fontSize: "26px",
            lineHeight: 1.5,
            color: "#7a7a7a",
          }}
        >
          {site.heroTagline}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
