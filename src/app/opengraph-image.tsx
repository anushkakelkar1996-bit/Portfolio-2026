import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

// The card shown when the site is shared on LinkedIn, Slack or email.
export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: "80px 88px",
          background: "linear-gradient(150deg, #fbfaf7 0%, #eef3ef 55%, #dfeceb 100%)",
          color: "#141311",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 28, color: "#2f7f7c" }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#2f8a8a" }} />
          {site.status || "Product design portfolio"}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 92, letterSpacing: -3, lineHeight: 1 }}>{site.name}</div>
          <div style={{ fontSize: 40, color: "#5e5b55", maxWidth: 980, lineHeight: 1.3 }}>
            {`${site.role} · AI, fintech and health tech`}
          </div>
        </div>
        <div style={{ fontSize: 26, color: "#8f8b83" }}>anushkakelkar.site</div>
      </div>
    ),
    size,
  );
}
