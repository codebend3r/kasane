import { expect, test, type Page } from "@playwright/test";

/**
 * The navigation drawer, end to end against the real export. Everything is
 * found by accessible name, so a lost `accessibilityLabel` fails here too.
 */

const openMenu = async (page: Page): Promise<void> => {
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByText("Menu", { exact: true })).toBeVisible();
};

test.describe("side menu", () => {
  test("opens from the header and lists every destination", async ({
    page,
  }) => {
    await openMenu(page);
    await expect(page.getByRole("link", { name: "All mapped" })).toBeVisible();
    await expect(page.getByRole("link", { name: "My shows" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Settings" })).toBeVisible();
  });

  test("closes from its close button", async ({ page }) => {
    await openMenu(page);
    await page.getByRole("button", { name: "Close menu" }).last().click();
    await expect(page.getByText("Menu", { exact: true })).toBeHidden();
  });

  test("closes when the scrim is pressed", async ({ page }) => {
    await openMenu(page);
    await page
      .getByRole("button", { name: "Close menu" })
      .first()
      .click({
        // The drawer covers the scrim's left edge, so press well to its right.
        position: { x: 600, y: 300 },
      });
    await expect(page.getByText("Menu", { exact: true })).toBeHidden();
  });

  test("navigates to a destination and closes", async ({ page }) => {
    await openMenu(page);
    await page.getByRole("link", { name: "Settings" }).click();
    await expect(page).toHaveURL(/\/settings$/);
    await expect(page.getByText("Menu", { exact: true })).toBeHidden();
  });
});
