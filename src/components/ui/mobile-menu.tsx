import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Button } from '@/components/ui/button'
import { NAV_LINKS, SOCIAL_LINKS } from '@/consts'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  ArrowRight01Icon,
  Cancel01Icon,
  Menu01Icon,
} from '@hugeicons/core-free-icons'

const MobileMenu = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [isRendered, setIsRendered] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (isOpen) {
      setIsRendered(true)
      let frame2 = 0
      const frame1 = requestAnimationFrame(() => {
        frame2 = requestAnimationFrame(() => {
          setIsVisible(true)
        })
      })
      return () => {
        cancelAnimationFrame(frame1)
        cancelAnimationFrame(frame2)
      }
    }

    setIsVisible(false)
    const timer = window.setTimeout(() => {
      setIsRendered(false)
    }, 300)
    return () => window.clearTimeout(timer)
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="icon"
        className="md:hidden"
        title={isOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <HugeiconsIcon
          icon={isOpen ? Cancel01Icon : Menu01Icon}
          className="size-5 transition-transform duration-200 ease-out"
        />
      </Button>

      {mounted &&
        isRendered &&
        createPortal(
          <div
            className="fixed inset-0 z-50 md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            {/* Backdrop */}
            <div
              className={`bg-background/80 fixed inset-0 backdrop-blur-md transition-opacity duration-300 ease-out motion-reduce:transition-none ${
                isVisible ? 'opacity-100' : 'opacity-0'
              }`}
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
            />

            {/* Full-width drawer panel */}
            <div
              className={`bg-background relative z-10 flex h-full flex-col justify-between px-4 py-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                isVisible ? 'translate-x-0' : 'translate-x-full'
              }`}
            >
              <div className="flex flex-col gap-6">
                <div className="border-border/40 flex items-center justify-between border-b pb-3">
                  <span className="font-gambarino text-xl font-medium">
                    Menu
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Close navigation menu"
                    onClick={() => setIsOpen(false)}
                  >
                    <HugeiconsIcon icon={Cancel01Icon} className="size-5" />
                  </Button>
                </div>

                <nav aria-label="Mobile links">
                  <ul className="divide-border/40 flex flex-col divide-y">
                    {NAV_LINKS.map((item, index) => (
                      <li
                        key={item.href}
                        style={{
                          transitionDelay: isVisible
                            ? `${75 + index * 40}ms`
                            : '0ms',
                        }}
                        className={`transition-all duration-300 ease-out motion-reduce:transition-none ${
                          isVisible
                            ? 'translate-x-0 opacity-100'
                            : 'translate-x-4 opacity-0'
                        }`}
                      >
                        <a
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className="group flex items-center justify-between py-3.5 text-2xl font-medium transition-colors hover:text-red-600 dark:hover:text-red-400"
                        >
                          <span className="font-gambarino">{item.label}</span>
                          <HugeiconsIcon
                            icon={ArrowRight01Icon}
                            className="text-muted-foreground size-5 transition-transform group-hover:translate-x-1"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>

              <div
                style={{
                  transitionDelay: isVisible ? '220ms' : '0ms',
                }}
                className={`border-border/40 flex flex-wrap items-center justify-between gap-3 border-t pt-4 transition-all duration-300 ease-out motion-reduce:transition-none ${
                  isVisible
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-2 opacity-0'
                }`}
              >
                <span className="text-muted-foreground text-xs">
                  Follow along
                </span>
                <div className="flex items-center gap-4 text-sm">
                  {SOCIAL_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : '_self'}
                      rel={
                        link.href.startsWith('http')
                          ? 'noopener noreferrer'
                          : undefined
                      }
                      onClick={() => setIsOpen(false)}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}

export default MobileMenu
