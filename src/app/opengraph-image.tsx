import { ImageResponse } from "next/og";
import { identity, seo } from "@/content/site";

/**
 * Generated OG/social share image: name + racing line on carbon
 * (SITE-COPY.md §10). Rendered at build time to a static PNG.
 * Palette values mirror the tokens in tailwind.config.ts —
 * Tailwind classes don't exist in this render context.
 */
// Edge runtime: @vercel/og's Node build breaks on Windows paths,
// and Vercel serves this route natively at the edge anyway.
export const runtime = "edge";

export const alt = seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const carbon = "#0A0A0C";
const paper = "#F5F5F4";
const titanium = "#8A8A93";
const racing = "#E10600";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          backgroundColor: carbon,
        }}
      >
        <div
          style={{
            color: titanium,
            fontSize: 28,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          {`// ${identity.heroRoleLine}`}
        </div>
        <div
          style={{
            marginTop: 24,
            color: paper,
            fontSize: 132,
            fontWeight: 800,
            lineHeight: 0.95,
            textTransform: "uppercase",
            letterSpacing: "-0.02em",
          }}
        >
          {identity.heroName}
        </div>
        <div
          style={{
            marginTop: 40,
            width: 420,
            height: 8,
            backgroundColor: racing,
          }}
        />
      </div>
    ),
    size
  );
}
