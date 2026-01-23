import { useState } from 'react'

export function useApi(apiFunction) {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  const execute = async () => {
    setLoading(true)
    setResult(null)

    const response = await apiFunction()
    
    setResult(response)
    setLoading(false)
  }

  return { loading, result, execute }
}
