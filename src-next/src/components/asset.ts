export const asset = (p: string) => `${process.env.NEXT_PUBLIC_BASE ?? ""}${p}`;
export const mins = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
