import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const breakpoints = {
  mobile: { width: 320, height: 760 },
  tablet: { width: 768, height: 1024 },
  desktop: { width: 1440, height: 1000 },
} as const;

test.describe("MG Laboratories", () => {
  for (const [name, viewport] of Object.entries(breakpoints)) {
    test(`homepage renders correctly (${name})`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.goto("/");

      await expect(page).toHaveTitle(/MG Laboratories/);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

      const primaryNav = page.getByLabel("Primary");
      await expect(primaryNav).toBeVisible();

      await expect(page.getByText("Mother & Child")).toBeVisible();
    });
  }

  test("navigation reaches the products page", async ({ page }) => {
    await page.goto("/");
    await page.getByLabel("Primary").getByRole("link", { name: "Products" }).click();
    await expect(page).toHaveURL(/\/products\/?$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/pharmaceutical products/i);
    const productLinks = page.locator("a.product-card");
    expect(await productLinks.count()).toBeGreaterThan(0);
  });

  test("product detail page loads", async ({ page }) => {
    await page.goto("/products/");
    await page.locator("a.product-card").first().click();
    await expect(page).toHaveURL(/\/products\/[^/]+\/$/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByText("Composition")).toBeVisible();
  });

  test("contact page shows the enquiry form", async ({ page }) => {
    await page.goto("/contact/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/talk/i);
    await expect(page.getByLabel("Contact form")).toBeVisible();
    await expect(page.getByLabel("Name", { exact: false })).toBeVisible();
  });

  test("breadcrumbs are present on interior pages", async ({ page }) => {
    await page.goto("/about/");
    await expect(page.getByLabel("Breadcrumb")).toBeVisible();
  });

  test("homepage passes accessibility checks", async ({ page }) => {
    await page.goto("/");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
});
