import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { analytics }   from './useAnalytics'

export function usePageTracking() {
  const location = useLocation()
  useEffect(() => {
    const timer = setTimeout(() => {
      analytics.pageView(location.pathname + location.search)
    }, 100)
    return () => clearTimeout(timer)
  }, [location])
}
