import { RARITIES } from "./constants";

export function getRarity() {
  const r = Math.random() * 100;
  let cum = 0;
  for (const rr of RARITIES) {
    cum += rr.prob;
    if (r < cum) return rr;
  }
  return RARITIES[0];
}

export function generateWalletAddress() {
  return "0x" + Array.from({ length: 40 }, () =>
    "0123456789abcdef"[Math.floor(Math.random() * 16)]).join("");
}

export function generateTransactionHash() {
  return "0x" + Array.from({ length: 64 }, () => 
    "0123456789abcdef"[Math.floor(Math.random() * 16)]).join("");
}

export function generateTokenId() {
  return Math.floor(Math.random() * 9000) + 1000;
}

export function calculateUSDCost(fee, symbol, ethPrice = 3240) {
  const rates = {
    ETH: ethPrice,
    SOL: 180,
    MATIC: 0.85,
  };
  return (fee * (rates[symbol] || 0)).toFixed(4);
}

export const baseStyles = {
  container: {
    fontFamily: "var(--font-sans)",
    color: "var(--color-text-primary)",
    maxWidth: 760,
    margin: "0 auto",
    padding: "1rem",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
    flexWrap: "wrap",
    gap: 12,
  },
  button: {
    padding: "10px 24px",
    fontWeight: 500,
    cursor: "pointer",
    border: "none",
    borderRadius: "var(--border-radius-md)",
  },
};
