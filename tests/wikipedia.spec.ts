import { test, expect } from '@playwright/test';

test('Wikipedia: проверка текста, поиск и переход на статью', async ({ page }) => {
  // Шаг 1: Открываем главную страницу и проверяем наличие текста
  await page.goto('/');

  const mainTitle = page.locator('h1').first();
  await expect(mainTitle).toContainText('Википедия', { timeout: 15000 });

  const welcomeText = page.getByText('Добро пожаловать в Википедию').first();
  await expect(welcomeText).toBeVisible({ timeout: 15000 });

  // Шаг 2: Работа с формой поиска
  const searchInput = page.locator('input[name="search"]');
  await searchInput.fill('Playwright');

  const searchButton = page.locator('button[type="submit"]').first();
  await searchButton.click();

  // Шаг 3: Переход на другую страницу и проверка URL
  await expect(page).toHaveURL(/search=Playwright|Playwright/, { timeout: 15000 });

  const pageContent = page.locator('#mw-content-text');
  await expect(pageContent).toBeVisible();
  await expect(pageContent).toContainText('Playwright', { timeout: 15000 });
});