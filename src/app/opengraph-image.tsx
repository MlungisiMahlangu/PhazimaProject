import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt =
  "Phazima Electrical Projects cc — industrial and commercial electrical contractors in Springs, Gauteng";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.6">
    <path d="M6 40h24" stroke="#ffffff"/>
    <path d="M32 43.4V47M24 49.5h16M27 53.5h10M29.5 57.5h5" stroke="#ffffff"/>
    <path d="M32 38.8 18 16" stroke="#d7263d"/>
    <path d="M32 39V12.5" stroke="#f5c518"/>
    <path d="M32 38.8 46 16" stroke="#2f5bea"/>
  </g>
  <circle cx="32" cy="40" r="3.4" fill="#ffffff"/>
  <circle cx="18" cy="16" r="2.6" fill="#d7263d"/>
  <circle cx="32" cy="12.5" r="2.6" fill="#f5c518"/>
  <circle cx="46" cy="16" r="2.6" fill="#2f5bea"/>
</svg>`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#0a1b3d",
          color: "white",
          position: "relative",
          padding: "60px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 8,
            display: "flex",
            background: "#ffc20e",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`data:image/svg+xml;utf8,${encodeURIComponent(mark)}`}
            width={80}
            height={80}
            alt=""
          />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: 40,
                fontWeight: 800,
                letterSpacing: "0.06em",
                color: "#f2556a",
                lineHeight: 1,
              }}
            >
              PHAZIMA
            </div>
            <div
              style={{
                marginTop: 8,
                fontSize: 13,
                letterSpacing: "0.34em",
                color: "rgba(255,255,255,0.6)",
              }}
            >
              ELECTRICAL PROJECTS
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", marginTop: 64 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 70,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
            }}
          >
            <span>Powering Industry.</span>
            <span style={{ color: "#ffc20e" }}>Connecting Possibilities.</span>
          </div>
          <div
            style={{
              marginTop: 24,
              display: "flex",
              width: 96,
              height: 6,
              background: "#ffc20e",
            }}
          />
          <div
            style={{
              marginTop: 22,
              fontSize: 24,
              color: "rgba(255,255,255,0.68)",
              lineHeight: 1.4,
              maxWidth: 840,
            }}
          >
            Industrial &amp; commercial electrical contracting · Springs, Gauteng
          </div>
        </div>

        <div
          style={{
            marginTop: "auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.16)",
            paddingTop: 22,
            fontSize: 18,
            color: "rgba(255,255,255,0.6)",
          }}
        >
          <div style={{ display: "flex" }}>
            {site.address.short} · {site.phone.display} · {site.email}
          </div>
          <div style={{ display: "flex", color: "#ffd24d" }}>
            SANS 10142-1 · OHS Act
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
