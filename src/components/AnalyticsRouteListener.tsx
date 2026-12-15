'use client'

import { usePathname, useSearchParams } from 'next/navigation'
import { useEffect, useRef } from 'react'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
  }
}

export default function AnalyticsRouteListener() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const previousUrl = useRef<string | null>(null)

  useEffect(() => {
    const pageLocation = window.location.href
    const pagePath = `${window.location.pathname}${window.location.search}`

    // The GA config call and the Meta base code already send the first page view.
    if (previousUrl.current === null || previousUrl.current === pageLocation) {
      previousUrl.current = pageLocation
      return
    }

    const pageReferrer = previousUrl.current
    previousUrl.current = pageLocation

    window.gtag?.('event', 'page_view', {
      page_path: pagePath,
      page_location: pageLocation,
      page_title: document.title,
      page_referrer: pageReferrer,
    })
    window.fbq?.('track', 'PageView')
  }, [pathname, searchParams])

  return null
}
