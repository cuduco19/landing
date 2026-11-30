export const WORKFLOWS = {
  starter: {
    title: 'Static Landing Kit',
    desc: 'Semantic HTML5, modular CSS, esbuild asset pipeline, Netlify security headers, and Jest unit testing ready out of the box.',
    bullets: [
      '100/100 Lighthouse Performance & Accessibility baseline',
      'Zero-runtime-dependency ES6 modular scripts',
      'Pre-configured GitHub Actions CI build & test checks',
    ],
    cli: 'npx create-evancru-app@latest my-landing --template static',
  },
  fullstack: {
    title: 'Full-Stack SaaS',
    desc: 'ASP.NET Core 9 REST API, JWT Bearer authentication, BCrypt password hashing, EF Core + PostgreSQL, and Docker deployment.',
    bullets: [
      'Multi-user data isolation with [Authorize] route guards',
      'Automated EF Core migrations & xUnit integration tests',
      'Ready for Render Docker + Netlify static hosting',
    ],
    cli: 'npx create-evancru-app@latest my-saas --template dotnet-pg',
  },
  portfolio: {
    title: 'Portfolio Engine',
    desc: 'High-contrast developer showcase with interactive project architecture cards, live API links, and validated contact integration.',
    bullets: [
      'OpenGraph & Twitter social preview metadata',
      'Mobile-first CSS Grid with reduced-motion support',
      'Sub-second asset delivery with immutable cache headers',
    ],
    cli: 'npx create-evancru-app@latest my-portfolio --template portfolio',
  },
};

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

export function initLanding(doc = document) {
  // 1. Workflow Tabs
  const tabButtons = doc.querySelectorAll('.tab-btn');
  const titleEl = doc.getElementById('workflow-title');
  const descEl = doc.getElementById('workflow-desc');
  const bulletsEl = doc.getElementById('workflow-bullets');
  const cliEl = doc.getElementById('cli-command');

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.tab;
      const item = WORKFLOWS[key];
      if (!item) return;

      tabButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      if (titleEl) titleEl.textContent = item.title;
      if (descEl) descEl.textContent = item.desc;
      if (cliEl) cliEl.textContent = item.cli;
      if (bulletsEl) {
        bulletsEl.innerHTML = item.bullets.map((b) => `<li>${b}</li>`).join('');
      }
    });
  });

  // 2. Copy CLI Command
  const copyCliBtn = doc.getElementById('copy-cli-btn');
  if (copyCliBtn && cliEl) {
    copyCliBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard?.writeText(cliEl.textContent);
        copyCliBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyCliBtn.textContent = 'Copy';
        }, 2000);
      } catch {
        copyCliBtn.textContent = 'Copy';
      }
    });
  }

  // 3. Pricing Monthly / Annual Toggle
  const billingButtons = doc.querySelectorAll('.billing-btn');
  const priceAmounts = doc.querySelectorAll('.price .amount');

  billingButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cycle = btn.dataset.billing;
      billingButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      priceAmounts.forEach((el) => {
        const value = cycle === 'annual' ? el.dataset.annual : el.dataset.monthly;
        el.textContent = `$${value}`;
      });
    });
  });

  // 4. Pre-select Plan from Pricing Cards
  const planSelect = doc.getElementById('signup-plan');
  doc.querySelectorAll('.plan-cta').forEach((link) => {
    link.addEventListener('click', () => {
      if (planSelect && link.dataset.plan) {
        planSelect.value = link.dataset.plan;
      }
    });
  });

  // 5. Waitlist Signup Form
  const signupForm = doc.getElementById('signup-form');
  const signupEmail = doc.getElementById('signup-email');
  const signupStatus = doc.getElementById('signup-status');

  if (signupForm && signupEmail && signupStatus) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = signupEmail.value.trim().toLowerCase();
      const plan = planSelect ? planSelect.value : 'Pro Studio';

      if (!isValidEmail(email)) {
        signupStatus.textContent = 'Please enter a valid email address.';
        signupStatus.classList.add('error');
        signupStatus.hidden = false;
        return;
      }

      const storageKey = 'evancru_waitlist_emails';
      let existing = [];
      try {
        existing = JSON.parse(localStorage.getItem(storageKey) || '[]');
      } catch {}

      if (existing.includes(email)) {
        signupStatus.textContent = `${email} is already on the early-access list!`;
        signupStatus.classList.remove('error');
        signupStatus.hidden = false;
        return;
      }

      existing.push(email);
      try {
        localStorage.setItem(storageKey, JSON.stringify(existing));
      } catch {}

      signupStatus.textContent = `You're on the list for ${plan}! Check ${email} soon.`;
      signupStatus.classList.remove('error');
      signupStatus.hidden = false;
      signupForm.reset();
    });
  }
}

if (typeof document !== 'undefined') {
  initLanding(document);
}