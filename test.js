/**
 * Playwright Test Suite for Elizabeth Akinsiku Portfolio
 * Tests all pages and functionality
 */

const { chromium } = require('playwright');

async function runTests() {
  console.log('🧪 Starting Playwright Tests...\n');
  
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  
  let passed = 0;
  let failed = 0;
  const errors = [];
  
  // Test helper function
  async function test(name, testFn) {
    try {
      await testFn();
      console.log(`✅ PASS: ${name}`);
      passed++;
    } catch (error) {
      console.log(`❌ FAIL: ${name}`);
      console.log(`   Error: ${error.message}`);
      failed++;
      errors.push({ name, error: error.message });
    }
  }
  
  // Helper to check console errors
  function checkConsoleErrors() {
    return page.evaluate(() => {
      return window.__consoleErrors || [];
    });
  }
  
  // Inject console error listener
  page.on('console', msg => {
    if (msg.type() === 'error') {
      page.evaluate((text) => {
        if (!window.__consoleErrors) window.__consoleErrors = [];
        window.__consoleErrors.push(text);
      }, msg.text());
    }
  });
  
  // ========== INDEX.HTML TESTS ==========
  console.log('📄 Testing index.html...\n');
  
  await test('Index page loads successfully', async () => {
    await page.goto('file:///workspace/index.html');
    await page.waitForLoadState('networkidle');
    const title = await page.title();
    if (!title.includes('Elizabeth Akinsiku')) {
      throw new Error('Page title does not contain expected text');
    }
  });
  
  await test('Navigation bar is present', async () => {
    const navbar = await page.$('.navbar');
    if (!navbar) throw new Error('Navigation bar not found');
  });
  
  await test('Hero section is present', async () => {
    const hero = await page.$('#hero');
    if (!hero) throw new Error('Hero section not found');
  });
  
  await test('Profile image loads correctly', async () => {
    const avatar = await page.$('[data-testid="test-user-avatar"]');
    if (!avatar) throw new Error('Profile avatar not found');
    const src = await avatar.getAttribute('src');
    if (!src.includes('DGF_6812')) {
      throw new Error('Profile image source is incorrect');
    }
  });
  
  await test('User name is displayed', async () => {
    const name = await page.$('[data-testid="test-user-name"]');
    if (!name) throw new Error('User name element not found');
    const text = await name.textContent();
    if (!text.includes('Elizabeth')) {
      throw new Error('User name does not match expected');
    }
  });
  
  await test('Bio is displayed', async () => {
    const bio = await page.$('[data-testid="test-user-bio"]');
    if (!bio) throw new Error('Bio element not found');
  });
  
  await test('Social links are present', async () => {
    const socialLinks = await page.$('[data-testid="test-user-social-links"]');
    if (!socialLinks) throw new Error('Social links not found');
    const links = await socialLinks.$$('a');
    if (links.length < 3) throw new Error('Not all social links are present');
  });
  
  await test('Time display is working', async () => {
    const timeEl = await page.$('[data-testid="test-user-time"]');
    if (!timeEl) throw new Error('Time element not found');
    await page.waitForTimeout(1500); // Wait for time update
    const timeText = await timeEl.textContent();
    if (!timeText.includes(':')) {
      throw new Error('Time display is not showing time format');
    }
  });
  
  await test('Hobbies section is present', async () => {
    const hobbies = await page.$('[data-testid="test-user-hobbies"]');
    if (!hobbies) throw new Error('Hobbies section not found');
  });
  
  await test('Dislikes section is present', async () => {
    const dislikes = await page.$('[data-testid="test-user-dislikes"]');
    if (!dislikes) throw new Error('Dislikes section not found');
  });
  
  await test('Skills section is present', async () => {
    const skills = await page.$('.skills-section');
    if (!skills) throw new Error('Skills section not found');
  });
  
  // ========== ABOUT.HTML TESTS ==========
  console.log('\n📄 Testing about.html...\n');
  
  await test('About page loads successfully', async () => {
    await page.goto('file:///workspace/about.html');
    await page.waitForLoadState('networkidle');
    const title = await page.title();
    if (!title.includes('About')) {
      throw new Error('Page title does not contain About');
    }
  });
  
  await test('About bio section is present', async () => {
    const bio = await page.$('[data-testid="test-about-bio"]');
    if (!bio) throw new Error('About bio section not found');
  });
  
  await test('About goals section is present', async () => {
    const goals = await page.$('[data-testid="test-about-goals"]');
    if (!goals) throw new Error('About goals section not found');
  });
  
  await test('About confidence section is present', async () => {
    const confidence = await page.$('[data-testid="test-about-confidence"]');
    if (!confidence) throw new Error('About confidence section not found');
  });
  
  await test('About future note section is present', async () => {
    const futureNote = await page.$('[data-testid="test-about-future-note"]');
    if (!futureNote) throw new Error('About future note section not found');
  });
  
  await test('About extra section is present', async () => {
    const extra = await page.$('[data-testid="test-about-extra"]');
    if (!extra) throw new Error('About extra section not found');
  });
  
  // ========== CONTACT.HTML TESTS ==========
  console.log('\n📄 Testing contact.html...\n');
  
  await test('Contact page loads successfully', async () => {
    await page.goto('file:///workspace/contact.html');
    await page.waitForLoadState('networkidle');
    const title = await page.title();
    if (!title.includes('Contact')) {
      throw new Error('Page title does not contain Contact');
    }
  });
  
  await test('Contact form is present', async () => {
    const form = await page.$('#contactForm');
    if (!form) throw new Error('Contact form not found');
  });
  
  await test('Name field is present', async () => {
    const nameField = await page.$('[data-testid="test-contact-name"]');
    if (!nameField) throw new Error('Contact name field not found');
  });
  
  await test('Email field is present', async () => {
    const emailField = await page.$('[data-testid="test-contact-email"]');
    if (!emailField) throw new Error('Contact email field not found');
  });
  
  await test('Subject field is present', async () => {
    const subjectField = await page.$('[data-testid="test-contact-subject"]');
    if (!subjectField) throw new Error('Contact subject field not found');
  });
  
  await test('Message field is present', async () => {
    const messageField = await page.$('[data-testid="test-contact-message"]');
    if (!messageField) throw new Error('Contact message field not found');
  });
  
  await test('Submit button is present', async () => {
    const submitBtn = await page.$('[data-testid="test-contact-submit"]');
    if (!submitBtn) throw new Error('Submit button not found');
  });
  
  await test('Form validation - empty form shows errors', async () => {
    await page.$eval('#contactForm', form => form.reset());
    await page.click('[data-testid="test-contact-submit"]');
    await page.waitForTimeout(500);
    
    const nameError = await page.locator('[data-testid="test-contact-error-name"]').textContent();
    if (!nameError) throw new Error('Name error not shown for empty field');
  });
  
  await test('Form validation - invalid email shows error', async () => {
    await page.$eval('#contactForm', form => form.reset());
    await page.fill('#name', 'Test User');
    await page.fill('#email', 'invalid-email');
    await page.fill('#subject', 'Test Subject');
    await page.fill('#message', 'This is a test message that is long enough.');
    await page.click('[data-testid="test-contact-submit"]');
    await page.waitForTimeout(500);
    
    const emailError = await page.locator('[data-testid="test-contact-error-email"]').textContent();
    if (!emailError.includes('valid')) {
      throw new Error('Email validation error not shown');
    }
  });
  
  await test('Form validation - valid form shows success', async () => {
    await page.$eval('#contactForm', form => form.reset());
    await page.fill('#name', 'Test User');
    await page.fill('#email', 'test@example.com');
    await page.fill('#subject', 'Test Subject');
    await page.fill('#message', 'This is a test message that is long enough for validation.');
    await page.click('[data-testid="test-contact-submit"]');
    await page.waitForTimeout(500);
    
    const successMsg = await page.$('[data-testid="test-contact-success"]');
    if (!successMsg) throw new Error('Success message element not found');
  });
  
  // ========== RESPONSIVENESS TESTS ==========
  console.log('\n📱 Testing responsiveness...\n');
  
  await test('Mobile view - navigation toggle visible', async () => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('file:///workspace/index.html');
    await page.waitForLoadState('networkidle');
    
    const navToggle = await page.$('.nav-toggle');
    if (!navToggle) throw new Error('Mobile navigation toggle not found');
    const isVisible = await navToggle.isVisible();
    if (!isVisible) throw new Error('Mobile navigation toggle is not visible on mobile viewport');
  });
  
  await test('Desktop view - navigation toggle hidden', async () => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto('file:///workspace/index.html');
    await page.waitForLoadState('networkidle');
    
    const navToggle = await page.$('.nav-toggle');
    const isVisible = await navToggle.isVisible();
    if (isVisible) throw new Error('Mobile navigation toggle should be hidden on desktop');
  });
  
  // ========== CSS STYLES ==========
  console.log('\n🎨 Testing CSS styles...\n');
  
  await test('CSS file loads correctly', async () => {
    await page.goto('file:///workspace/index.html');
    const stylesLoaded = await page.evaluate(() => {
      const link = document.querySelector('link[href="styles.css"]');
      if (!link) return false;
      
      // Check if styles are actually applied
      const navbar = document.querySelector('.navbar');
      if (!navbar) return false;
      
      const styles = window.getComputedStyle(navbar);
      return styles.position === 'fixed' || styles.position === 'sticky';
    });
    
    if (!stylesLoaded) throw new Error('CSS styles not applied correctly');
  });
  
  // ========== JAVASCRIPT FUNCTIONALITY ==========
  console.log('\n⚙️ Testing JavaScript functionality...\n');
  
  await test('Script.js loads without errors', async () => {
    await page.goto('file:///workspace/index.html');
    await page.waitForTimeout(1000);
    
    const jsErrors = await page.evaluate(() => {
      return window.__consoleErrors || [];
    });
    
    if (jsErrors.length > 0) {
      throw new Error('JavaScript errors found: ' + jsErrors.join(', '));
    }
  });
  
  await test('Form validation script loads without errors', async () => {
    await page.goto('file:///workspace/contact.html');
    await page.waitForTimeout(1000);
    
    const jsErrors = await page.evaluate(() => {
      return window.__consoleErrors || [];
    });
    
    if (jsErrors.length > 0) {
      throw new Error('Form validation errors found: ' + jsErrors.join(', '));
    }
  });
  
  await test('Mobile menu toggle works', async () => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('file:///workspace/index.html');
    await page.waitForLoadState('networkidle');
    
    const navToggle = await page.$('.nav-toggle');
    await navToggle.click();
    
    const navLinks = await page.$('.nav-links.active');
    if (!navLinks) throw new Error('Mobile menu did not open');
  });
  
  // ========== SUMMARY ==========
  console.log('\n' + '='.repeat(50));
  console.log('📊 TEST SUMMARY');
  console.log('='.repeat(50));
  console.log(`✅ Passed: ${passed}`);
  console.log(`❌ Failed: ${failed}`);
  console.log(`📈 Total: ${passed + failed}`);
  console.log('='.repeat(50));
  
  if (errors.length > 0) {
    console.log('\n❌ Failed Tests Details:');
    errors.forEach((err, index) => {
      console.log(`${index + 1}. ${err.name}`);
      console.log(`   ${err.error}`);
    });
  }
  
  await browser.close();
  
  // Exit with error code if any tests failed
  if (failed > 0) {
    process.exit(1);
  }
  
  console.log('\n🎉 All tests passed! The website is working correctly.');
}

// Run the tests
runTests().catch(error => {
  console.error('Test suite failed:', error);
  process.exit(1);
});
