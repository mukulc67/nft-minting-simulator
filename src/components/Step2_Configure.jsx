import { BLOCKCHAINS, ETH_PRICE } from "../constants";
import { calculateUSDCost } from "../utils";

export default function Step2_Configure({
  form,
  blockchain,
  wallet,
  onBlockchainChange,
  onBack,
  onNext,
}) {
  return (
    <div>
      <p style={{ fontSize: 13, color: "var(--color-text-secondary)", marginTop: 0 }}>
        Choose a blockchain network. Each has different gas fees, speed, and environmental impact.
      </p>

      {/* Blockchain Selection */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginBottom: 24 }}>
        {BLOCKCHAINS.map((bc) => (
          <div
            key={bc.name}
            onClick={() => onBlockchainChange(bc)}
            style={{
              padding: "16px 14px",
              borderRadius: "var(--border-radius-lg)",
              cursor: "pointer",
              border: blockchain.name === bc.name ? "1.5px solid var(--color-border-info)" : "0.5px solid var(--color-border-tertiary)",
              background: blockchain.name === bc.name ? "var(--color-background-info)" : "var(--color-background-primary)",
              transition: "all 0.15s",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: bc.color, flexShrink: 0 }} />
              <span style={{ fontWeight: 500, fontSize: 14 }}>{bc.name}</span>
            </div>
            {[
              ["Gas fee", `${bc.fee} ${bc.symbol}`],
              ["USD cost", `~$${calculateUSDCost(bc.fee, bc.symbol, ETH_PRICE)}`],
              ["Energy", bc.energy],
            ].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                <span style={{ color: "var(--color-text-secondary)" }}>{k}</span>
                <span style={{ fontWeight: 500 }}>{v}</span>
              </div>
            ))}
            {blockchain.name === bc.name && (
              <div style={{ marginTop: 8, fontSize: 11, color: "var(--color-text-info)", fontWeight: 500 }}>
                ✓ Selected
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Summary */}
      <div
        style={{
          background: "var(--color-background-secondary)",
          borderRadius: "var(--border-radius-lg)",
          padding: "16px 20px",
          border: "0.5px solid var(--color-border-tertiary)",
          marginBottom: 24,
        }}
      >
        <p style={{ fontWeight: 500, margin: "0 0 12px", fontSize: 14 }}>Minting summary</p>
        {[
          ["NFT name", form.name],
          ["Blockchain", blockchain.name],
          ["Token standard", "ERC-721"],
          ["Gas fee", `${blockchain.fee} ${blockchain.symbol}`],
          ["Creator royalty", `${form.royalty}%`],
          ["Wallet balance", wallet.connected ? `${wallet.balance} ${blockchain.symbol}` : "Not connected"],
        ].map(([k, v]) => (
          <div
            key={k}
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 13,
              padding: "5px 0",
              borderBottom: "0.5px solid var(--color-border-tertiary)",
            }}
          >
            <span style={{ color: "var(--color-text-secondary)" }}>{k}</span>
            <span style={{ fontWeight: 500 }}>{v}</span>
          </div>
        ))}
      </div>

      {/* Warning */}
      {!wallet.connected && (
        <div
          style={{
            padding: "12px 16px",
            borderRadius: "var(--border-radius-md)",
            marginBottom: 16,
            background: "var(--color-background-warning)",
            border: "0.5px solid var(--color-border-warning)",
          }}
        >
          <p style={{ margin: 0, fontSize: 13, color: "var(--color-text-warning)" }}>
            ⚠ You need to connect a wallet before minting. Click "Connect wallet" at the top.
          </p>
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button onClick={onBack} style={{ padding: "10px 20px" }}>
          ← Back
        </button>
        <button onClick={onNext} style={{ padding: "10px 24px", fontWeight: 500 }}>
          Next: Mint →
        </button>
      </div>
    </div>
  );
}
