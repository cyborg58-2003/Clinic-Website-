export interface BadgeStyle {
  bg: string;
  color: string;
  border: string;
  darkBg: string;
  darkColor: string;
  darkBorder: string;
}

export function getTypeTagStyle(tag?: string): BadgeStyle {
  const upper = (tag || "").toUpperCase();

  if (upper.includes("NON-SURGICAL") || upper.includes("NON SURGICAL")) {
    return {
      bg: "#ECFDF5",
      color: "#059669",
      border: "1px solid #A7F3D0",
      darkBg: "#10B981",
      darkColor: "#FFFFFF",
      darkBorder: "1px solid #34D399",
    };
  }

  if (upper.includes("SURGICAL")) {
    return {
      bg: "#FEF2F2",
      color: "#DC2626",
      border: "1px solid #FCA5A5",
      darkBg: "#DC2626",
      darkColor: "#FFFFFF",
      darkBorder: "1px solid #EF4444",
    };
  }

  if (upper.includes("MINIMALLY INVASIVE") || upper.includes("INVASIVE")) {
    return {
      bg: "#FFFBEB",
      color: "#D97706",
      border: "1px solid #FDE68A",
      darkBg: "#D97706",
      darkColor: "#FFFFFF",
      darkBorder: "1px solid #F59E0B",
    };
  }

  if (upper.includes("ADVANCED TECH") || upper.includes("ADVANCED")) {
    return {
      bg: "#F0F9FF",
      color: "#0284C7",
      border: "1px solid #BAE6FD",
      darkBg: "#0284C7",
      darkColor: "#FFFFFF",
      darkBorder: "1px solid #38BDF8",
    };
  }

  if (upper.includes("DERMATOLOGY") || upper.includes("CLINICAL")) {
    return {
      bg: "#F5F3FF",
      color: "#7C3AED",
      border: "1px solid #DDD6FE",
      darkBg: "#7C3AED",
      darkColor: "#FFFFFF",
      darkBorder: "1px solid #A78BFA",
    };
  }

  if (upper.includes("SPECIALIST") || upper.includes("EXPERT")) {
    return {
      bg: "#EEF2FF",
      color: "#4F46E5",
      border: "1px solid #C7D2FE",
      darkBg: "#4F46E5",
      darkColor: "#FFFFFF",
      darkBorder: "1px solid #818CF8",
    };
  }

  // Default Gold style
  return {
    bg: "rgba(201,168,76,0.12)",
    color: "#B49339",
    border: "1px solid rgba(201,168,76,0.35)",
    darkBg: "#C9A84C",
    darkColor: "#FFFFFF",
    darkBorder: "1px solid rgba(255, 255, 255, 0.45)",
  };
}
