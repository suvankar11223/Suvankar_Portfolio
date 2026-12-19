import { expect, test } from "@playwright/test";

test.describe("Portfolio Upgrade Verification", () => {
  test("renders 3D Intelligence Core, Koyoki/Staywise/MHP case studies, timeline, 3D stack, and contact form", async ({
    browser,
  }) => {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/", { waitUntil: "networkidle" });

    // Build timeline & Koyoki Kombat project replacement present (no Stockzi)
    await expect(page.getByText(/First and last commits read from each repository/i)).toBeVisible();
    await expect(page.getByRole("heading", { name: "Koyoki Kombat" })).toBeVisible();
    await expect(page.getByText(/Stockzi/i)).toHaveCount(0);

    // Confirm all project images load cleanly
    const brokenImgs = await page.evaluate(() =>
      Array.from(document.querySelectorAll("img"))
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute("src"))
    );
    expect(brokenImgs).toEqual([]);

    // 3D Toroidal Lattice activates autonomously after load + 1.2s with static label & no shape buttons
    await page.waitForSelector('figure[data-live="true"]', { timeout: 6000 });
    await expect(page.getByText("FIG. 001 / INTELLIGENCE CORE")).toBeVisible();
    await expect(page.getByRole("group", { name: /Intelligence Core shape selector/i })).toHaveCount(0);

    // Confirm autonomous visual motion without hover or pointer interaction
    const canvasBox = await page.locator('figure[data-live="true"] canvas').boundingBox();
    expect(canvasBox?.width ?? 0).toBeGreaterThan(100);
    const frameA = await page.locator('figure[data-live="true"] canvas').screenshot();
    await page.waitForTimeout(1800);
    const frameB = await page.locator('figure[data-live="true"] canvas').screenshot();
    expect(Buffer.compare(frameA, frameB)).not.toBe(0);

    // CSS-3D Technical Expertise explorer
    await expect(page.getByRole("heading", { name: "Four layers, one system." })).toBeVisible();
    const tabL1 = page.getByRole("tab", { name: /AI & ML/i });
    await tabL1.focus();
    await page.keyboard.press("ArrowUp");
    const tabL2 = page.getByRole("tab", { name: /Backend/i });
    await expect(tabL2).toHaveAttribute("aria-selected", "true");

    // Contact form validation & focus-first-invalid + honest mailto label
    const submitBtn = page.getByRole("button", { name: "Open in my email app" });
    await expect(submitBtn).toBeVisible();
    await submitBtn.click();
    await expect(page.locator("#contact-name")).toBeFocused();
    await expect(page.getByText("Please enter your name.")).toBeVisible();

    expect(errors).toEqual([]);
    await ctx.close();
  });

  test("checks zero horizontal overflow at 320, 390, and 768 in a non-mobile context", async ({
    browser,
  }) => {
    for (const width of [320, 390, 768]) {
      const ctx = await browser.newContext({ viewport: { width, height: 844 } });
      const page = await ctx.newPage();
      await page.goto("/");
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(overflow, `Overflow at width ${width}`).toBe(false);
      await ctx.close();
    }
  });

  test("handles no-WebGL fallback without shape buttons", async ({ browser }) => {
    const ctx = await browser.newContext();
    await ctx.addInitScript(() => {
      HTMLCanvasElement.prototype.getContext = () => null;
    });
    const page = await ctx.newPage();
    await page.goto("/");
    await page.waitForTimeout(1600);
    await expect(page.locator('figure[data-live="true"]')).toHaveCount(0);
    await expect(page.getByRole("group", { name: /Intelligence Core shape selector/i })).toHaveCount(0);
    await ctx.close();
  });

  test("respects prefers-reduced-motion with gentler autonomous animation", async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto("/");
    await page.waitForSelector('figure[data-live="true"]', { timeout: 6000 });
    await expect(page.getByText("FIG. 001 / INTELLIGENCE CORE")).toBeVisible();
    const frameA = await page.locator('figure[data-live="true"] canvas').screenshot();
    await page.waitForTimeout(1800);
    const frameB = await page.locator('figure[data-live="true"] canvas').screenshot();
    expect(Buffer.compare(frameA, frameB)).not.toBe(0);
    await ctx.close();
  });

  test("works with JavaScript disabled and serves /resume.pdf", async ({ browser, request }) => {
    const res = await request.get("/resume.pdf");
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("application/pdf");

    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "I build software that thinks." })).toBeVisible();
    await page.getByRole("link", { name: /View case study/i }).first().click();
    await expect(page).toHaveURL(/\/work\/staywise/);
    await page.goto("/work/koyoki");
    await expect(page.getByRole("heading", { name: "Koyoki Kombat" })).toBeVisible();
    await expect(page.getByText("48 unit + 6 E2E")).toBeVisible();
    await ctx.close();
  });
});
