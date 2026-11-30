import fs from 'fs';
import path from 'path';
import { initLanding, isValidEmail } from '../scripts/main.js';

const html = fs.readFileSync(path.resolve('./index.html'), 'utf8');

describe('EvanCru Studio Landing Page', () => {
  beforeEach(() => {
    document.documentElement.innerHTML = html;
    localStorage.clear();
    initLanding(document);
  });

  test('validates email addresses accurately', () => {
    expect(isValidEmail('builder@evancru.dev')).toBe(true);
    expect(isValidEmail('not-an-email')).toBe(false);
    expect(isValidEmail('')).toBe(false);
  });

  test('switches workflow tabs and updates CLI command', () => {
    const fullstackTab = document.querySelector('[data-tab="fullstack"]');
    fullstackTab.click();

    expect(document.getElementById('workflow-title').textContent).toBe('Full-Stack SaaS');
    expect(document.getElementById('cli-command').textContent).toContain('--template dotnet-pg');
  });

  test('toggles pricing amounts between monthly and annual', () => {
    const annualBtn = document.querySelector('[data-billing="annual"]');
    annualBtn.click();

    const amounts = Array.from(document.querySelectorAll('.price .amount')).map((el) => el.textContent);
    expect(amounts).toEqual(['$0', '$15', '$39']);
  });

  test('validates waitlist form and prevents duplicate signups', () => {
    const emailInput = document.getElementById('signup-email');
    const form = document.getElementById('signup-form');
    const status = document.getElementById('signup-status');

    emailInput.value = 'invalid-email';
    form.dispatchEvent(new Event('submit', { cancelable: true }));
    expect(status.hidden).toBe(false);
    expect(status.classList.contains('error')).toBe(true);

    emailInput.value = 'dev@example.com';
    form.dispatchEvent(new Event('submit', { cancelable: true }));
    expect(status.textContent).toContain("You're on the list");

    emailInput.value = 'dev@example.com';
    form.dispatchEvent(new Event('submit', { cancelable: true }));
    expect(status.textContent).toContain('already on the early-access list');
  });
});