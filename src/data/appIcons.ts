/**
 * The home-screen icons a user can pick between on iOS and Android, in the
 * order the picker shows them. `nativeName` is what the OS knows the icon by:
 * `null` is the icon the app ships with, and every other value must match the
 * `name` of an `expo-alternate-app-icons` entry in `app.json`.
 */
export const APP_ICONS = [
  { id: "layered", label: "Layered", nativeName: null },
  { id: "split", label: "Split", nativeName: "Split" },
  { id: "light", label: "Light", nativeName: "Light" },
] as const;

export type AppIcon = (typeof APP_ICONS)[number];
export type AppIconId = AppIcon["id"];

export const [DEFAULT_APP_ICON] = APP_ICONS;

/**
 * Maps what the OS reports as the active icon back to an entry. An unknown
 * name, such as an alternate a later build removed, falls back to the default.
 */
export const appIconFromNative = (name: string | null): AppIcon =>
  APP_ICONS.find((icon) => icon.nativeName === name) ?? DEFAULT_APP_ICON;
