export default function Header({ wallet, onConnect }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
      <div>
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 500 }}>NFT minting simulator</h2>
        <p style={{ margin: 0, fontSize: 13, color: "var(--color-text-secondary)" }}>
          Create, configure, and mint your own NFT — step by step
        </p>
      </div>
      <button
        onClick={onConnect}
        style={{
          padding: "8px 16px",
          fontSize: 13,
          borderRadius: "var(--border-radius-md)",
          border: wallet.connected ? "0.5px solid #3B6D11" : "0.5px solid var(--color-border-secondary)",
          background: wallet.connected ? "var(--color-background-success)" : "var(--color-background-secondary)",
          color: wallet.connected ? "var(--color-text-success)" : "var(--color-text-primary)",
          cursor: "pointer",
          fontWeight: 500,
        }}
      >
        {wallet.connected ? `● ${wallet.address}` : "Connect wallet"}
      </button>
    </div>
  );
}
