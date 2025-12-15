import { useState } from 'react'
import { useBarikoi } from '../hooks/useBarikoi'

export const ReverseGeocodeExample = () => {
  const { client, error: clientError } = useBarikoi()
  const [latitude, setLatitude] = useState('23.8103')
  const [longitude, setLongitude] = useState('90.4125')
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleReverseGeocode = async () => {
    if (!client) return

    const lat = parseFloat(latitude)
    const lon = parseFloat(longitude)

    if (isNaN(lat) || isNaN(lon)) {
      setError('Please enter valid coordinates')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await client.reverseGeocode({
        latitude: lat,
        longitude: lon,
        country_code: 'bd'
      })

      if (response.data?.place) {
        setResult(response.data.place)
      } else {
        setError('No place data returned')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to reverse geocode')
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
      <h2>Reverse Geocode</h2>
      <p>Get address from coordinates</p>
      
      <div style={{ marginBottom: '10px' }}>
        <div style={{ marginBottom: '8px' }}>
          <label style={{ display: 'block', marginBottom: '4px' }}>Latitude:</label>
          <input
            type="number"
            value={latitude}
            onChange={(e) => setLatitude(e.target.value)}
            placeholder="23.8103"
            style={{ padding: '8px', width: '100%', fontSize: '16px' }}
          />
        </div>
        <div style={{ marginBottom: '8px' }}>
          <label style={{ display: 'block', marginBottom: '4px' }}>Longitude:</label>
          <input
            type="number"
            value={longitude}
            onChange={(e) => setLongitude(e.target.value)}
            placeholder="90.4125"
            style={{ padding: '8px', width: '100%', fontSize: '16px' }}
          />
        </div>
        <button 
          onClick={handleReverseGeocode} 
          disabled={loading}
          style={{ 
            padding: '8px 16px', 
            fontSize: '16px',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Loading...' : 'Get Address'}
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
          <h3>Address:</h3>
          <p><strong>{result.address}</strong></p>
          {result.area && <p>Area: {result.area}</p>}
          {result.city && <p>City: {result.city}</p>}
          {result.postCode && <p>Post Code: {result.postCode}</p>}
          {result.address_components && (
            <div>
              <h4>Address Components:</h4>
              <pre style={{ fontSize: '12px', overflow: 'auto' }}>
                {JSON.stringify(result.address_components, null, 2)}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
