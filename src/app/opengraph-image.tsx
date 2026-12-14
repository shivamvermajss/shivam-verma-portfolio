import { ImageResponse } from "next/og";

export const alt = "Shivam Verma | Full Stack Developer (MERN & Real-Time Systems)";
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
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "radial-gradient(circle at 80% 20%, rgba(99, 102, 241, 0.28) 0%, rgba(139, 92, 246, 0.14) 35%, #070709 75%)",
          backgroundColor: "#070709",
          color: "#F5F5F7",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "24px",
              background: "linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "20px",
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            SV
          </div>
          <div
            style={{
              fontSize: "20px",
              fontWeight: 600,
              color: "#A5B4FC",
              letterSpacing: "0.08em",
            }}
          >
            FULL STACK DEVELOPER
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          <div
            style={{
              fontSize: "68px",
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
              color: "#F5F5F7",
            }}
          >
            Shivam Verma
          </div>
          <div
            style={{
              fontSize: "30px",
              fontWeight: 500,
              lineHeight: 1.35,
              color: "#D1D5DB",
              maxWidth: "920px",
            }}
          >
            Building scalable web applications with MERN, Next.js, TypeScript, and real-time systems.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#9CA3AF",
          }}
        >
          <span>Noida, Uttar Pradesh</span>
          <span>shivam-verma-portfolio-six.vercel.app</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
