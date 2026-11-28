import { useCallback, useEffect, useState } from 'react'
import { useMenuModal } from '../context/MenuModal.jsx'
import { PROMOS } from '../data/promos.js'
import './PromoBanner.css'

// true once the visitor has gone through all banners; resets on every page refresh / new visit
let finishedThisLoad = false
const FIRST_DELAY = 1200 // ms after the site opens
const NEXT_DELAY = 500 // ms between closing one banner and opening the next

/**
 * Promo popups from src/data/promos.js, shown ONE AFTER ANOTHER:
 * banner 1 opens on load → visitor closes it → banner 2 opens → …
 * The "Menu" button can open a menu image popup (menuImage), the Grand Sunday menu, or a PDF.
 * If a menu popup is open, the next banner waits until it is closed.
 */
export default function PromoBanner() {
  const [i, setI] = useState(0) // which banner
  const [show, setShow] = useState(false)
  const [pending, setPending] = useState(null) // next banner waiting to open
  const { openMenu, isMenuOpen } = useMenuModal()
  const n = PROMOS.length

  // first banner
  useEffect(() => {
    if (finishedThisLoad || !n) return
    const t = setTimeout(() => setShow(true), FIRST_DELAY)
    return () => clearTimeout(t)
  }, [n])

  // close the current banner and queue the next one (if any)
  const close = useCallback(() => {
    setShow(false)
    if (i + 1 < n) setPending(i + 1)
    else finishedThisLoad = true
  }, [i, n])

  // open the queued banner – but only once the Grand Sunday menu popup is closed
  useEffect(() => {
    if (pending == null || isMenuOpen) return
    const t = setTimeout(() => {
      setI(pending)
      setPending(null)
      setShow(true)
    }, NEXT_DELAY)
    return () => clearTimeout(t)
  }, [pending, isMenuOpen])

  // Esc closes
  useEffect(() => {
    if (!show) return
    const onKey = (e) => e.key === 'Escape' && close()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [show, close])

  // preload the next banner image so it opens instantly
  useEffect(() => {
    const next = PROMOS[i + 1]
    if (show && next) new Image().src = window.innerWidth >= 768 ? next.desktop : next.mobile
  }, [show, i])

  if (!show) return null
  const p = PROMOS[i]

  return (
    <div className="promo" onClick={close} role="dialog" aria-modal="true" aria-label={p.alt}>
      <div className="promo__box" onClick={(e) => e.stopPropagation()}>
        <button className="promo__close" onClick={close} aria-label="Close">×</button>

        <picture className="promo__slide" key={i}>
          <source media="(min-width: 768px)" srcSet={p.desktop} />
          <img src={p.mobile} alt={p.alt} />
        </picture>

        {!p.hideButton &&
          (p.pdf ? (
            // opens the PDF in a new tab and moves on to the next banner
            <a className="promo__menu-btn" href={p.pdf} target="_blank" rel="noreferrer" onClick={close}>
              {p.buttonLabel || 'Menu'}
            </a>
          ) : (
            <button
              className="promo__menu-btn"
              onClick={() => {
                close()
                if (p.menuImage) openMenu(p.menuImage, `${p.alt} – menu`) // menu image popup
                else if (p.action === 'grandSunday') openMenu() // Grand Sunday menu image
              }}
            >
              {p.buttonLabel || 'Menu'}
            </button>
          ))}
      </div>
    </div>
  )
}
