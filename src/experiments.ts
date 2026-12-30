// All examples run locally with fictional data.
export const claims = [
  { field: "Dates", draft: "6–28 June", source: "6–28 June" },
  { field: "Hours", draft: "10 am – 8 pm", source: "10 am – 6 pm" },
  { field: "Admission", draft: "Free entry", source: "Free entry" },
] as const;

export function reviewDraft(revised: readonly string[]) {
  return claims.map(({ field, draft, source }) => {
    const text = revised.includes(field) ? source : draft;
    return { field, text, source, mismatch: text !== source };
  });
}

export type Role = "Owner" | "Editor" | "Viewer";
export type Member = { name: string; role: Role };
export const team: Member[] = [
  { name: "Noor Ellis", role: "Owner" },
  { name: "Sam Park", role: "Viewer" },
  { name: "Ada Gray", role: "Editor" },
  { name: "Luca Hale", role: "Viewer" },
];

// Use the same plan for preview and application. A selected owner is still protected.
export function planAccess(members: Member[], selection: string[], target: Exclude<Role, "Owner">) {
  const changes = members.filter(m => selection.includes(m.name) && m.role !== "Owner" && m.role !== target);
  return { changes, next: members.map(m => changes.includes(m) ? { ...m, role: target } : m) };
}

// WCAG 2.2 relative luminance for opaque six-digit sRGB colors.
export function luminance(hex: string) {
  if (!/^#[\da-f]{6}$/i.test(hex)) throw new Error("Expected a six-digit hex color");
  const [r, g, b] = [1, 3, 5].map(i => {
    const channel = parseInt(hex.slice(i, i + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return r * 0.2126 + g * 0.7152 + b * 0.0722;
}

export function contrast(bg: string, fg: string) {
  const a = luminance(bg), b = luminance(fg);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

export function bestInk(bg: string) {
  return contrast(bg, "#000000") > contrast(bg, "#ffffff") ? "#000000" : "#ffffff";
}

export const rows = ["A", "B", "C", "D", "E"];
export const blocks = [[1, 2, 3], [4, 5, 6]];
export const taken = new Set(["A1", "A6", "B2", "B3", "B5", "C4", "D1", "D5", "D6", "E3"]);
export const seatPrice = (id: string) => id.startsWith("E") ? 16 : 12;

// Search out from the middle. Never bridge an aisle or a row boundary.
export function together(count: number, unavailable: ReadonlySet<string> = taken) {
  for (const row of ["C", "B", "D", "A", "E"]) {
    for (const block of blocks) {
      for (let i = 0; i <= block.length - count; i++) {
        const seats = block.slice(i, i + count).map(n => row + n);
        if (seats.every(id => !unavailable.has(id))) return seats;
      }
    }
  }
  return [];
}
