import { chromium, devices, webkit } from "playwright-core";
import assert from "node:assert/strict";

const url = process.env.TEST_URL ?? "http://localhost:5190";
const engines = [
  { name: "Android Chrome", engine: chromium, device: "Pixel 7", options: { channel: "chrome" } },
  { name: "iPhone WebKit", engine: webkit, device: "iPhone 13", options: {} },
];

for (const { name, engine, device, options } of engines) {
  const browser = await engine.launch(options);
  try {
    const page = await browser.newPage({ ...devices[device] });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(url);
    await page.getByRole("button", { name: "Play Game" }).tap();
    await page.getByRole("button", { name: /Medium/ }).tap();

    const actionBar = page.locator(".mobilepick");
    const initialBar = await actionBar.elementHandle();
    for (let round = 0; round < 10; round++) {
      await page.waitForFunction(() => window.scrollY < 2);
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

      // Test both answer controls with real touchscreen events.
      if (round % 2) {
        await page.getByRole("button", { name: "Choose Email B as the scam" }).tap();
      } else {
        await page.getByRole("button", { name: "Choose A", exact: true }).tap();
      }

      await page.locator(".feedback").waitFor({ state: "visible" });
      await page.waitForFunction(() => window.scrollY < 2);
      assert.equal(await page.locator(".annotation").count(), 6);
      assert.equal(
        await actionBar.evaluate((el, original) => el === original, initialBar),
        true,
        "The mobile action bar should remain mounted through answer reveal",
      );
      assert.equal(
        await page.evaluate(() => {
          const rect = document.querySelector(".feedback").getBoundingClientRect();
          return rect.top >= 0 && rect.top < window.innerHeight;
        }),
        true,
        "Answer feedback must be visible after a mobile selection",
      );

      // Next Round must remain usable even at the bottom of a long explanation.
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      const next = actionBar.getByRole("button", {
        name: round === 9 ? "See results" : "Next Round",
      });
      await next.tap();
    }
    await page.locator(".results").waitFor({ state: "visible" });
    assert.equal(errors.length, 0, errors.join("\n"));
    const saved = await page.evaluate(() => JSON.parse(localStorage["son1-game"]));
    assert.equal(saved.round, 10);
    assert.equal(saved.answers.length, 10);
    console.log(`${name}: all ten rounds completed using touch, without refreshing.`);
  } finally {
    await browser.close();
  }
}
