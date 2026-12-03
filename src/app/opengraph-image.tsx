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
          background: "#0b1220",
          color: "white",
          position: "relative",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            display: "flex",
            background:
              "linear-gradient(90deg, #d7263d 0%, #d7263d 33%, #f5c518 33%, #f5c518 66%, #2f5bea 66%, #2f5bea 100%)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`data:image/svg+xml;utf8,${encodeURIComponent(mark)}`}
            width={86}
            height={86}
            alt=""
          />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: 40,
                fontWeight: 800,
                letterSpacing: "0.06em",
                color: "#f28897",
                lineHeight: 1,
              }}
            >
              PHAZIMA
            </div>
            <div
              style={{
                marginTop: 8,
                fontSize: 14,
                letterSpacing: "0.34em",
                color: "rgba(255,255,255,0.6)",
              }}
            >
              ELECTRICAL PROJECTS
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", marginTop: 78 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              maxWidth: 900,
            }}
          >
            Industrial & commercial electrical contracting.
          </div>
          <div
            style={{
              marginTop: 24,
              fontSize: 26,
              color: "rgba(255,255,255,0.65)",
              lineHeight: 1.4,
              maxWidth: 820,
            }}
          >
            Installations · Standby power · Switchboards · Backup & solar · Certification
          </div>
        </div>

        <div
          style={{
            marginTop: "auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: 22,
            fontSize: 18,
            color: "rgba(255,255,255,0.55)",
          }}
        >
          <div style={{ display: "flex" }}>
            Springs, Gauteng · {site.phone.display} · {site.email}
          </div>
          <div style={{ display: "flex", color: "rgba(255,255,255,0.4)" }}>
            ECB &amp; ECA registered · Reg. {site.regNo}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
