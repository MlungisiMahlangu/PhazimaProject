import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt =
  "Phazima Electrical Projects cc — industrial and commercial electrical contractors in Springs, Gauteng";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Outlined lockup rendered by `npm run brand`; avoids shipping the wordmark font to Satori. */
const lockupDataUri = `data:image/png;base64,${fs
  .readFileSync(path.join(process.cwd(), "public/brand/logo-full-on-dark.png"))
  .toString("base64")}`;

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

        <div style={{ display: "flex", alignItems: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={lockupDataUri} width={760} height={95} alt="" />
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
