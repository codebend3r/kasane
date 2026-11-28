import { create } from "zustand";

export const MENU_LINKS: readonly {
  href: "/mapped" | "/my-shows" | "/settings";
  label: string;
  hint: string;
}[] = [
  {
    href: "/mapped",
    label: "All mapped",
    hint: "Every series with an episode ↔ chapter map",
  },
  { href: "/my-shows", label: "My shows", hint: "What you're tracking" },
  { href: "/settings", label: "Settings", hint: "Preferences and account" },
];

type State = {
  open: boolean;
  // True while the drawer is on screen at all, which outlasts `open` by the
  // closing slide. The drawer mounts on this, so it can animate out.
  present: boolean;
  openMenu: () => void;
  close: () => void;
  // Called when the closing slide ends. A drawer reopened mid-slide stays.
  settle: () => void;
};

// Deliberately not persisted — the drawer should never be open on launch.
export const useSideMenu = create<State>()((set) => ({
  open: false,
  present: false,
  openMenu: () => set({ open: true, present: true }),
  close: () => set({ open: false }),
  settle: () => set((s) => ({ present: s.open })),
}));
