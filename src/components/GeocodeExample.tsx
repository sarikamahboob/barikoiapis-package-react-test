import { useState } from 'react'
import { useBarikoi } from '../hooks/useBarikoi'

export const GeocodeExample = () => {
  const { client, error: clientError } = useBarikoi()
  const [address, setAddress] = useState('Mirpur, Dhaka')
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleGeocode = async () => {
    if (!client || !address.trim()) return

    setLoading(true)
    setError(null)

    try {
      const response = await client.geocode(
        {}, // query params (empty, api_key is added automatically)
        {
          q: address, // body parameter
        }
      )

      if (response.data?.geocoded_address) {
        setResult(response.data.geocoded_address)
      } else {
        setError('No geocoded address returned')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to geocode address')
      setResult(null)
    } finally {
      setLoading(false)
    }
  }

  if (clientError) {
    return <div style={{ color: 'red' }}>Error: {clientError}</div>
  }

  return (
    <div style={{ padding: '20px', maxWidth: '600px' }}>
      <h2>Geocode (Rupantor)</h2>
      <p>Get coordinates from an address</p>
      
      <div style={{ marginBottom: '10px' }}>
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Enter an address..."
          style={{ 
            padding: '8px', 
            width: '70%', 
            marginRight: '10px',
            fontSize: '16px'
          }}
          onKeyPress={(e) => e.key === 'Enter' && handleGeocode()}
        />
        <button 
          onClick={handleGeocode} 
          disabled={loading || !address.trim()}
          style={{ 
            padding: '8px 16px', 
            fontSize: '16px',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Geocoding...' : 'Geocode'}
        </button>
      </div>

      {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}

      {result && (
        <div style={{ 
          padding: '15px', 
          border: '1px solid #ddd',
          borderRadius: '4px',
          backgroundColor: '#f9f9f9',
          color: 'black'
        }}>
          <h3>Geocoded Address:</h3>
          <p><strong>{result.Address || result.address || 'N/A'}</strong></p>
          {result.latitude && result.longitude && (
            <p>
              Coordinates: {result.latitude}, {result.longitude}
            </p>
          )}
          {result.area && <p>Area: {result.area}</p>}
          {result.city && <p>City: {result.city}</p>}
          {result.postCode && <p>Post Code: {result.postCode}</p>}
          <details style={{ marginTop: '10px' }}>
            <summary>Full Details</summary>
            <pre style={{ fontSize: '12px', overflow: 'auto', marginTop: '10px' }}>
              {JSON.stringify(result, null, 2)}
            </pre>
          </details>
        </div>
      )}
    </div>
  )
}
