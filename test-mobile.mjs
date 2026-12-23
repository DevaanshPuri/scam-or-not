import { chromium, devices, webkit } from "playwright-core";
import assert from "node:assert/strict";

const url = process.env.TEST_URL ?? "http://localhost:5190";
const engines = [
  { name: "Android Chrome", engine: chromium, device: "Pixel 7", options: { channel: "chrome" } },
  { name: "iPhone WebKit", engine: webkit, device: "iPhone 13", options: {} },
];

async function simulateBrowserTextRewrite(page) {
  // Translation and automatic link detection can replace React's text nodes
  // with wrapper elements. Preserve the text while reproducing that DOM change.
  await page.evaluate(() => {
    for (const root of document.querySelectorAll("main.screen-play, .mobilepick")) {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (node.textContent.trim()) nodes.push(node);
      }
      for (const node of nodes) {
        const detectedAddress = node.textContent.includes("example.com");
        const wrapper = document.createElement(detectedAddress ? "a" : "font");
        if (detectedAddress) wrapper.href = "mailto:alex@example.com";
        wrapper.textContent = node.textContent;
        node.parentNode.replaceChild(wrapper, node);
      }
    }
  });
}

for (const { name, engine, device, options } of engines) {
  const browser = await engine.launch(options);
  try {
    const page = await browser.newPage({ ...devices[device] });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(url);
    await page.getByRole("button", { name: "Play Game" }).tap();
    await page.getByRole("button", { name: /Hard/ }).tap();

    const actionBar = page.locator(".mobilepick");
    const initialBar = await actionBar.elementHandle();
    for (let round = 0; round < 10; round++) {
      await page.waitForFunction(() => window.scrollY < 2);
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      if (round % 3 !== 0) await simulateBrowserTextRewrite(page);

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
      if (round % 3 !== 0) await simulateBrowserTextRewrite(page);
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
    console.log(`${name}: all ten rounds completed using touch, including rewritten email text, without refreshing.`);
  } finally {
    await browser.close();
  }
}
