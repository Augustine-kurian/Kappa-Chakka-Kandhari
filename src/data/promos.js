/*
 * Popup banners – shown ONE AFTER ANOTHER (first on page load, next after the visitor closes it).
 * Images live in /public/promos/  → refer to them as '/promos/your-file.jpg'
 *
 *   desktop      – wide image, shown on screens 768px and wider
 *   mobile       – tall image for phones (use the same file as desktop if you only have one)
 *   alt          – short description of the banner
 *   buttonLabel  – text on the button at the bottom centre of the banner
 *   menuImage    – button opens this menu IMAGE in a popup with a close (×) icon
 *   pdf          – (alternative) button opens this PDF in a new tab
 *   action       – (alternative) 'grandSunday' opens the Grand Sunday Breakfast menu image
 *   hideButton   – true = no button on this banner
 *
 * Order here = order they appear. To remove a banner, delete its { … } block.
 */
export const PROMOS = [
  {
    desktop: '/promos/theenmura-desktop.jpeg',
    mobile: '/promos/theenmura-mobile.jpeg',
    alt: 'Theenmura at Kappa Chakka Kandhari',
    buttonLabel: 'Menu',
    menuImage: '/promos/theenmura-menu.jpeg', // ← the menu image shown when "Menu" is clicked
  },

  // Grand Sunday banner – removed for now. To bring it back, remove the // at the start of the 7 lines below:
  // {
  //   desktop: '/promos/grand-sunday-desktop.webp',
  //   mobile: '/promos/grand-sunday-mobile.webp',
  //   alt: 'Grand Sunday Breakfast – every Sunday 9 AM at Kappa Chakka Kandhari',
  //   buttonLabel: 'Menu',
  //   action: 'grandSunday',
  // },
]
