import { STEPS } from "../constants";

export default function StepIndicator({ currentStep }) {
  return (
    <div style={{ display: "flex", alignItems: "center", marginBottom: 28, gap: 0 }}>
      {STEPS.map((s, i) => (
        <div key={s} style={{ display: "flex", alignItems: "center", flex: i < STEPS.length - 1 ? 1 : "none" }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
              fontWeight: 500,
              flexShrink: 0,
              background: i < currentStep ? "#3B6D11" : i === currentStep ? "var(--color-background-info)" : "var(--color-background-secondary)",
              color: i < currentStep ? "#EAF3DE" : i === currentStep ? "var(--color-text-info)" : "var(--color-text-tertiary)",
              border: i === currentStep ? "1.5px solid var(--color-border-info)" : "0.5px solid var(--color-border-tertiary)",
            }}
          >
            {i < currentStep ? "✓" : i + 1}
          </div>
          <span
            style={{
              fontSize: 12,
              marginLeft: 6,
              color: i <= currentStep ? "var(--color-text-primary)" : "var(--color-text-tertiary)",
              fontWeight: i === currentStep ? 500 : 400,
              marginRight: 4,
            }}
          >
            {s}
          </span>
          {i < STEPS.length - 1 && (
            <div
              style={{
                flex: 1,
                height: 1,
                background: i < currentStep ? "#3B6D11" : "var(--color-border-tertiary)",
                margin: "0 8px",
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
