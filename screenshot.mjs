import { chromium } from 'playwright';

const url = 'http://localhost:3000';

(async () => {
  const browser = await chromium.launch();
  
  // Desktop screenshots
  const desktop = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await desktop.goto(url, { waitUntil: 'networkidle' });
  await desktop.waitForTimeout(2000); // Wait for animations
  
  await desktop.screenshot({ path: '/opt/cursor/artifacts/desktop-hero.png', fullPage: false });
  console.log('✓ Desktop hero screenshot saved');
  
  await desktop.evaluate(() => document.querySelector('#kaart')?.scrollIntoView());
  await desktop.waitForTimeout(1000);
  await desktop.screenshot({ path: '/opt/cursor/artifacts/desktop-menu.png', fullPage: false });
  console.log('✓ Desktop menu screenshot saved');
  
  await desktop.evaluate(() => document.querySelector('#contact, #locatie')?.scrollIntoView());
  await desktop.waitForTimeout(1000);
  await desktop.screenshot({ path: '/opt/cursor/artifacts/desktop-contact.png', fullPage: false });
  console.log('✓ Desktop contact screenshot saved');
  
  // Mobile screenshots
  const mobile = await browser.newPage({ viewport: { width: 375, height: 667 } });
  await mobile.goto(url, { waitUntil: 'networkidle' });
  await mobile.waitForTimeout(2000);
  
  await mobile.screenshot({ path: '/opt/cursor/artifacts/mobile-hero.png', fullPage: false });
  console.log('✓ Mobile hero screenshot saved');
  
  await mobile.evaluate(() => document.querySelector('#kaart')?.scrollIntoView());
  await mobile.waitForTimeout(1000);
  await mobile.screenshot({ path: '/opt/cursor/artifacts/mobile-menu.png', fullPage: false });
  console.log('✓ Mobile menu screenshot saved');
  
  await mobile.evaluate(() => document.querySelector('#contact, #locatie')?.scrollIntoView());
  await mobile.waitForTimeout(1000);
  await mobile.screenshot({ path: '/opt/cursor/artifacts/mobile-contact.png', fullPage: false });
  console.log('✓ Mobile contact screenshot saved');
  
  await browser.close();
  console.log('\n✓ All screenshots saved to /opt/cursor/artifacts/');
})();
