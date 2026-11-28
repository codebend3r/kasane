import { beforeEach, describe, expect, it } from "bun:test";
import { MENU_LINKS, useSideMenu } from "./sideMenu";

beforeEach(() => {
  useSideMenu.setState({ open: false, present: false });
});

describe("useSideMenu", () => {
  it("starts closed and off screen", () => {
    expect(useSideMenu.getState().open).toBe(false);
    expect(useSideMenu.getState().present).toBe(false);
  });

  it("is on screen as soon as it opens", () => {
    useSideMenu.getState().openMenu();
    expect(useSideMenu.getState().present).toBe(true);
  });

  it("stays on screen after closing until the slide settles", () => {
    useSideMenu.getState().openMenu();
    useSideMenu.getState().close();
    expect(useSideMenu.getState().present).toBe(true);
    useSideMenu.getState().settle();
    expect(useSideMenu.getState().present).toBe(false);
  });

  it("stays on screen when reopened before the slide settles", () => {
    useSideMenu.getState().openMenu();
    useSideMenu.getState().close();
    useSideMenu.getState().openMenu();
    useSideMenu.getState().settle();
    expect(useSideMenu.getState().present).toBe(true);
  });

  it("opens and closes", () => {
    useSideMenu.getState().openMenu();
    expect(useSideMenu.getState().open).toBe(true);
    useSideMenu.getState().close();
    expect(useSideMenu.getState().open).toBe(false);
  });
});

describe("MENU_LINKS", () => {
  it("points every entry at a distinct route", () => {
    const hrefs = MENU_LINKS.map((l) => l.href);
    expect(new Set(hrefs).size).toBe(hrefs.length);
  });
});
