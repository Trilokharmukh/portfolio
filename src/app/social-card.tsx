import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
export async function socialCard() {
  const photo = await readFile("public/images/trilok.jpg");
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "#f7f7ff",
        color: "#17172d",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 80,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ fontSize: 80, letterSpacing: -4 }}>Trilok Harmukh</div>
        <div style={{ fontSize: 48, color: "#6444da" }}>
          Senior Frontend Engineer
        </div>
        <div style={{ fontSize: 30 }}>React · Next.js · Vue.js · Nuxt.js</div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={"data:image/jpeg;base64," + photo.toString("base64")}
        alt=""
        width="345"
        height="345"
        style={{ borderRadius: 76 }}
      />
    </div>,
    { width: 1200, height: 630 },
  );
}
