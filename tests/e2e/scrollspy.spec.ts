import { expect, test } from '@playwright/test';

test.describe('Navbar Order & Scrollspy Alignment', () => {
  test('nav link order matches page section order and highlights Projects when scrolled to #projects', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Verify nav order matches section order: Projects -> About -> Stack -> Education -> Notes -> Contact
    const navLinks = page.locator('header nav[aria-label="Primary Navigation"] a');
    const labels = await navLinks.allInnerTexts();
    expect(labels.map((l) => l.trim())).toEqual(['Projects', 'About', 'Stack', 'Education', 'Notes', 'Contact']);

    // Verify DOM section order on the page matches nav anchor order
    const sectionOrder = await page.evaluate(() => {
      const ids = ['projects', 'about', 'skills', 'credentials', 'contact'];
      return ids.map((id) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + window.scrollY : -1;
      });
    });
    for (let i = 1; i < sectionOrder.length; i++) {
      expect(sectionOrder[i]).toBeGreaterThan(sectionOrder[i - 1]);
    }

    // Scroll to #projects and confirm scrollspy activates Projects (NOT Stack)
    await page.locator('#projects').scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);

    const projectsLink = page.locator('header nav[aria-label="Primary Navigation"] a[href="#projects"]');
    const stackLink = page.locator('header nav[aria-label="Primary Navigation"] a[href="#skills"]');
    await expect(projectsLink).toHaveAttribute('aria-current', 'true');
    await expect(stackLink).not.toHaveAttribute('aria-current', 'true');
  });
});
