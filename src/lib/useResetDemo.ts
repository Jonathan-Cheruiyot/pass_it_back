import { useEffect, useState } from 'react'
import { usePassItBack } from '@/store/StoreProvider'

/** Reset the demo and announce it briefly ("Demo reset") in a polite live region. */
export function useResetDemo(): { reset: () => void; message: string } {
  const { resetDemo } = usePassItBack()
  const [message, setMessage] = useState('')
  useEffect(() => {
    if (!message) return
    const t = setTimeout(() => setMessage(''), 3000)
    return () => clearTimeout(t)
  }, [message])
  return {
    reset: () => {
      resetDemo()
      setMessage('Demo reset')
    },
    message,
  }
}
