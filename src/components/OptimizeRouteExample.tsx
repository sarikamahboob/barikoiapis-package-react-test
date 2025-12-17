import { useState } from 'react'
import { useBarikoi } from '../hooks/useBarikoi'

export const OptimizeRouteExample = () => {
  const { client, error: clientError } = useBarikoi()
  const [source, setSource] = useState('23.8103,90.4125')
  const [destination, setDestination] = useState('23.7461,90.3742')
  const [waypoints, setWaypoints] = useState('23.7808,90.4172;23.7937,90.4066')
  const [profile, setProfile] = useState('car')
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleOptimize = async () => {
    if (!client) return

    if (!source.trim() || !destination.trim()) {
      setError('Please provide source and destination')
      return
    }

    setLoading(true)
    setError(null)

    try {
      // Parse waypoints
      const waypointList = waypoints
        .split(';')
        .filter(wp => wp.trim())
        .map((wp, index) => ({
          id: index + 1,
          point: wp.trim(),
        }))

      const response = await client.optimizeRoute({
        source: source.trim(),
        destination: destination.trim(),
        profile: profile as 'car' | 'bike' | 'foot', // Note: motorcycle is not valid for optimizeRoute
        geo_points: waypointList, // Always pass an array (empty if no waypoints)
      })

      if (response.data?.paths && response.data.paths.length > 0) {
        setResult(response.data)
      } else {
        setError('No route data returned')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to optimize route')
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
      <h2>Optimize Route</h2>
      <p>Optimize routes through multiple waypoints (format: latitude,longitude)</p>
      
      <div style={{ marginBottom: '15px' }}>
        <div style={{ marginBottom: '10px' }}>
          <label style={{ display: 'block', marginBottom: '4px' }}>Source (lat,lon):</label>
          <input
            type="text"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            placeholder="23.8103,90.4125"
            style={{ padding: '8px', width: '100%', fontSize: '16px' }}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label style={{ display: 'block', marginBottom: '4px' }}>Destination (lat,lon):</label>
          <input
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="23.7461,90.3742"
            style={{ padding: '8px', width: '100%', fontSize: '16px' }}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label style={{ display: 'block', marginBottom: '4px' }}>
            Waypoints (lat,lon;lat,lon) - Optional:
          </label>
          <input
            type="text"
            value={waypoints}
            onChange={(e) => setWaypoints(e.target.value)}
            placeholder="23.7808,90.4172;23.7937,90.4066"
            style={{ padding: '8px', width: '100%', fontSize: '16px' }}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label style={{ display: 'block', marginBottom: '4px' }}>Profile:</label>
          <select
            value={profile}
            onChange={(e) => setProfile(e.target.value)}
            style={{ padding: '8px', width: '100%', fontSize: '16px' }}
          >
            <option value="car">Car</option>
            <option value="bike">Bike</option>
            <option value="foot">Foot</option>
            <option value="motorcycle">Motorcycle</option>
          </select>
        </div>

        <button 
          onClick={handleOptimize} 
          disabled={loading}
          style={{ 
            padding: '10px 20px', 
            fontSize: '16px',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Optimizing...' : 'Optimize Route'}
        </button>
      </div>

      {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}

      {result && result.paths && result.paths.length > 0 && (
        <div style={{ 
          padding: '15px', 
          border: '1px solid #ddd',
          borderRadius: '4px',
          backgroundColor: '#f9f9f9',
          color: 'black'
        }}>
          <h3>Optimized Route:</h3>
          {result.paths[0].distance && (
            <p><strong>Distance:</strong> {(result.paths[0].distance / 1000).toFixed(2)} km</p>
          )}
          {result.paths[0].time && (
            <p><strong>Time:</strong> {(result.paths[0].time / 1000 / 60).toFixed(2)} minutes</p>
          )}
          {result.paths[0].weight && (
            <p><strong>Weight:</strong> {result.paths[0].weight}</p>
          )}
          {result.info?.took && (
            <p><strong>Processing Time:</strong> {result.info.took}ms</p>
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
