/**
 * Navigation Module
 * Handles header, mobile menu, and navigation interactions
 */
export declare class Navigation {
    private mobileMenuBtn;
    private navLinks;
    private mobileBackdrop;
    private header;
    private themeToggleBtn;
    private skillTabs;
    private skillPanels;
    constructor();
    /**
     * Setup mobile menu toggle
     */
    setupMobileMenu(): void;
    /**
     * Setup dark/light theme toggle
     */
    setupThemeToggle(): void;
    /**
     * Apply the selected theme and update the toggle icon
     */
    private applyTheme;
    /**
     * Update the theme toggle icon and screen reader label
     */
    private updateThemeButton;
    /**
     * Setup interactive skills tabs
     */
    setupSkillsTabs(): void;
    /**
     * Toggle mobile menu visibility
     */
    private toggleMobileMenu;
    /**
     * Close mobile menu
     */
    private closeMobileMenu;
    /**
     * Add scroll effect to header
     */
    setupHeaderScroll(): void;
    /**
     * Setup smooth scrolling for anchor links
     */
    setupSmoothScroll(): void;
    /**
     * Initialize all navigation features
     */
    init(): void;
}
//# sourceMappingURL=navigation.d.ts.map