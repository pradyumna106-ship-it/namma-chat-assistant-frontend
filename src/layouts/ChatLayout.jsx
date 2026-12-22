import { useEffect, useRef } from 'react'

export function ChatLayout({ sidebar, sidebarOpen, drawer, closeDrawer, header, children }) {
  const dialog = useRef(null)
  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)')
    const closeOnDesktop = () => { if (media.matches && dialog.current?.open) closeDrawer() }
    media.addEventListener('change', closeOnDesktop)
    if (drawer && !media.matches && !dialog.current?.open) dialog.current?.showModal()
    if (!drawer) dialog.current?.close()
    return () => media.removeEventListener('change', closeOnDesktop)
  }, [drawer, closeDrawer])
  return <>
    <aside className={`hidden shrink-0 border-r border-line bg-side transition-[width] lg:block ${sidebarOpen ? 'w-[269px]' : 'w-0 overflow-hidden border-r-0'}`} inert={!sidebarOpen}>{sidebar}</aside>
    <dialog ref={dialog} aria-label="Chat sidebar" onCancel={closeDrawer} onClick={event => { if (event.target === event.currentTarget) closeDrawer() }}
      className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-[min(85vw,269px)] max-w-none border-r border-line bg-side text-ink shadow-2xl backdrop:bg-[#0b191465]">{drawer && sidebar}</dialog>
    <main className="flex min-w-0 flex-1 flex-col bg-canvas">{header}{children}</main>
  </>
}
