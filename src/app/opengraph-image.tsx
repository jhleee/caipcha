import { ImageResponse } from "next/og";

export const alt = "Northstar Field Archive — observations at the edge of certainty";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          color: "#17211d",
          background: "#f2efe6",
          padding: "72px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "68%" }}>
          <div style={{ display: "flex", fontSize: 20, letterSpacing: 4, textTransform: "uppercase", color: "#a84c32" }}>
            Northstar · Field Archive
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 78, lineHeight: .92, letterSpacing: -4 }}>
              Observations at the edge of certainty.
            </div>
            <div style={{ display: "flex", marginTop: 28, fontSize: 24, color: "#657068" }}>
              Fifty synthetic records · ten representation families
            </div>
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            right: 70,
            top: 80,
            width: 330,
            height: 470,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "2px solid #4d604e",
            borderRadius: "50%",
            background: "#879b83",
          }}
        >
          <div style={{ width: 190, height: 190, display: "flex", border: "2px solid #d9ef5f", borderRadius: "50%" }} />
          <div style={{ position: "absolute", width: 12, height: 12, display: "flex", borderRadius: "50%", background: "#d9ef5f" }} />
        </div>
      </div>
    ),
    size,
  );
}
