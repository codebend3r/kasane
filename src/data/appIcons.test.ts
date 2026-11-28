import { describe, expect, it } from "bun:test";
import { isRecord } from "@/data/guards";
import { APP_ICONS, appIconFromNative, DEFAULT_APP_ICON } from "./appIcons";

const PLUGIN = "expo-alternate-app-icons";

/** The alternate icon names `app.json` registers with the native projects. */
const registeredNames = async (): Promise<unknown[]> => {
  const config: unknown = await Bun.file("app.json").json();
  const plugins: unknown =
    isRecord(config) && isRecord(config.expo) ? config.expo.plugins : [];
  const entry = (Array.isArray(plugins) ? plugins : []).find(
    (plugin) => Array.isArray(plugin) && plugin[0] === PLUGIN,
  );
  const icons: unknown = Array.isArray(entry) ? entry[1] : [];
  return (Array.isArray(icons) ? icons : []).map((icon: unknown) =>
    isRecord(icon) ? icon.name : undefined,
  );
};

describe("APP_ICONS", () => {
  it("gives the default icon the primary slot and no other", () => {
    expect(APP_ICONS.filter((icon) => icon.nativeName === null)).toEqual([
      DEFAULT_APP_ICON,
    ]);
  });

  it("identifies and labels every icon distinctly", () => {
    expect(new Set(APP_ICONS.map((icon) => icon.id)).size).toBe(
      APP_ICONS.length,
    );
    expect(new Set(APP_ICONS.map((icon) => icon.label)).size).toBe(
      APP_ICONS.length,
    );
  });

  it("names exactly the alternates app.json registers", async () => {
    const alternates = APP_ICONS.flatMap((icon) => icon.nativeName ?? []);
    expect(await registeredNames()).toEqual(alternates);
  });
});

describe("appIconFromNative", () => {
  it("reads the primary icon as the default", () => {
    expect(appIconFromNative(null)).toBe(DEFAULT_APP_ICON);
  });

  it("round-trips every icon", () => {
    APP_ICONS.forEach((icon) => {
      expect(appIconFromNative(icon.nativeName)).toBe(icon);
    });
  });

  it("falls back to the default for a name it does not know", () => {
    expect(appIconFromNative("Retired")).toBe(DEFAULT_APP_ICON);
  });
});
