import { beforeEach, describe, expect, it, mock } from "bun:test";
import { APP_ICONS } from "@/data/appIcons";

const setAlternateAppIcon = mock((name: string | null) =>
  Promise.resolve(name),
);

// The real module is native-only. It reports "Split" as the icon the OS
// currently shows, so the store's launch read has something to map.
mock.module("expo-alternate-app-icons", () => ({
  supportsAlternateIcons: true,
  getAppIconName: () => "Split",
  setAlternateAppIcon,
}));

const { canChangeAppIcon, useAppIcon } = await import("./appIcon");

const [layered, split, light] = APP_ICONS;

beforeEach(() => {
  useAppIcon.setState({ iconId: split.id });
});

describe("canChangeAppIcon", () => {
  it("mirrors what the platform supports", () => {
    expect(canChangeAppIcon).toBe(true);
  });
});

describe("useAppIcon", () => {
  it("starts from the icon the OS reports", () => {
    expect(useAppIcon.getInitialState().iconId).toBe(split.id);
  });

  it("asks the OS for an alternate by its native name", async () => {
    await useAppIcon.getState().setIcon(light);
    expect(setAlternateAppIcon).toHaveBeenCalledWith(light.nativeName);
    expect(useAppIcon.getState().iconId).toBe(light.id);
  });

  it("resets to the primary icon with null", async () => {
    await useAppIcon.getState().setIcon(layered);
    expect(setAlternateAppIcon).toHaveBeenCalledWith(null);
    expect(useAppIcon.getState().iconId).toBe(layered.id);
  });

  it("keeps the current icon when the OS refuses the change", async () => {
    setAlternateAppIcon.mockRejectedValueOnce(new Error("denied"));
    await expect(useAppIcon.getState().setIcon(light)).rejects.toThrow(
      "denied",
    );
    expect(useAppIcon.getState().iconId).toBe(split.id);
  });
});
