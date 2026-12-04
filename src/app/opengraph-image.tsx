import { ImageResponse } from "next/og";

export const alt =
  "Bizloom — Web design, SEO, AI search optimization, and video SEO";
export const size = {
  width: 1200,
  height: 630,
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
          justifyContent: "center",
          padding: "80px",
          color: "#f8fafc",
          background:
            "radial-gradient(circle at 85% 15%, #164e63 0, transparent 38%), linear-gradient(135deg, #080d18 0%, #111827 100%)",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            color: "#67e8f9",
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          Bizloom
        </div>
        <div
          style={{
            display: "flex",
            maxWidth: 950,
            marginTop: 38,
            fontSize: 68,
            fontWeight: 700,
            lineHeight: 1.08,
          }}
        >
          Websites built to get found and grow.
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 34,
            color: "#cbd5e1",
            fontSize: 27,
          }}
        >
          Web design · Google SEO · AI search (GEO) · Video SEO
        </div>
      </div>
    ),
    size,
  );
}
