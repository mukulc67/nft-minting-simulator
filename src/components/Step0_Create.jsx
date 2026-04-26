import GenerativeArt from "./GenerativeArt";
import { CATEGORIES } from "../constants";

export default function Step0_Create({
  form,
  artSeed,
  errors,
  onFormChange,
  onArtSeedChange,
  onNext,
}) {
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <div>
          {/* NFT Name */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 13, color: "var(--color-text-secondary)", display: "block", marginBottom: 6 }}>NFT name *</label>
            <input
              value={form.name}
              onChange={(e) => onFormChange({ ...form, name: e.target.value })}
              placeholder="e.g. Cosmic Dreamer #001"
              style={{ width: "100%", boxSizing: "border-box", borderColor: errors.name ? "var(--color-border-danger)" : undefined }}
            />
            {errors.name && <p style={{ fontSize: 12, color: "var(--color-text-danger)", margin: "4px 0 0" }}>{errors.name}</p>}
          </div>

          {/* Description */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 13, color: "var(--color-text-secondary)", display: "block", marginBottom: 6 }}>Description *</label>
            <textarea
              value={form.desc}
              onChange={(e) => onFormChange({ ...form, desc: e.target.value })}
              placeholder="Describe your NFT — its story, inspiration, or uniqueness..."
              rows={4}
              style={{ width: "100%", boxSizing: "border-box", resize: "vertical", borderColor: errors.desc ? "var(--color-border-danger)" : undefined }}
            />
            {errors.desc && <p style={{ fontSize: 12, color: "var(--color-text-danger)", margin: "4px 0 0" }}>{errors.desc}</p>}
          </div>

          {/* Category */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 13, color: "var(--color-text-secondary)", display: "block", marginBottom: 6 }}>Category</label>
            <select
              value={form.category}
              onChange={(e) => onFormChange({ ...form, category: e.target.value })}
              style={{ width: "100%", boxSizing: "border-box" }}
            >
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Royalty */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 13, color: "var(--color-text-secondary)", display: "block", marginBottom: 6 }}>
              Creator royalty: <strong>{form.royalty}%</strong>
              <span style={{ fontWeight: 400, marginLeft: 8, fontSize: 12 }}>(earned on every future resale)</span>
            </label>
            <input
              type="range"
              min={0}
              max={25}
              step={1}
              value={form.royalty}
              onChange={(e) => onFormChange({ ...form, royalty: +e.target.value })}
              style={{ width: "100%" }}
            />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--color-text-tertiary)" }}>
              <span>0%</span><span>25%</span>
            </div>
          </div>
        </div>

        {/* Art Preview */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
          <p style={{ fontSize: 13, color: "var(--color-text-secondary)", margin: 0, alignSelf: "flex-start" }}>
            Generative artwork preview
          </p>
          <div style={{ background: "var(--color-background-secondary)", borderRadius: 16, padding: 16, border: "0.5px solid var(--color-border-tertiary)" }}>
            <GenerativeArt seed={artSeed} size={180} />
          </div>
          <button
            onClick={() => onArtSeedChange(Math.floor(Math.random() * 9999))}
            style={{ fontSize: 13, padding: "6px 16px" }}
          >
            Generate new art ↻
          </button>
          <p style={{ fontSize: 11, color: "var(--color-text-tertiary)", textAlign: "center", margin: 0 }}>
            Each artwork is algorithmically unique — no two NFTs will look the same
          </p>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
        <button onClick={onNext} style={{ padding: "10px 24px", fontWeight: 500 }}>
          Next: Preview →
        </button>
      </div>
    </div>
  );
}
