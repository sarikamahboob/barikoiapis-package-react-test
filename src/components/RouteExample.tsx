import { useState } from 'react'
import { useBarikoi } from '../hooks/useBarikoi'

export const RouteExample = () => {
  const { client, error: clientError } = useBarikoi()
  const [startLat, setStartLat] = useState('23.7916')
  const [startLon, setStartLon] = useState('90.3656')
  const [endLat, setEndLat] = useState('23.7847')
  const [endLon, setEndLon] = useState('90.3676')
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleCalculateRoute = async () => {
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
      const response = await client.calculateRoute(
        {
          data: {
            start: {
              latitude: startLatNum,
              longitude: startLonNum
            },
            destination: {
              latitude: endLatNum,
              longitude: endLonNum
            }
          }
        },
        {
          type: 'gh',
          profile: 'motorcycle',
          // country_code: 'bd'
        }
      )

      if (response.data) {
        setResult(response.data)
      } else {
        setError('No route data returned')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to calculate route')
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
      <h2>Calculate Route</h2>
      <p>Calculate route between two points</p>
      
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

        <button 
          onClick={handleCalculateRoute} 
          disabled={loading}
          style={{ 
            padding: '10px 20px', 
            fontSize: '16px',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Calculating...' : 'Calculate Route'}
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
          <h3>Route Information:</h3>
          {result.paths && result.paths.length > 0 && (
            <div>
              <p><strong>Distance:</strong> {result.paths[0].distance} meters</p>
              <p><strong>Time:</strong> {result.paths[0].time} seconds</p>
              {result.paths[0].details && (
                <details style={{ marginTop: '10px' }}>
                  <summary>Route Details</summary>
                  <pre style={{ fontSize: '12px', overflow: 'auto', marginTop: '10px' }}>
                    {JSON.stringify(result.paths[0].details, null, 2)}
                  </pre>
                </details>
              )}
            </div>
          )}
          <details style={{ marginTop: '10px' }}>
            <summary>Full Response</summary>
            <pre style={{ fontSize: '12px', overflow: 'auto', marginTop: '10px' }}>
              {JSON.stringify(result, null, 2)}
            </pre>
          </details>
        </div>
      )}
    </div>
  )
}
