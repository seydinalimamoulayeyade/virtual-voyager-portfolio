import { ImageResponse } from "next/og";

export const alt = "Seydina Limamou Laye Yade — Cloud & DevOps Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Aperçu partagé sur LinkedIn, Slack… dans le style « Control plane ».
export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#010409", color: "#e6edf3", padding: "70px 78px", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#9198a1" }}>
        <span style={{ display: "flex", alignItems: "center", gap: 14, color: "#e6edf3" }}>
          <span style={{ width: 14, height: 14, borderRadius: 7, background: "#3fb950" }} />
          virtual.voyager
        </span>
        <span>DAKAR · UTC+0</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 26, color: "#1d9e75" }}>seydina@github:~$ whoami</div>
        <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, marginTop: 14 }}>Seydina Limamou Laye Yade</div>
        <div style={{ fontSize: 34, color: "#9198a1", marginTop: 22 }}>Cloud &amp; DevOps Engineer</div>
      </div>
      <div style={{ display: "flex", gap: 18, fontSize: 20, letterSpacing: 2, color: "#7ee2b8" }}>
        <span>AWS</span><span>·</span><span>TERRAFORM</span><span>·</span><span>KUBERNETES</span><span>·</span><span>CI/CD</span><span>·</span><span>OBSERVABILITY</span>
      </div>
    </div>,
    size,
  );
}
