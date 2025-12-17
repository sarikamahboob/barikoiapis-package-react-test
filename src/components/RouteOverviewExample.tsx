import { useState } from 'react'
import { useBarikoi } from '../hooks/useBarikoi'

export const RouteOverviewExample = () => {
  const { client, error: clientError } = useBarikoi()
  const [startLat, setStartLat] = useState('23.8103')
  const [startLon, setStartLon] = useState('90.4125')
  const [endLat, setEndLat] = useState('23.7461')
  const [endLon, setEndLon] = useState('90.3742')
  const [profile, setProfile] = useState('foot')
  const [geometries, setGeometries] = useState('polyline')
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleGetOverview = async () => {
    if (!client) return

    const startLatNum = parseFloat(startLat)
    const startLonNum = parseFloat(startLon)
    const endLatNum = parseFloat(endLat)
    const endLonNum = parseFloat(endLon)

    if (isNaN(startLatNum) || isNaN(startLonNum) || isNaN(endLatNum) || isNaN(endLonNum)) {
      setError('Please enter valid coordinates')
      return
    }

    setLoading(true)
    setError(null)

    try {
      // Format: "lon,lat;lon,lat"
      const coordinates = `${startLonNum},${startLatNum};${endLonNum},${endLatNum}`

      const response = await client.routeOverview(coordinates, {
        // profile: profile as 'car' | 'foot',
        geometries: geometries as 'polyline' | 'polyline6' | 'geojson',
      })

      if (response.data?.routes && response.data.routes.length > 0) {
        setResult(response.data)
      } else {
        setError('No route data returned')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get route overview')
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
      <h2>Route Overview</h2>
      <p>Get basic route information between two points (format: lon,lat;lon,lat)</p>
      
      <div style={{ marginBottom: '15px' }}>
        <h3>Start Point:</h3>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '4px' }}>Latitude:</label>
            <input
              type="number"
              value={startLat}
              onChange={(e) => setStartLat(e.target.value)}
              style={{ padding: '8px', width: '100%', fontSize: '16px' }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '4px' }}>Longitude:</label>
            <input
              type="number"
              value={startLon}
              onChange={(e) => setStartLon(e.target.value)}
              style={{ padding: '8px', width: '100%', fontSize: '16px' }}
            />
          </div>
        </div>

        <h3>End Point:</h3>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '4px' }}>Latitude:</label>
            <input
              type="number"
              value={endLat}
              onChange={(e) => setEndLat(e.target.value)}
              style={{ padding: '8px', width: '100%', fontSize: '16px' }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '4px' }}>Longitude:</label>
            <input
              type="number"
              value={endLon}
              onChange={(e) => setEndLon(e.target.value)}
              style={{ padding: '8px', width: '100%', fontSize: '16px' }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '4px' }}>Profile:</label>
            <select
              value={profile}
              onChange={(e) => setProfile(e.target.value)}
              style={{ padding: '8px', width: '100%', fontSize: '16px' }}
            >
              <option value="car">Car</option>
              <option value="foot">Foot</option>
              <option value="motorcycle">Motorcycle</option>
              <option value="bike">Bike</option>
            </select>
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '4px' }}>Geometry Format:</label>
            <select
              value={geometries}
              onChange={(e) => setGeometries(e.target.value)}
              style={{ padding: '8px', width: '100%', fontSize: '16px' }}
            >
              <option value="polyline">Polyline</option>
              <option value="polyline6">Polyline6</option>
              <option value="geojson">GeoJSON</option>
            </select>
          </div>
        </div>

        <button 
          onClick={handleGetOverview} 
          disabled={loading}
          style={{ 
            padding: '10px 20px', 
            fontSize: '16px',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Loading...' : 'Get Route Overview'}
        </button>
      </div>

      {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}

      {result && result.routes && result.routes.length > 0 && (
        <div style={{ 
          padding: '15px', 
          border: '1px solid #ddd',
          borderRadius: '4px',
          backgroundColor: '#f9f9f9',
          color: 'black'
        }}>
          <h3>Route Overview:</h3>
          {result.routes[0].distance && (
            <p><strong>Distance:</strong> {(result.routes[0].distance / 1000).toFixed(2)} km</p>
          )}
          {result.routes[0].duration && (
            <p><strong>Duration:</strong> {(result.routes[0].duration / 60).toFixed(0)} minutes</p>
          )}
          {result.routes[0].weight && (
            <p><strong>Weight:</strong> {result.routes[0].weight}</p>
          )}
          {result.code && (
            <p><strong>Code:</strong> {result.code}</p>
          )}
          {result.routes[0].legs && (
            <div style={{ marginTop: '10px' }}>
              <strong>Legs:</strong>
              {result.routes[0].legs.map((leg: any, idx: number) => (
                <div key={idx} style={{ marginLeft: '20px', fontSize: '14px' }}>
                  Leg {idx + 1}: {(leg.distance / 1000).toFixed(2)} km, {(leg.duration / 60).toFixed(0)} min
                </div>
              ))}
            </div>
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
