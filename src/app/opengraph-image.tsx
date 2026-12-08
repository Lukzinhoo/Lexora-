import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "LEXORA ADVOCACIA";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logo = await readFile(
    join(
      process.cwd(),
      "public/images/branding/lexora-logo-clean.png"
    )
  );

  const logoSrc =
    `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg, #02110C, #1B422F)",
          color: "#F3EBD6",
          padding: 45,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            height: "100%",
            border: "1px solid #C6A567",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoSrc}
            alt="Lexora Advocacia"
            width={570}
            height={250}
            style={{
              objectFit: "contain",
            }}
          />

          <div
            style={{
              display: "flex",
              width: 100,
              height: 2,
              background: "#C6A567",
              marginTop: 15,
              marginBottom: 30,
            }}
          />

          <div
            style={{
              display: "flex",
              fontSize: 24,
              letterSpacing: 3,
              color: "#C6A567",
            }}
          >
            ASSESSORIA JURÍDICA
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 20,
              marginTop: 25,
              color: "#F3EBD6",
            }}
          >
            Ética • Responsabilidade • Compromisso
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
