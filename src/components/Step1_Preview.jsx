import GenerativeArt from "./GenerativeArt";

export default function Step1_Preview({
  form,
  artSeed,
  onBack,
  onNext,
}) {
  return (
    <div>
      <p style={{ fontSize: 13, color: "var(--color-text-secondary)", marginTop: 0 }}>
        This is how your NFT will appear on marketplaces like OpenSea and Rarible.
      </p>
      <div style={{ display: "flex", gap: 32, alignItems: "flex-start", flexWrap: "wrap" }}>
        {/* NFT Card */}
        <div
          style={{
            background: "var(--color-background-primary)",
            borderRadius: 16,
            border: "0.5px solid var(--color-border-tertiary)",
            overflow: "hidden",
            width: 240,
            flexShrink: 0,
          }}
        >
          <GenerativeArt seed={artSeed} size={240} />
          <div style={{ padding: "14px 16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <p style={{ margin: 0, fontWeight: 500, fontSize: 15 }}>{form.name || "Unnamed NFT"}</p>
                <p style={{ margin: "2px 0 0", fontSize: 12, color: "var(--color-text-secondary)" }}>{form.category}</p>
              </div>
              <span
                style={{
                  fontSize: 11,
                  padding: "2px 8px",
                  borderRadius: "var(--border-radius-md)",
                  background: "var(--color-background-info)",
                  color: "var(--color-text-info)",
                }}
              >
                #{Math.floor(artSeed % 9999)
                  .toString()
                  .padStart(4, "0")}
              </span>
            </div>
            <p style={{ fontSize: 12, color: "var(--color-text-secondary)", margin: "8px 0 0", lineHeight: 1.5 }}>
              {form.desc ? form.desc.length > 80 ? form.desc.slice(0, 80) + "…" : form.desc : "No description provided."}
            </p>
            <div
              style={{
                marginTop: 12,
                paddingTop: 10,
                borderTop: "0.5px solid var(--color-border-tertiary)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontSize: 11, color: "var(--color-text-tertiary)" }}>Royalty</span>
              <span style={{ fontSize: 13, fontWeight: 500 }}>{form.royalty}%</span>
            </div>
          </div>
        </div>

        {/* Metadata */}
        <div style={{ flex: 1, minWidth: 200 }}>
          <p style={{ fontWeight: 500, fontSize: 15, marginTop: 0, marginBottom: 12 }}>NFT metadata</p>
          {[
            ["Name", form.name || "—"],
            ["Category", form.category],
            ["Description", form.desc ? form.desc.length > 60 ? form.desc.slice(0, 60) + "…" : form.desc : "—"],
            ["Creator royalty", `${form.royalty}%`],
            ["Token standard", "ERC-721"],
            ["File type", "PNG (generative)"],
            ["Art seed", `#${artSeed}`],
          ].map(([k, v]) => (
            <div
              key={k}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "8px 0",
                borderBottom: "0.5px solid var(--color-border-tertiary)",
                fontSize: 13,
              }}
            >
              <span style={{ color: "var(--color-text-secondary)" }}>{k}</span>
              <span style={{ fontWeight: 500, textAlign: "right", maxWidth: "60%" }}>{v}</span>
            </div>
          ))}

          <div
            style={{
              marginTop: 16,
              padding: "12px 14px",
              borderRadius: "var(--border-radius-md)",
              background: "var(--color-background-info)",
              border: "0.5px solid var(--color-border-info)",
            }}
          >
            <p style={{ margin: 0, fontSize: 13, color: "var(--color-text-info)" }}>
              <strong>Royalty explained:</strong> You will earn {form.royalty}% of every secondary sale automatically via smart contract — no middlemen required.
            </p>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24 }}>
        <button onClick={onBack} style={{ padding: "10px 20px" }}>
          ← Back
        </button>
        <button onClick={onNext} style={{ padding: "10px 24px", fontWeight: 500 }}>
          Next: Configure →
        </button>
      </div>
    </div>
  );
}
