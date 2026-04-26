import GenerativeArt from "./GenerativeArt";

export default function Step3_Mint({
  form,
  blockchain,
  artSeed,
  minting,
  mintProgress,
  progressSteps,
  onBack,
  onMint,
}) {
  return (
    <div>
      {!minting && (
        <div style={{ textAlign: "center", padding: "24px 0" }}>
          <div style={{ marginBottom: 24 }}>
            <GenerativeArt seed={artSeed} size={160} />
            <p style={{ margin: "16px 0 4px", fontWeight: 500, fontSize: 16 }}>{form.name}</p>
            <p style={{ margin: 0, fontSize: 13, color: "var(--color-text-secondary)" }}>
              {blockchain.name} · {blockchain.fee} {blockchain.symbol} gas fee
            </p>
          </div>

          <div
            style={{
              background: "var(--color-background-secondary)",
              borderRadius: "var(--border-radius-lg)",
              padding: "16px 20px",
              border: "0.5px solid var(--color-border-tertiary)",
              marginBottom: 24,
              textAlign: "left",
              maxWidth: 400,
              margin: "0 auto 24px",
            }}
          >
            <p style={{ fontWeight: 500, margin: "0 0 10px", fontSize: 14 }}>What happens when you mint:</p>
            {[
              "Your artwork metadata is uploaded to IPFS (decentralized storage)",
              "A smart contract is deployed on " + blockchain.name,
              "Your NFT token is created with a unique token ID",
              "Ownership is permanently recorded on the blockchain",
            ].map((t, i) => (
              <div key={i} style={{ display: "flex", gap: 10, marginBottom: 8, fontSize: 13 }}>
                <span style={{ color: "var(--color-text-info)", fontWeight: 500, flexShrink: 0 }}>
                  {i + 1}.
                </span>
                <span style={{ color: "var(--color-text-secondary)" }}>{t}</span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <button onClick={onBack} style={{ padding: "10px 20px" }}>
              ← Back
            </button>
            <button
              onClick={onMint}
              style={{
                padding: "10px 28px",
                fontWeight: 500,
                fontSize: 14,
                background: "var(--color-background-success)",
                color: "var(--color-text-success)",
                border: "0.5px solid var(--color-border-success)",
              }}
            >
              Mint NFT now
            </button>
          </div>
        </div>
      )}

      {minting && (
        <div style={{ textAlign: "center", padding: "24px 0" }}>
          <p style={{ fontWeight: 500, fontSize: 15, marginBottom: 24 }}>
            Minting your NFT on {blockchain.name}…
          </p>

          <div
            style={{
              background: "var(--color-background-secondary)",
              borderRadius: 8,
              height: 8,
              overflow: "hidden",
              marginBottom: 24,
              maxWidth: 400,
              margin: "0 auto 24px",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${mintProgress}%`,
                background: "var(--color-text-info)",
                borderRadius: 8,
                transition: "width 0.1s",
              }}
            />
          </div>

          <div style={{ maxWidth: 400, margin: "0 auto" }}>
            {progressSteps.map((ps, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "10px 0",
                  borderBottom: "0.5px solid var(--color-border-tertiary)",
                  fontSize: 13,
                }}
              >
                <span
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 11,
                    flexShrink: 0,
                    background: ps.done ? "var(--color-background-success)" : "var(--color-background-secondary)",
                    color: ps.done ? "var(--color-text-success)" : "var(--color-text-tertiary)",
                    border: "0.5px solid " + (ps.done ? "var(--color-border-success)" : "var(--color-border-tertiary)"),
                  }}
                >
                  {ps.done ? "✓" : "○"}
                </span>
                <span style={{ color: ps.done ? "var(--color-text-primary)" : "var(--color-text-tertiary)" }}>
                  {ps.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
