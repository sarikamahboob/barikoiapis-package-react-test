import { useState } from 'react'
import { useBarikoi } from '../hooks/useBarikoi'

export const NearbyExample = () => {
  const { client, error: clientError } = useBarikoi()
  const [latitude, setLatitude] = useState('23.8103')
  const [longitude, setLongitude] = useState('90.4125')
  const [radius, setRadius] = useState('0.5')
  const [limit, setLimit] = useState('10')
  const [results, setResults] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSearch = async () => {
    if (!client) return

    const lat = parseFloat(latitude)
    const lon = parseFloat(longitude)
    const rad = parseFloat(radius)
    const lim = parseInt(limit)

    if (isNaN(lat) || isNaN(lon)) {
      setError('Please enter valid coordinates')
      return
    }

    if (isNaN(rad) || rad < 0.1 || rad > 100) {
      setError('Radius must be between 0.1 and 100 km')
      return
    }

    if (isNaN(lim) || lim < 1 || lim > 100) {
      setError('Limit must be between 1 and 100')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await client.nearby({
        latitude: lat,
        longitude: lon,
        radius: rad,
        limit: lim,
      })

      if (response.data?.places) {
        setResults(response.data.places)
      } else {
        setResults([])
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to find nearby places')
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  if (clientError) {
    return <div style={{ color: 'red' }}>Error: {clientError}</div>
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px' }}>
      <h2>Nearby Places</h2>
      <p>Find places within a specified radius</p>
      
      <div style={{ marginBottom: '15px' }}>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '4px' }}>Latitude:</label>
            <input
              type="number"
              value={latitude}
              onChange={(e) => setLatitude(e.target.value)}
              placeholder="23.8103"
              style={{ padding: '8px', width: '100%', fontSize: '16px' }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '4px' }}>Longitude:</label>
            <input
              type="number"
              value={longitude}
              onChange={(e) => setLongitude(e.target.value)}
              placeholder="90.4125"
              style={{ padding: '8px', width: '100%', fontSize: '16px' }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '4px' }}>Radius (km):</label>
            <input
              type="number"
              value={radius}
              onChange={(e) => setRadius(e.target.value)}
              placeholder="0.5"
              min="0.1"
              max="100"
              step="0.1"
              style={{ padding: '8px', width: '100%', fontSize: '16px' }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '4px' }}>Limit:</label>
            <input
              type="number"
              value={limit}
              onChange={(e) => setLimit(e.target.value)}
              placeholder="10"
              min="1"
              max="100"
              style={{ padding: '8px', width: '100%', fontSize: '16px' }}
            />
          </div>
        </div>

        <button 
          onClick={handleSearch} 
          disabled={loading}
          style={{ 
            padding: '10px 20px', 
            fontSize: '16px',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Searching...' : 'Find Nearby Places'}
        </button>
      </div>

      {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}

      {results.length > 0 && (
        <div style={{ color: 'black' }}>
          <h3>Nearby Places ({results.length}):</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {results.map((place, index) => (
              <li 
                key={index} 
                style={{ 
                  padding: '10px', 
                  marginBottom: '8px', 
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  backgroundColor: '#f9f9f9',
                  color: 'black'
                }}
              >
                <strong>{place.name || place.Address || 'Unknown'}</strong>
                {place.distance_in_meters && (
                  <div style={{ marginTop: '5px', fontSize: '14px', color: '#666' }}>
                    Distance: {place.distance_in_meters}m
                  </div>
                )}
                {place.pType && (
                  <div style={{ fontSize: '14px', color: '#666' }}>
                    Type: {place.pType} {place.subType && `- ${place.subType}`}
                  </div>
                )}
                {place.latitude && place.longitude && (
                  <div style={{ fontSize: '14px', color: '#666' }}>
                    Location: ({place.latitude}, {place.longitude})
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {!loading && results.length === 0 && !error && (
        <div>No nearby places found</div>
      )}
    </div>
  )
}
