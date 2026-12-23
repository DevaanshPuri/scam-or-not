import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { bank } from "./bank.ts";
assert.equal(bank.length, 60);
const b = await chromium.launch({ channel: "chrome" });
try {
  const p = await b.newPage({ viewport: { width: 1366, height: 850 } });
  p.setDefaultTimeout(4000);
  p.on("pageerror", console.error);
  await p.goto("http://localhost:5190");
  const click = async (s) =>
    p
      .locator(s)
      .first()
      .evaluate((el) => el.click());
  const state = () => p.evaluate(() => JSON.parse(localStorage["son1-game"]));
  await p.waitForSelector(".play");
  await p.waitForTimeout(650);
  await p.screenshot({ path: "home.png" });
  await click(".help");
  await click("dialog .primary");
  await click(".play");
  for (let d = 0; d < 3; d++) {
    if (d === 1) await p.setViewportSize({ width: 375, height: 812 });
    await p.locator(".option").nth(d).click();
    const { pairs } = await state();
    assert.equal(new Set(pairs.flat()).size, 20);
    for (let i = 0; i < 10; i++) {
      if (i === 4) {
        await p.reload();
        await click(".play");
      }
      if (i === 0 && d === 1) {
        await p.waitForTimeout(500);
        await p.screenshot({ path: "mobile.png" });
      }
      const index = pairs[i].findIndex(
        (id) => bank[id].scam === (i !== 1 || d === 0),
      );
      if (d) await p.locator(".mobilepick button").nth(index).click();
      else await p.locator(".overlay").nth(index).click();
      await p.waitForSelector(".bad");
      assert.equal(await p.locator(".annotation").count(), 6);
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      await p.getByRole("button", { name: i === 9 ? "See results" : "Next Round" }).click();
    }
    assert(
      (await p.locator(".results").innerText()).includes(d ? "90%" : "100%"),
    );
    if (d) {
      await click(".mistakes button");
      await p.getByRole("button", { name: "Back to results" }).click();
    }
    await click(".results .primary");
  }
  await click(".timer");
  await click(".option");
  await p.evaluate(() => {
    let g = JSON.parse(localStorage["son1-game"]);
    g.seconds = 1;
    localStorage["son1-game"] = JSON.stringify(g);
  });
  await p.reload();
  await click(".play");
  await p.waitForSelector(".feedback");
  assert.equal((await state()).answers[0], -1);
  assert.equal(await p.evaluate(() => localStorage["son1-best"]), "2125");
  console.log("All checks passed");
} finally {
  await b.close();
}
