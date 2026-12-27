export type ReturnState = {
  path: string;
  scrollY: number;
  carouselIndex: number;
  slug: string;
  ts: number;
};

const KEY = "portfolio-return-state";
const PENDING = "portfolio-restore-pending";

export function saveReturnState(state: Omit<ReturnState, "ts">) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ ...state, ts: Date.now() }));
  } catch {}
}

export function readReturnState(): ReturnState | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ReturnState;
    if (!parsed.path || typeof parsed.scrollY !== "number") return null;
    return parsed;
  } catch {
    return null;
  }
}

export function markRestorePending() {
  try {
    sessionStorage.setItem(PENDING, "1");
  } catch {}
}

export function consumeRestorePending(): boolean {
  try {
    const pending = sessionStorage.getItem(PENDING) === "1";
    if (pending) sessionStorage.removeItem(PENDING);
    return pending;
  } catch {
    return false;
  }
}
