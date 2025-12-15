import { useState } from 'react'
import { useBarikoi } from '../hooks/useBarikoi'

export const PlaceDetailsExample = () => {
  const { client, error: clientError } = useBarikoi()
  const [placeCode, setPlaceCode] = useState('')
  const [sessionId, setSessionId] = useState('')
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleGetDetails = async () => {
    if (!client || !placeCode.trim() || !sessionId.trim()) {
      setError('Please provide both Place Code and Session ID')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await client.placeDetails({
        place_code: placeCode,
        session_id: sessionId,
      })

      if (response.data?.place) {
        setResult(response.data.place)
      } else {
        setError('No place details returned')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get place details')
      setResult(null)
    } finally {
      setLoading(false)
    }
  }

  // Helper function to search and get place code and session ID
  const handleSearchAndGetDetails = async () => {
    if (!client || !placeCode.trim()) {
      setError('Please enter a search query first')
      return
    }

    setLoading(true)
    setError(null)

    try {
      // First search for the place
      const searchResponse = await client.searchPlace({
        q: placeCode,
      })

      if (searchResponse.data?.places && searchResponse.data.places.length > 0) {
        const firstPlace = searchResponse.data.places[0]
        setPlaceCode(firstPlace.place_code)
        setSessionId(searchResponse.data.session_id || '')
        
        // Then get details
        if (firstPlace.place_code && searchResponse.data.session_id) {
          const detailsResponse = await client.placeDetails({
            place_code: firstPlace.place_code,
            session_id: searchResponse.data.session_id,
          })

          if (detailsResponse.data?.place) {
            setResult(detailsResponse.data.place)
          }
        }
      } else {
        setError('No places found for the search query')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search and get details')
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
      <h2>Place Details</h2>
      <p>Get detailed information about a specific place using place code and session ID</p>
      
      <div style={{ marginBottom: '15px' }}>
        <div style={{ marginBottom: '10px' }}>
          <label style={{ display: 'block', marginBottom: '4px' }}>Search Query (to get Place Code & Session ID):</label>
          <input
            type="text"
            value={placeCode}
            onChange={(e) => setPlaceCode(e.target.value)}
            placeholder="e.g., Mirpur"
            style={{ 
              padding: '8px', 
              width: '70%', 
              marginRight: '10px',
              fontSize: '16px'
            }}
          />
          <button 
            onClick={handleSearchAndGetDetails} 
            disabled={loading || !placeCode.trim()}
            style={{ 
              padding: '8px 16px', 
              fontSize: '16px',
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? 'Searching...' : 'Search & Get Details'}
          </button>
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label style={{ display: 'block', marginBottom: '4px' }}>Place Code:</label>
          <input
            type="text"
            value={placeCode}
            onChange={(e) => setPlaceCode(e.target.value)}
            placeholder="Place code from search results"
            style={{ padding: '8px', width: '100%', fontSize: '16px' }}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label style={{ display: 'block', marginBottom: '4px' }}>Session ID:</label>
          <input
            type="text"
            value={sessionId}
            onChange={(e) => setSessionId(e.target.value)}
            placeholder="Session ID from search results"
            style={{ padding: '8px', width: '100%', fontSize: '16px' }}
          />
        </div>

        <button 
          onClick={handleGetDetails} 
          disabled={loading || !placeCode.trim() || !sessionId.trim()}
          style={{ 
            padding: '8px 16px', 
            fontSize: '16px',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Loading...' : 'Get Place Details'}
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
          <h3>Place Details:</h3>
          <p><strong>Address:</strong> {result.address || 'N/A'}</p>
          {result.place_code && <p><strong>Place Code:</strong> {result.place_code}</p>}
          {result.latitude && result.longitude && (
            <p>
              <strong>Coordinates:</strong> {result.latitude}, {result.longitude}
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
