#!/usr/bin/env node
import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
  });
  
  const page = await context.newPage();
  
  // Mock Date to be Thursday Dec 11, 2026 (tomorrow is Thursday)
  await page.addInitScript(() => {
    const originalDate = Date;
    function MockDate(...args) {
      if (args.length === 0) {
        // Return Thursday Dec 11, 2026 15:00
        return new originalDate('2026-12-11T15:00:00');
      }
      return new originalDate(...args);
    }
    MockDate.now = () => new originalDate('2026-12-11T15:00:00').getTime();
    MockDate.parse = originalDate.parse;
    MockDate.UTC = originalDate.UTC;
    window.Date = MockDate;
  });
  
  console.log('Loading page with mocked Thursday date...');
  await page.goto('http://localhost:4173', { waitUntil: 'networkidle' });
  
  // Wait for hours section to render
  await page.waitForSelector('.uren__list', { timeout: 5000 });
  
  // Scroll to hours section
  await page.evaluate(() => {
    document.querySelector('#uren')?.scrollIntoView({ behavior: 'instant' });
  });
  
  await page.waitForTimeout(500);
  
  // Check if Thursday has the 'nu' class
  const thursdayHasNu = await page.evaluate(() => {
    const items = Array.from(document.querySelectorAll('.uren__list li'));
    const thursday = items.find(li => li.textContent.includes('Do'));
    return thursday?.classList.contains('nu') || false;
  });
  
  console.log(thursdayHasNu ? '✓ Thursday marked as "vandaag"' : '⚠ Thursday not marked as today');
  
  // Screenshot the hours section
  const hoursSection = await page.locator('#uren');
  await hoursSection.screenshot({ 
    path: '/opt/cursor/artifacts/hours-thursday-390.png',
    animations: 'disabled'
  });
  
  console.log('✓ Hours section screenshot saved to artifacts/hours-thursday-390.png');
  
  // Check for text wrapping in hours
  const wrappingIssues = await page.evaluate(() => {
    const items = Array.from(document.querySelectorAll('.uren__list li'));
    const issues = [];
    
    items.forEach((li, idx) => {
      const daySpan = li.querySelector('.d');
      const timeSpan = li.querySelector('.u');
      if (!daySpan || !timeSpan) return;
      
      const dayRect = daySpan.getBoundingClientRect();
      const timeRect = timeSpan.getBoundingClientRect();
      
      // Check if time is on a different line (significantly lower) than day
      if (timeRect.top > dayRect.bottom) {
        const day = daySpan.textContent.trim();
        const time = timeSpan.textContent.trim();
        issues.push(`${day}: time "${time}" wrapped to next line`);
      }
    });
    
    return issues;
  });
  
  if (wrappingIssues.length > 0) {
    console.log('❌ Wrapping issues found:');
    wrappingIssues.forEach(issue => console.log(`  - ${issue}`));
  } else {
    console.log('✅ No wrapping issues - all times stay on one line!');
  }
  
  await browser.close();
  
  process.exit(wrappingIssues.length > 0 ? 1 : 0);
})();
