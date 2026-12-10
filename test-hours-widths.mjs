#!/usr/bin/env node
import { chromium } from 'playwright';

const viewports = [
  { width: 320, height: 568, name: '320px' },
  { width: 360, height: 640, name: '360px' },
  { width: 390, height: 844, name: '390px' },
];

(async () => {
  const browser = await chromium.launch({ headless: true });
  let allPassed = true;
  
  for (const vp of viewports) {
    console.log(`\n📱 Testing at ${vp.name} (${vp.width}×${vp.height})`);
    console.log('─'.repeat(50));
    
    const context = await browser.newContext({
      viewport: vp,
      deviceScaleFactor: 2,
    });
    
    const page = await context.newPage();
    await page.goto('http://localhost:4173', { waitUntil: 'networkidle' });
    await page.waitForSelector('.uren__list', { timeout: 5000 });
    
    // Scroll to hours section
    await page.evaluate(() => {
      document.querySelector('#uren')?.scrollIntoView({ behavior: 'instant' });
    });
    await page.waitForTimeout(500);
    
    // Get container padding
    const containerInfo = await page.evaluate(() => {
      const container = document.querySelector('.uren');
      const styles = window.getComputedStyle(container);
      const paddingLeft = parseFloat(styles.paddingLeft);
      const paddingRight = parseFloat(styles.paddingRight);
      return { paddingLeft, paddingRight };
    });
    
    // Check each row
    const results = await page.evaluate((viewportWidth) => {
      const items = Array.from(document.querySelectorAll('.uren__list li'));
      const results = [];
      
      items.forEach((li, idx) => {
        const daySpan = li.querySelector('.d');
        const timeSpan = li.querySelector('.u');
        
        const scrollWidth = li.scrollWidth;
        const clientWidth = li.clientWidth;
        const overflows = scrollWidth > clientWidth;
        
        const dayText = daySpan?.textContent.trim().replace(/\s+/g, ' ') || '';
        const timeText = timeSpan?.textContent.trim() || '';
        
        // Get right edge of time span
        const timeRect = timeSpan?.getBoundingClientRect();
        const timeRightEdge = timeRect ? Math.round(timeRect.right) : 0;
        
        results.push({
          day: dayText,
          time: timeText,
          scrollWidth,
          clientWidth,
          overflows,
          timeRightEdge,
        });
      });
      
      return results;
    }, vp.width);
    
    // Check results
    let viewportPassed = true;
    const maxAllowedRight = vp.width - containerInfo.paddingRight;
    
    console.log(`Container padding: ${containerInfo.paddingLeft}px / ${containerInfo.paddingRight}px`);
    console.log(`Max allowed right edge: ${maxAllowedRight}px\n`);
    
    results.forEach((r, idx) => {
      const rowPassed = !r.overflows && r.timeRightEdge <= maxAllowedRight;
      if (!rowPassed) viewportPassed = false;
      
      const status = rowPassed ? '✅' : '❌';
      const overflowInfo = r.overflows ? ` [OVERFLOW: scroll=${r.scrollWidth} > client=${r.clientWidth}]` : '';
      const edgeInfo = r.timeRightEdge > maxAllowedRight ? ` [CLIPPED: right=${r.timeRightEdge} > ${maxAllowedRight}]` : '';
      
      console.log(`${status} ${r.day.padEnd(20)} ${r.time.padEnd(15)} right=${r.timeRightEdge}px${overflowInfo}${edgeInfo}`);
    });
    
    if (viewportPassed) {
      console.log(`\n✅ ${vp.name}: All rows fit within viewport!`);
    } else {
      console.log(`\n❌ ${vp.name}: Some rows overflow or are clipped!`);
      allPassed = false;
    }
    
    // Screenshot
    const hoursSection = await page.locator('#uren');
    await hoursSection.screenshot({ 
      path: `/opt/cursor/artifacts/hours-${vp.width}.png`,
      animations: 'disabled'
    });
    console.log(`📸 Screenshot saved: artifacts/hours-${vp.width}.png`);
    
    await context.close();
  }
  
  await browser.close();
  
  console.log('\n' + '═'.repeat(50));
  if (allPassed) {
    console.log('✅ ALL VIEWPORTS PASSED - Hours fit correctly on 320/360/390px');
  } else {
    console.log('❌ SOME VIEWPORTS FAILED - See details above');
  }
  
  process.exit(allPassed ? 0 : 1);
})();
