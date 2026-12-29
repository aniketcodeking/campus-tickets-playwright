// Your tests go in this file. Start each test name with the rule it checks, like "R2: ...".
// Copy the shape of tests/example.spec.js: go to the page, do what a user would do, then check the result.
const { test, expect } = require("@playwright/test");

test("R2: three Indie Night tickets cost $7.50 in service fees", async ({ page }) => {
  // 1. Open the events list.
  await page.goto("/");

  // 2. Choose Indie Night and enter three tickets.
  await page.getByRole("button", { name: "Buy: Indie Night at The Commons" }).click();
  await page.getByRole("spinbutton", { name: "Number of tickets" }).fill("3");

  // 3. Check the service fees at $2.50 per ticket.
  await expect(page.getByTestId("fees")).toHaveText("$7.50");
});

test("R1: seven Indie Night tickets exceed the order limit", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Buy: Indie Night at The Commons" }).click();
  await page.getByLabel("Number of tickets").fill("7");

  await expect(page.getByText("Choose between 1 and 6 tickets", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Checkout" })).toBeDisabled();
});

test("R3: applying STUDENT10 twice keeps the discount at 10%", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Buy: Indie Night at The Commons" }).click();
  await page.getByLabel("Number of tickets").fill("1");
  await page.getByLabel("Discount code").fill("STUDENT10");
  const apply = page.getByRole("button", { name: "Apply", exact: true });
  // One $18 ticket earns a $1.80 discount. The fee is excluded.
  const discount = page.getByText("−$1.80", { exact: true });
  await apply.click();
  await expect(discount).toBeVisible();

  await apply.click();
  await expect(page.getByText("Code already applied", { exact: true })).toBeVisible();
  await expect(discount).toBeVisible();
});

test("R5: Spring Fling is sold out and its Buy button is disabled", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Sold out", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Buy: Spring Fling Headliner" })).toBeDisabled();
});

test("R7: buying one Jazz ticket reduces the remaining seats from five to four", async ({ page }) => {
  await page.goto("/");
  const buyJazz = page.getByRole("button", { name: "Buy: Campus Jazz Ensemble" });
  await expect(page.getByText("5 seats left", { exact: true })).toBeVisible();
  await buyJazz.click();
  await page.getByLabel("Number of tickets").fill("1");
  await page.getByLabel("Email").fill("buyer@example.com");
  await page.getByRole("button", { name: "Checkout" }).click();

  await expect(page.getByTestId("order-number")).toHaveText(/^TIX-/);
  await expect(page.getByText("Event: Campus Jazz Ensemble", { exact: true })).toBeVisible();
  await expect(page.getByText("Tickets: 1", { exact: true })).toBeVisible();
  await expect(page.getByText("Paid: $14.50", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Back to events" }).click();
  await expect(buyJazz).toBeVisible();
  await expect(page.getByText("4 seats left", { exact: true })).toBeVisible();
});

