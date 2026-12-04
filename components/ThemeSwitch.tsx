'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { Check, Monitor, Moon, Sun } from 'lucide-react'

const options = [
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'dark', label: 'Dark', Icon: Moon },
  { value: 'system', label: 'System', Icon: Monitor },
] as const

const ThemeSwitch = () => {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme, resolvedTheme } = useTheme()

  // The resolved theme is only known on the client.
  useEffect(() => setMounted(true), [])

  const TriggerIcon = mounted && resolvedTheme === 'dark' ? Moon : Sun

  return (
    <Menu as="div" className="relative">
      <MenuButton
        aria-label="Toggle theme"
        className="text-muted hover:text-fg hover:bg-surface rounded-control inline-flex h-9 w-9 items-center justify-center transition-colors"
      >
        {mounted ? (
          <TriggerIcon className="h-5 w-5" aria-hidden="true" />
        ) : (
          <span className="h-5 w-5" />
        )}
      </MenuButton>
      <MenuItems
        transition
        anchor={{ to: 'bottom end', gap: 8 }}
        className="border-border bg-bg rounded-control z-60 w-36 border p-1 shadow-lg transition focus:outline-none data-closed:opacity-0"
      >
        {options.map(({ value, label, Icon }) => {
          const selected = mounted && theme === value
          return (
            <MenuItem key={value}>
              <button
                type="button"
                onClick={() => setTheme(value)}
                className={`data-focus:bg-surface rounded-control flex w-full items-center gap-2 px-2 py-1.5 text-sm ${
                  selected ? 'text-accent font-medium' : 'text-fg'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span className="flex-1 text-left">{label}</span>
                {selected && (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">(selected)</span>
                  </>
                )}
              </button>
            </MenuItem>
          )
        })}
      </MenuItems>
    </Menu>
  )
}

export default ThemeSwitch
