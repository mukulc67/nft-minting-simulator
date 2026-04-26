export const CATEGORIES = ["Digital Art", "Gaming Asset", "Music", "Sports Moment", "Collectible"];

export const BLOCKCHAINS = [
  { name: "Ethereum", symbol: "ETH", fee: 0.008, energy: "Low (PoS)", color: "#627EEA" },
  { name: "Polygon", symbol: "MATIC", fee: 0.0002, energy: "Very Low", color: "#8247E5" },
  { name: "Solana", symbol: "SOL", fee: 0.00025, energy: "Very Low", color: "#9945FF" },
];

export const RARITIES = [
  { label: "Common", color: "#888780", prob: 60 },
  { label: "Uncommon", color: "#3B6D11", prob: 25 },
  { label: "Rare", color: "#185FA5", prob: 10 },
  { label: "Epic", color: "#534AB7", prob: 4 },
  { label: "Legendary", color: "#BA7517", prob: 1 },
];

export const STEPS = ["Create", "Preview", "Configure", "Mint", "Wallet"];

export const ART_PALETTES = [
  ["#627EEA","#A78BFA","#34D399"],
  ["#F472B6","#FB923C","#FBBF24"],
  ["#22D3EE","#6EE7B7","#818CF8"],
  ["#F87171","#FB923C","#A3E635"],
  ["#C084FC","#67E8F9","#FDE68A"],
];

export const ETH_PRICE = 3240;

export const CONCEPTS = [
  "Blockchain ownership", "Smart contract royalties", "Gas fees", "Token ID", 
  "Wallet address", "IPFS metadata", "Rarity attributes", "ERC-721 standard", 
  "Proof of ownership"
];

export const PROGRESS_STEPS = [
  { label: "Uploading metadata", done: 30 },
  { label: "Writing to blockchain", done: 60 },
  { label: "Confirming transaction", done: 85 },
  { label: "NFT minted!", done: 100 },
];
