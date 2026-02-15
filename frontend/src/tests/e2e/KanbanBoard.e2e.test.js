import { test, expect } from "@playwright/test";

test("create task", async ({ page }) => {
  await page.goto("http://localhost:5173");

  await page.fill("input[placeholder='Task title']", "Test Task");
  await page.click("text=Add Task");

  await expect(page.locator("text=Test Task")).toBeVisible();
});
