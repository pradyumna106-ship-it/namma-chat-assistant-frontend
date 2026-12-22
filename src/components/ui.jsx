import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { iconButton } from './styles.js'

export function Brand({ hero = false }) {
  return <span className={hero
    ? 'relative grid size-[66px] shrink-0 place-items-center rounded-[21px] border border-[#bde4d3] bg-[#e5f6ed] text-[#087a60] shadow-[0_6px_18px_#16795b12] ring-[5px] ring-[#7ec7a21a]'
    : 'grid size-9 shrink-0 place-items-center rounded-[11px] bg-brand text-white'} aria-hidden="true">
    <svg width={hero ? 37 : 23} height={hero ? 37 : 23} viewBox="0 0 36 36" fill="none">
      <path d="M10.7 24.9c-2.2-1.8-3.5-4.3-3.5-7.1a10.7 10.7 0 0 1 21.4 0c0 5.5-4.8 10-10.7 10-1.1 0-2.2-.1-3.3-.4l-5.5 2 1.6-4.5Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round"/>
      <path d="M18 12.2c.6 3 2 4.4 5 5-3 .6-4.4 2-5 5-.6-3-2-4.4-5-5 3-.6 4.4-2 5-5Z" fill="currentColor"/>
      {hero && <path d="M29 4c.3 1.9 1 2.6 2.9 2.9C30 7.2 29.3 8 29 9.8c-.4-1.8-1.1-2.6-2.9-2.9C27.9 6.6 28.6 5.9 29 4Z" fill="currentColor"/>}
    </svg>
  </span>
}

export function Menu({ label, trigger, children, align = 'right', above = false, floating = false, className = iconButton }) {
  const [open, setOpen] = useState(false)
  const [position, setPosition] = useState({ top: 0, left: 0 })
  const root = useRef(null)
  const button = useRef(null)
  useEffect(() => {
    if (!open) return
    function outside(event) { if (!root.current?.contains(event.target)) setOpen(false) }
    function escape(event) {
      if (event.key === 'Escape') { setOpen(false); button.current?.focus(); event.stopPropagation() }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    const dismiss = () => setOpen(false)
    if (floating) window.addEventListener('scroll', dismiss, true)
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape); window.removeEventListener('scroll', dismiss, true) }
  }, [open, floating])
  return <div className="relative shrink-0" ref={root} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}>
    <button ref={button} type="button" className={className} aria-label={label} title={label} aria-expanded={open} onClick={event => {
      if (floating) {
        const rect = event.currentTarget.getBoundingClientRect()
        setPosition({ left: Math.max(8, rect.right - 192), top: rect.bottom + 108 < window.innerHeight ? rect.bottom : Math.max(8, rect.top - 104) })
      }
      setOpen(!open)
    }}>{trigger}</button>
    {open && <div style={floating ? position : undefined} className={`z-30 w-48 rounded-xl border border-line bg-panel p-1.5 shadow-lg ${floating ? 'fixed' : `absolute ${align === 'left' ? 'left-0' : 'right-0'} ${above ? 'bottom-full mb-1' : 'top-full mt-1'}`}`}
      onClick={event => { if (event.target.closest('button')) { setOpen(false); button.current?.focus() } }}>
      {children}
    </div>}
  </div>
}

export function Modal({ title, close, children }) {
  const dialog = useRef(null)
  useEffect(() => {
    const el = dialog.current
    el?.showModal()
    return () => el?.close()
  }, [])
  return <dialog ref={dialog} aria-label={title} onCancel={close}
    className="fixed inset-0 m-auto w-[min(92vw,450px)] rounded-2xl border border-line bg-panel p-5 text-ink shadow-2xl backdrop:bg-[#0b191465]">
    <div className="mb-3 flex items-center justify-between gap-3">
      <h2 className="font-display text-xl font-extrabold">{title}</h2>
      <button className={iconButton} aria-label="Close dialog" onClick={close}><X size={18}/></button>
    </div>
    {children}
  </dialog>
}
