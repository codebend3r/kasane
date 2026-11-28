import {
  getAppIconName,
  setAlternateAppIcon,
  supportsAlternateIcons,
} from "expo-alternate-app-icons";
import { create } from "zustand";
import {
  appIconFromNative,
  DEFAULT_APP_ICON,
  type AppIcon,
  type AppIconId,
} from "@/data/appIcons";

/** False on web and desktop, where there is no home-screen icon to swap. */
export const canChangeAppIcon = supportsAlternateIcons;

type State = {
  iconId: AppIconId;
  setIcon: (icon: AppIcon) => Promise<void>;
};

// Deliberately not persisted: the OS remembers the active icon, so it is read
// back at launch. The module throws when asked on an unsupported platform,
// which is why the read is gated rather than attempted.
export const useAppIcon = create<State>()((set) => ({
  iconId: (canChangeAppIcon
    ? appIconFromNative(getAppIconName())
    : DEFAULT_APP_ICON
  ).id,
  setIcon: async ({ id, nativeName }) => {
    await setAlternateAppIcon(nativeName);
    set({ iconId: id });
  },
}));
