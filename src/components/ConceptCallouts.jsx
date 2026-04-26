import { CONCEPTS } from "../constants";

export default function ConceptCallouts() {
  return (
    <div style={{ marginTop: 32, borderTop: "0.5px solid var(--color-border-tertiary)", paddingTop: 20 }}>
      <p style={{ fontSize: 12, color: "var(--color-text-tertiary)", marginBottom: 12 }}>
        Key concepts demonstrated
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {CONCEPTS.map((c) => (
          <span
            key={c}
            style={{
              fontSize: 12,
              padding: "4px 10px",
              borderRadius: "var(--border-radius-md)",
              background: "var(--color-background-secondary)",
              border: "0.5px solid var(--color-border-tertiary)",
              color: "var(--color-text-secondary)",
            }}
          >
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}
