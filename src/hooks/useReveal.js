import { useEffect, useRef, useState } from 'react'

export default function useReveal(options = {}) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = ref.current

    if (!element) {
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -10% 0px',
        ...options,
      },
    )

    observer.observe(element)

    return () => observer.disconnect()
  // eslint-disable-next-line react-hooks/exhaustive-deps -- options are static per call site
  }, [])

  return { ref, isVisible }
}