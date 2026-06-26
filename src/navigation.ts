/**
 * Navigation Module
 * Handles header, mobile menu, and navigation interactions
 */

import { getElement, getElements, addEventListener, throttle } from './utils.js';

export class Navigation {
  private mobileMenuBtn: HTMLElement | null;
  private navLinks: HTMLElement | null;
  private mobileBackdrop: HTMLElement | null;
  private header: HTMLElement | null;
  private themeToggleBtn: HTMLElement | null;
  private skillTabs: NodeListOf<HTMLButtonElement> | null;
  private skillPanels: NodeListOf<HTMLElement> | null;

  constructor() {
    this.mobileMenuBtn = getElement<HTMLElement>('.mobile-menu-btn');
    this.navLinks = getElement<HTMLElement>('.nav-links');
    this.mobileBackdrop = getElement<HTMLElement>('.mobile-backdrop');
    this.header = getElement<HTMLElement>('#header');
    this.themeToggleBtn = getElement<HTMLElement>('.theme-toggle');
    this.skillTabs = getElements<HTMLButtonElement>('.skills-tab');
    this.skillPanels = getElements<HTMLElement>('.skill-panel-content');
  }

  /**
   * Setup mobile menu toggle
   */
  setupMobileMenu(): void {
    if (!this.mobileMenuBtn || !this.navLinks) return;

    this.mobileMenuBtn.addEventListener('click', () => {
      this.toggleMobileMenu();
    });

    if (this.mobileBackdrop) {
      this.mobileBackdrop.addEventListener('click', () => {
        this.closeMobileMenu();
      });
    }

    // Close menu when clicking on a link
    getElements<HTMLAnchorElement>('.nav-links a').forEach((link) => {
      link.addEventListener('click', () => {
        this.closeMobileMenu();
      });
    });
  }

  /**
   * Setup dark/light theme toggle
   */
  setupThemeToggle(): void {
    if (!this.themeToggleBtn) return;

    const savedTheme = localStorage.getItem('portfolio-theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    const hasManualPreference = savedTheme === 'light' || savedTheme === 'dark';
    const initialTheme = hasManualPreference
      ? savedTheme
      : (systemPrefersDark.matches ? 'dark' : 'light');

    this.applyTheme(initialTheme as 'light' | 'dark');

    const handleSystemThemeChange = (event: MediaQueryList | MediaQueryListEvent): void => {
      if (hasManualPreference) return;
      this.applyTheme(event.matches ? 'dark' : 'light');
    };

    if (typeof systemPrefersDark.addEventListener === 'function') {
      systemPrefersDark.addEventListener('change', handleSystemThemeChange as EventListener);
    } else if (typeof systemPrefersDark.addListener === 'function') {
      systemPrefersDark.addListener(handleSystemThemeChange as (event: MediaQueryListEvent) => void);
    }

    this.themeToggleBtn.addEventListener('click', () => {
      const nextTheme = document.body.classList.contains('light-theme') ? 'dark' : 'light';
      this.applyTheme(nextTheme as 'light' | 'dark');
      localStorage.setItem('portfolio-theme', nextTheme);
    });
  }

  /**
   * Apply the selected theme and update the toggle icon
   */
  private applyTheme(theme: 'light' | 'dark'): void {
    document.body.classList.toggle('light-theme', theme === 'light');
    document.documentElement.style.colorScheme = theme;
    this.updateThemeButton(theme);
  }

  /**
   * Update the theme toggle icon and screen reader label
   */
  private updateThemeButton(theme: 'light' | 'dark'): void {
    const icon = this.themeToggleBtn?.querySelector('i');
    if (!icon || !this.themeToggleBtn) return;

    icon.className = theme === 'light' ? 'fas fa-sun' : 'fas fa-moon';
    this.themeToggleBtn.setAttribute(
      'aria-label',
      theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'
    );
  }

  /**
   * Setup interactive skills tabs
   */
  setupSkillsTabs(): void {
    if (!this.skillTabs || !this.skillPanels) return;

    this.skillTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const category = tab.dataset.category;
        if (!category) return;

        this.skillTabs?.forEach((button) => button.classList.toggle('active', button === tab));

        this.skillPanels?.forEach((panel) => {
          panel.classList.toggle('active', panel.dataset.category === category);
        });

        const title = document.querySelector<HTMLSpanElement>('.panel-title span');
        const description = document.querySelector<HTMLParagraphElement>('.panel-description');

        const labels: Record<string, string> = {
          languages: 'Core languages for software development, automation, analytics, and scripting.',
          frontend: 'Modern frontend technologies for responsive and polished interfaces.',
          backend: 'Server-side frameworks, APIs, and backend architecture skills.',
          mobile: 'Mobile application development with native and cross-platform tools.',
          databases: 'Relational and NoSQL databases for data-driven applications.',
          devops: 'Cloud, containerization, and automation tooling for deployment.',
          tools: 'Developer and testing tools for efficient delivery and quality assurance.',
          concepts: 'Software architecture patterns, design principles, and engineering concepts.',
        };

        if (title) {
          title.textContent = tab.textContent?.trim() || 'Skills';
        }
        if (description) {
          description.textContent = labels[category] || '';
        }
      });
    });
  }

  /**
   * Toggle mobile menu visibility
   */
  private toggleMobileMenu(): void {
    if (!this.navLinks || !this.mobileMenuBtn || !this.header) return;

    const isActive = this.navLinks.classList.toggle('active');
    this.header.classList.toggle('menu-open', isActive);
    this.mobileMenuBtn.innerHTML = isActive
      ? '<i class="fas fa-times"></i>'
      : '<i class="fas fa-bars"></i>';
  }

  /**
   * Close mobile menu
   */
  private closeMobileMenu(): void {
    if (!this.navLinks || !this.mobileMenuBtn || !this.header) return;

    this.navLinks.classList.remove('active');
    this.header.classList.remove('menu-open');
    this.mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
  }

  /**
   * Add scroll effect to header
   */
  setupHeaderScroll(): void {
    if (!this.header) return;

    const scrollHandler = throttle(() => {
      if (window.scrollY > 100) {
        this.header!.classList.add('scrolled');
      } else {
        this.header!.classList.remove('scrolled');
      }
    }, 50);

    addEventListener(window, 'scroll' as any, scrollHandler);
  }

  /**
   * Setup smooth scrolling for anchor links
   */
  setupSmoothScroll(): void {
    getElements<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e: Event) => {
        e.preventDefault();

        const targetId = anchor.getAttribute('href');

        if (targetId === '#') return;

        const targetElement = document.querySelector<HTMLElement>(
          targetId as string
        );
        if (targetElement) {
          window.scrollTo({
            top: targetElement.offsetTop - 100,
            behavior: 'smooth',
          });
        }
      });
    });
  }

  /**
   * Initialize all navigation features
   */
  init(): void {
    this.setupMobileMenu();
    this.setupThemeToggle();
    this.setupSkillsTabs();
    this.setupHeaderScroll();
    this.setupSmoothScroll();
  }
}
