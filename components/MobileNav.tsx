'use client'

import { Dialog, DialogPanel, DialogBackdrop } from '@headlessui/react'
import { Menu, X } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import NavLinks from './NavLinks'

const MobileNav = () => {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  // Close whenever the route changes (covers every way of navigating).
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
        className="text-muted hover:text-fg hover:bg-surface rounded-control inline-flex h-9 w-9 items-center justify-center transition-colors lg:hidden"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>
      {/* Headless UI Dialog: focus trap, Escape to close, scroll lock, focus return. */}
      <Dialog open={open} onClose={setOpen} className="relative z-60 lg:hidden">
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-black/40 transition-opacity data-closed:opacity-0"
        />
        <DialogPanel
          id="mobile-menu"
          transition
          className="border-border bg-surface fixed inset-y-0 right-0 z-70 flex w-full max-w-xs flex-col border-l p-4 shadow-xl transition-transform data-closed:translate-x-full"
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="text-muted px-3 text-sm font-medium">Menu</span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="text-muted hover:text-fg hover:bg-bg rounded-control inline-flex h-9 w-9 items-center justify-center transition-colors"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Primary">
            <NavLinks variant="mobile" onNavigate={() => setOpen(false)} />
          </nav>
        </DialogPanel>
      </Dialog>
    </>
  )
}

export default MobileNav
