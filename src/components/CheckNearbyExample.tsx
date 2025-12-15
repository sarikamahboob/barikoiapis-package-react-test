import { useState } from 'react'
import { useBarikoi } from '../hooks/useBarikoi'

export const CheckNearbyExample = () => {
  const { client, error: clientError } = useBarikoi()
  const [currentLat, setCurrentLat] = useState('23.8103')
  const [currentLon, setCurrentLon] = useState('90.4125')
  const [destLat, setDestLat] = useState('23.8159')
  const [destLon, setDestLon] = useState('90.4086')
  const [radius, setRadius] = useState('1000')
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleCheck = async () => {
    if (!client) return

    const currLat = parseFloat(currentLat)
    const currLon = parseFloat(currentLon)
    const destLatNum = parseFloat(destLat)
    const destLonNum = parseFloat(destLon)
    const rad = parseInt(radius)

    if (isNaN(currLat) || isNaN(currLon) || isNaN(destLatNum) || isNaN(destLonNum)) {
      setError('Please enter valid coordinates')
      return
    }

    if (isNaN(rad) || rad < 1) {
      setError('Radius must be a positive number (in meters)')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await client.checkNearby({
        current_latitude: currLat,
        current_longitude: currLon,
        destination_latitude: destLatNum,
        destination_longitude: destLonNum,
        radius: rad,
      })

      console.log(response)
      if (response.data) {
        setResult(response.data)
      } else {
        setError('No data returned')
      }
    } catch (err) {
      console.log(err)
      setError(err instanceof Error ? err.message : 'Failed to check nearby')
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
      <h2>Check Nearby</h2>
      <p>Check if a destination location is within a specified radius of a current location</p>
      
      <div style={{ marginBottom: '15px' }}>
        <h3>Current Location:</h3>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '4px' }}>Latitude:</label>
            <input
              type="number"
              value={currentLat}
              onChange={(e) => setCurrentLat(e.target.value)}
              style={{ padding: '8px', width: '100%', fontSize: '16px' }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '4px' }}>Longitude:</label>
            <input
              type="number"
              value={currentLon}
              onChange={(e) => setCurrentLon(e.target.value)}
              style={{ padding: '8px', width: '100%', fontSize: '16px' }}
            />
          </div>
        </div>

        <h3>Destination Location:</h3>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '4px' }}>Latitude:</label>
            <input
              type="number"
              value={destLat}
              onChange={(e) => setDestLat(e.target.value)}
              style={{ padding: '8px', width: '100%', fontSize: '16px' }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '4px' }}>Longitude:</label>
            <input
              type="number"
              value={destLon}
              onChange={(e) => setDestLon(e.target.value)}
              style={{ padding: '8px', width: '100%', fontSize: '16px' }}
            />
          </div>
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label style={{ display: 'block', marginBottom: '4px' }}>Radius (meters):</label>
          <input
            type="number"
            value={radius}
            onChange={(e) => setRadius(e.target.value)}
            placeholder="1000"
            min="1"
            style={{ padding: '8px', width: '100%', fontSize: '16px' }}
          />
        </div>

        <button 
          onClick={handleCheck} 
          disabled={loading}
          style={{ 
            padding: '10px 20px', 
            fontSize: '16px',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Checking...' : 'Check Nearby'}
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
          <h3>Result:</h3>
          <pre style={{ fontSize: '14px', overflow: 'auto' }}>
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}
    </div>
  )
}
