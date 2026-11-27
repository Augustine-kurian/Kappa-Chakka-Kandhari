import { MENU_PDF } from './site.js'

/*
 * Popup banners – shown ONE AFTER ANOTHER.
 * The first opens when the site loads; when the visitor closes it, the next one opens.
 * Images live in /public/promos/  → refer to them as '/promos/your-file.jpg'
 *
 *   desktop      – wide image, shown on screens 768px and wider
 *   mobile       – tall image for phones (use the same file as desktop if you only have one)
 *   alt          – short description of the banner
 *   buttonLabel  – text on the button at the bottom centre of the banner
 *   pdf          – button opens this PDF in a new tab
 *   action       – 'grandSunday' opens the Grand Sunday Breakfast menu popup instead
 *
 * Order here = order they appear. To remove a banner, delete its { … } block.
 */
export const PROMOS = [
  {
    desktop: '/promos/grand-sunday-desktop.webp',
    mobile: '/promos/grand-sunday-mobile.webp',
    alt: 'Grand Sunday Breakfast – every Sunday 9 AM at Kappa Chakka Kandhari',
    buttonLabel: 'Menu',
    action: 'grandSunday',
  },
  {
    desktop: '/promos/theenmura-desktop.jpeg', // ← your Theenmura banner (wide)
    mobile: '/promos/theenmura-mobile.jpeg', //   ← phone version (same file is fine if you only have one)
    alt: 'Theenmura at Kappa Chakka Kandhari',
    buttonLabel: 'Menu',
    pdf: MENU_PDF, // ← change to '/menus/theenmura-menu.pdf' if it has its own menu
    hideButton: true,
  },
]
