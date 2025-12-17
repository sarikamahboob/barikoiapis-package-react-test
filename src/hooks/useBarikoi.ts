import { BarikoiClient, createBarikoiClient } from 'barikoiapis'
import { useEffect, useState } from 'react'


export const useBarikoi = () => {
  const [client, setClient] = useState<BarikoiClient | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Support both Vite (VITE_) and CRA (REACT_APP_) prefixes
    const apiKey = 
      (import.meta.env.VITE_BARIKOI_API_KEY ?? '') 

    if (!apiKey) {
      setError('Barikoi API key is not set. Please add VITE_BARIKOI_API_KEY (Vite) or REACT_APP_BARIKOI_API_KEY (CRA) to your .env file')
      return
    }

    try {
      const barikoiClient = createBarikoiClient({
        apiKey: apiKey,
        baseUrl: 'https://barikoi.xyz',
        timeout: 5000
      })
      setClient(barikoiClient)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to initialize Barikoi client')
    }
  }, [])

  return { client, error }
}
