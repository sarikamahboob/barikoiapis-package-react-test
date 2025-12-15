import { useState } from 'react'
import { useBarikoi } from '../hooks/useBarikoi'

export const SnapToRoadExample = () => {
  const { client, error: clientError } = useBarikoi()
  const [latitude, setLatitude] = useState('23.8103')
  const [longitude, setLongitude] = useState('90.4125')
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSnap = async () => {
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
      // Format: "latitude,longitude"
      const point = `${lat},${lon}`
      
      const response = await client.snapToRoad({
        point: point,
      })

      if (response.data) {
        setResult(response.data)
      } else {
        setError('No data returned')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to snap to road')
      setResult(null)
    } finally {
      setLoading(false)
    }
  }

  if (clientError) {
    return <div style={{ color: 'red' }}>Error: {clientError}</div>
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px' }}>
      <h2>Snap to Road</h2>
      <p>Snap GPS coordinates to the nearest road segment</p>
      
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

        <button 
          onClick={handleSnap} 
          disabled={loading}
          style={{ 
            padding: '10px 20px', 
            fontSize: '16px',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Snapping...' : 'Snap to Road'}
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
          <h3>Snapped Coordinates:</h3>
          {result.coordinates && (
            <p>
              <strong>Coordinates:</strong> [{result.coordinates.join(', ')}]
            </p>
          )}
          {result.distance !== undefined && (
            <p>
              <strong>Distance from original:</strong> {result.distance}m
            </p>
          )}
          {result.type && (
            <p>
              <strong>Type:</strong> {result.type}
            </p>
          )}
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
