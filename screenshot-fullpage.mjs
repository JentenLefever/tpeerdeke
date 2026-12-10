import { chromium } from 'playwright';

const url = 'http://localhost:3000';

(async () => {
  const browser = await chromium.launch();
  
  // Desktop full page
  const desktop = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await desktop.goto(url, { waitUntil: 'networkidle' });
  await desktop.waitForTimeout(3000); // Wait for preloader and animations
  
  await desktop.screenshot({ 
    path: '/opt/cursor/artifacts/desktop-fullpage.png', 
    fullPage: true 
  });
  console.log('✓ Desktop full-page screenshot saved');
  
  // Mobile full page
  const mobile = await browser.newPage({ viewport: { width: 375, height: 667 } });
  await mobile.goto(url, { waitUntil: 'networkidle' });
  await mobile.waitForTimeout(3000);
  
  await mobile.screenshot({ 
    path: '/opt/cursor/artifacts/mobile-fullpage.png', 
    fullPage: true 
  });
  console.log('✓ Mobile full-page screenshot saved');
  
  await browser.close();
  console.log('\n✓ Full-page screenshots saved to /opt/cursor/artifacts/');
})();
