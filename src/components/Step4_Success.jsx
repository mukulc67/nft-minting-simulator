import GenerativeArt from "./GenerativeArt";

export default function Step4_Success({
  nft,
  collection,
  wallet,
  blockchain,
  onMintAnother,
}) {
  if (!nft) return null;

  return (
    <div>
      {/* Success Message */}
      <div
        style={{
          background: "var(--color-background-success)",
          border: "0.5px solid var(--color-border-success)",
          borderRadius: "var(--border-radius-lg)",
          padding: "16px 20px",
          marginBottom: 24,
        }}
      >
        <p style={{ margin: 0, fontWeight: 500, fontSize: 15, color: "var(--color-text-success)" }}>
          NFT minted successfully!
        </p>
        <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--color-text-success)" }}>
          Token #{nft.id} is now owned by {wallet.address} on {nft.blockchain}
        </p>
      </div>

      {/* NFT Details */}
      <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: 24, marginBottom: 24 }}>
        <div>
          <GenerativeArt seed={nft.artSeed} size={240} />
          <div style={{ marginTop: 10, textAlign: "center" }}>
            <span
              style={{
                display: "inline-block",
                padding: "4px 14px",
                borderRadius: "var(--border-radius-md)",
                fontSize: 12,
                fontWeight: 500,
                background:
                  nft.rarity.label === "Legendary"
                    ? "#FAC775"
                    : nft.rarity.label === "Epic"
                    ? "#CECBF6"
                    : nft.rarity.label === "Rare"
                    ? "#B5D4F4"
                    : "var(--color-background-secondary)",
                color:
                  nft.rarity.label === "Legendary"
                    ? "#412402"
                    : nft.rarity.label === "Epic"
                    ? "#26215C"
                    : nft.rarity.label === "Rare"
                    ? "#042C53"
                    : "var(--color-text-secondary)",
              }}
            >
              {nft.rarity.label} rarity
            </span>
          </div>
        </div>

        <div>
          <p style={{ fontWeight: 500, fontSize: 16, margin: "0 0 14px" }}>{nft.name}</p>
          {[
            ["Token ID", `#${nft.id}`],
            ["Blockchain", nft.blockchain],
            ["Category", nft.category],
            ["Creator royalty", `${nft.royalty}%`],
            ["Gas paid", `${nft.fee} ${nft.symbol}`],
            ["Owner", wallet.address],
            ["Minted at", nft.mintedAt],
          ].map(([k, v]) => (
            <div
              key={k}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "7px 0",
                borderBottom: "0.5px solid var(--color-border-tertiary)",
                fontSize: 13,
              }}
            >
              <span style={{ color: "var(--color-text-secondary)" }}>{k}</span>
              <span style={{ fontWeight: 500 }}>{v}</span>
            </div>
          ))}
          <div style={{ marginTop: 12 }}>
            <p style={{ fontSize: 12, color: "var(--color-text-secondary)", margin: "0 0 4px" }}>
              Transaction hash
            </p>
            <p
              style={{
                fontSize: 11,
                color: "var(--color-text-tertiary)",
                fontFamily: "var(--font-mono)",
                margin: 0,
                wordBreak: "break-all",
              }}
            >
              {nft.txHash}
            </p>
          </div>
        </div>
      </div>

      {/* Collection */}
      {collection.length > 1 && (
        <div>
          <p style={{ fontWeight: 500, fontSize: 14, marginBottom: 12 }}>
            Your collection ({collection.length} NFTs)
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))", gap: 12 }}>
            {collection.map((c, i) => (
              <div
                key={i}
                style={{
                  background: "var(--color-background-primary)",
                  borderRadius: 12,
                  border: "0.5px solid var(--color-border-tertiary)",
                  overflow: "hidden",
                }}
              >
                <GenerativeArt seed={c.artSeed} size={130} />
                <div style={{ padding: "8px 10px" }}>
                  <p style={{ margin: 0, fontSize: 12, fontWeight: 500 }}>{c.name}</p>
                  <p style={{ margin: "2px 0 0", fontSize: 11, color: "var(--color-text-tertiary)" }}>
                    #{c.id} · {c.rarity.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
        <button onClick={onMintAnother} style={{ padding: "10px 20px" }}>
          Mint another NFT
        </button>
        <button
          style={{
            padding: "10px 20px",
            background: "var(--color-background-info)",
            color: "var(--color-text-info)",
            border: "0.5px solid var(--color-border-info)",
          }}
        >
          View on marketplace (simulated)
        </button>
      </div>

      {/* Wallet Stats */}
      <div
        style={{
          marginTop: 24,
          background: "var(--color-background-secondary)",
          borderRadius: "var(--border-radius-lg)",
          padding: "16px 20px",
          border: "0.5px solid var(--color-border-tertiary)",
        }}
      >
        <p style={{ fontWeight: 500, margin: "0 0 12px", fontSize: 14 }}>Wallet overview</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
          {[
            ["NFTs owned", collection.length],
            ["Balance", `${wallet.balance} ${blockchain.symbol}`],
            ["Gas spent", `${(collection.length * blockchain.fee).toFixed(6)} ${blockchain.symbol}`],
          ].map(([k, v]) => (
            <div
              key={k}
              style={{
                background: "var(--color-background-primary)",
                padding: "12px 14px",
                borderRadius: "var(--border-radius-md)",
                border: "0.5px solid var(--color-border-tertiary)",
              }}
            >
              <p style={{ margin: 0, fontSize: 12, color: "var(--color-text-secondary)" }}>{k}</p>
              <p style={{ margin: "4px 0 0", fontSize: 20, fontWeight: 500 }}>{v}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
