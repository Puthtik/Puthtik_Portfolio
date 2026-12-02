import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #14532d 0%, #18181b 60%)",
          color: "#fafafa",
          fontSize: 76,
          fontWeight: 700,
          letterSpacing: -2,
        }}
      >
        MP
      </div>
    ),
    size,
  );
}
