import { ImageResponse } from "next/og";
import { getDictionary } from "@/content";
import { hasLocale, locales } from "@/i18n/config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateImageMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = getDictionary(hasLocale(lang) ? lang : "en");
  return [{ id: "default", alt: dict.meta.ogAlt, size, contentType }];
}

// The image text stays in English (Latin glyphs ship with next/og); the alt text is localised.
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
          padding: 80,
          background: "linear-gradient(135deg, #0b1118 0%, #123430 100%)",
          color: "#e8edf3",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 96,
            height: 96,
            borderRadius: 20,
            background: "#5fd3c2",
            color: "#062521",
            fontSize: 44,
            fontWeight: 800,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          MR
        </div>
        <div style={{ fontSize: 76, fontWeight: 800, marginTop: 40 }}>Mushfiqur Rahman</div>
        <div style={{ fontSize: 40, marginTop: 16, color: "#5fd3c2" }}>Operations Team Lead</div>
        <div style={{ fontSize: 30, marginTop: 12, color: "#a7b2c0" }}>
          Microsoft 365 · Google Workspace · Entra ID · Intune · Email migration
        </div>
      </div>
    ),
    size,
  );
}
