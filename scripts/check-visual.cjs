const { chromium } = require('@playwright/test');

async function warmLazyImages(page) {
  const positions = [0, window.innerHeight, document.body.scrollHeight / 2, document.body.scrollHeight];
  for (const y of positions) {
    window.scrollTo(0, y);
    await new Promise((resolve) => setTimeout(resolve, 350));
  }
  window.scrollTo(0, 0);
  await new Promise((resolve) => setTimeout(resolve, 350));
}

async function checkViewport(browser, name, viewport) {
  const page = await browser.newPage({ viewport });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.evaluate(warmLazyImages);
  await page.screenshot({ path: `diagnostics/${name}.png`, fullPage: true });

  const result = await page.evaluate(async () => {
    const canvas = document.querySelector('canvas');
    const loopTrack = document.querySelector('.loopTrack');
    const heroTitle = document.querySelector('.hero h1');
    const bodyWidth = document.documentElement.scrollWidth;
    const viewportWidth = window.innerWidth;

    const before = getComputedStyle(loopTrack).transform;
    await new Promise((resolve) => setTimeout(resolve, 900));
    const after = getComputedStyle(loopTrack).transform;

    let canvasOk = false;
    let samples = 0;
    if (canvas) {
      const rect = canvas.getBoundingClientRect();
      const probe = document.createElement('canvas');
      probe.width = Math.max(1, Math.floor(rect.width));
      probe.height = Math.max(1, Math.floor(rect.height));
      const ctx = probe.getContext('2d');
      ctx.drawImage(canvas, 0, 0, probe.width, probe.height);
      const data = ctx.getImageData(0, 0, probe.width, probe.height).data;
      const stride = Math.max(4, Math.floor(data.length / 800)) * 4;
      for (let i = 0; i < data.length; i += stride) {
        if (data[i] + data[i + 1] + data[i + 2] > 20) samples++;
      }
      canvasOk = rect.width > 200 && rect.height > 200 && samples > 12;
    }

    return {
      title: heroTitle?.textContent || '',
      canvasOk,
      samples,
      loopMoving: before !== after,
      horizontalOverflow: bodyWidth > viewportWidth + 2,
      images: Array.from(document.images).filter((img) => img.complete && img.naturalWidth > 0).length,
    };
  });

  await page.close();
  return { name, ...result };
}

(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const checks = [];
  checks.push(await checkViewport(browser, 'desktop', { width: 1440, height: 1000 }));
  checks.push(await checkViewport(browser, 'mobile', { width: 390, height: 844 }));
  await browser.close();

  console.log(JSON.stringify(checks, null, 2));

  const failed = checks.filter((check) => !check.loopMoving || check.horizontalOverflow || check.images < 10);
  if (failed.length) process.exitCode = 1;
})();