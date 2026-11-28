import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { GRAND_SUNDAY_MENU } from '../data/site.js'
import './MenuModal.css'

const MenuModalCtx = createContext({ openMenu: () => {}, isMenuOpen: false })
export const useMenuModal = () => useContext(MenuModalCtx)

/**
 * Menu image popup, available anywhere in the app.
 *   openMenu()                         → Grand Sunday Breakfast menu (navbar link)
 *   openMenu('/promos/x.jpg', 'X menu') → any other menu image (e.g. from a promo banner)
 */
export function MenuModalProvider({ children }) {
  const [menu, setMenu] = useState(null) // { src, alt } while open
  const openMenu = useCallback((src, alt) => {
    setMenu({
      src: typeof src === 'string' ? src : GRAND_SUNDAY_MENU,
      alt: typeof src === 'string' ? alt || 'Menu' : 'Grand Sunday Breakfast menu',
    })
  }, [])
  const close = () => setMenu(null)
  const open = menu !== null

  // Esc to close + lock page scroll while open
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && close()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <MenuModalCtx.Provider value={{ openMenu, isMenuOpen: open }}>
      {children}
      {open && (
        <div className="menu-modal" onClick={close} role="dialog" aria-modal="true" aria-label={menu.alt}>
          <button className="modal-close" onClick={close} aria-label="Close">×</button>
          <div className="menu-modal__inner" onClick={(e) => e.stopPropagation()}>
            <img src={menu.src} alt={menu.alt} />
          </div>
        </div>
      )}
    </MenuModalCtx.Provider>
  )
}
