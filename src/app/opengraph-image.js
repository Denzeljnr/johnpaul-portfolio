import { ImageResponse } from "next/og";
import { NAME, ROLE } from "@/lib/site";

export const alt = `${NAME}, ${ROLE}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#10434b", color: "#e8f4f3" }}>
        <div style={{ display: "flex", fontSize: 92, fontWeight: 700 }}>{NAME}</div>
        <div style={{ display: "flex", marginTop: 24, fontSize: 40, color: "#9be0cd" }}>{ROLE}</div>
        <div style={{ display: "flex", marginTop: 56 }}>
          {["#9be0cd", "#bfe0f4", "#d7ec72"].map((c) => (
            <div key={c} style={{ width: 170, height: 110, marginRight: 24, borderRadius: 8, background: c }} />
          ))}
        </div>
      </div>
    ),
    size
  );
}
