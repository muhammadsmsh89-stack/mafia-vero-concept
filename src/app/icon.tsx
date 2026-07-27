import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#060505",
          border: "2px solid #b9925a",
          borderRadius: 6,
          color: "#f3efe8",
          fontSize: 26,
          fontWeight: 700,
          letterSpacing: 1,
          fontFamily: "Georgia, serif",
        }}
      >
        MV
      </div>
    ),
    size,
  );
}
