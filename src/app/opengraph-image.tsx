import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const stack = ["React", "Next.js", "TypeScript", "Spring Boot", "FastAPI", "PostgreSQL"];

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
          padding: 80,
          background: "#09090b",
          backgroundImage:
            "radial-gradient(circle at 15% 0%, rgba(74,222,128,0.30), transparent 45%), radial-gradient(circle at 85% 20%, rgba(52,211,153,0.20), transparent 40%)",
          color: "#fafafa",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 72,
              height: 72,
              borderRadius: 18,
              border: "2px solid #4ade80",
              background: "#18181b",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            {site.shortName}
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#86efac" }}>Portfolio</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 96, fontWeight: 700, letterSpacing: -4 }}>
            {site.name}
          </div>
          <div style={{ display: "flex", fontSize: 44, color: "#a1a1aa", marginTop: 8 }}>
            {site.title}
          </div>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {stack.map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                padding: "10px 22px",
                borderRadius: 999,
                border: "1px solid #3f3f46",
                background: "#18181b",
                fontSize: 24,
                color: "#d4d4d8",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
