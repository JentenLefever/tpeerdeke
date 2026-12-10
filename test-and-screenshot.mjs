import { chromium } from 'playwright';

const url = 'http://localhost:4173';

(async () => {
  const browser = await chromium.launch();
  
  // Desktop 1440x900
  console.log('Testing desktop 1440x900...');
  const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  // Listen for console errors
  const errors = [];
  desktop.on('console', msg => {
    if (msg.type() === 'error') {
      errors.push(msg.text());
    }
  });
  desktop.on('pageerror', error => {
    errors.push(error.message);
  });
  
  await desktop.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
  await desktop.waitForTimeout(4000); // Wait for animations and lazy load
  
  // Check if page rendered
  const bodyContent = await desktop.evaluate(() => document.body.innerText);
  if (bodyContent.length < 100) {
    console.error('⚠️  Desktop page appears blank or very short');
  } else {
    console.log('✓ Desktop page rendered with content');
  }
  
  await desktop.screenshot({ 
    path: '/opt/cursor/artifacts/desktop-1440-fullpage.png', 
    fullPage: true 
  });
  console.log('✓ Desktop 1440 screenshot saved');
  
  // Mobile 390x844 (iPhone 12/13 Pro)
  console.log('\nTesting mobile 390x844...');
  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
  
  mobile.on('console', msg => {
    if (msg.type() === 'error') {
      errors.push(msg.text());
    }
  });
  mobile.on('pageerror', error => {
    errors.push(error.message);
  });
  
  await mobile.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
  await mobile.waitForTimeout(4000);
  
  const mobileContent = await mobile.evaluate(() => document.body.innerText);
  if (mobileContent.length < 100) {
    console.error('⚠️  Mobile page appears blank or very short');
  } else {
    console.log('✓ Mobile page rendered with content');
  }
  
  await mobile.screenshot({ 
    path: '/opt/cursor/artifacts/mobile-390-fullpage.png', 
    fullPage: true 
  });
  console.log('✓ Mobile 390 screenshot saved');
  
  await browser.close();
  
  // Report errors
  if (errors.length > 0) {
    console.error('\n⚠️  Console errors detected:');
    errors.forEach(err => console.error('  -', err));
    process.exit(1);
  } else {
    console.log('\n✅ No console errors - page renders successfully!');
  }
})();
