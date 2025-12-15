import { useState } from 'react'
import { useBarikoi } from '../hooks/useBarikoi'

export const SearchPlaceExample = () => {
  const { client, error: clientError } = useBarikoi()
  const [query, setQuery] = useState('Dhaka')
  const [results, setResults] = useState<any[]>([])
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSearch = async () => {
    if (!client || !query.trim()) return

    setLoading(true)
    setError(null)

    try {
      const response = await client.searchPlace({
        q: query,
      })

      if (response.data?.places) {
        setResults(response.data.places)
        setSessionId(response.data.session_id || null)
      } else {
        setResults([])
        setSessionId(null)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search places')
      setResults([])
      setSessionId(null)
    } finally {
      setLoading(false)
    }
  }

  if (clientError) {
    return <div style={{ color: 'red' }}>Error: {clientError}</div>
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px' }}>
      <h2>Search Place</h2>
      <p>Search for places and get session IDs for tracking</p>
      
      <div style={{ marginBottom: '10px' }}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a place..."
          style={{ 
            padding: '8px', 
            width: '70%', 
            marginRight: '10px',
            fontSize: '16px'
          }}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button 
          onClick={handleSearch} 
          disabled={loading || !query.trim()}
          style={{ 
            padding: '8px 16px', 
            fontSize: '16px',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Searching...' : 'Search'}
        </button>
      </div>

      {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}

      {sessionId && (
        <div style={{ 
          padding: '10px', 
          marginBottom: '10px',
          backgroundColor: '#e7f3ff',
          border: '1px solid #b3d9ff',
          borderRadius: '4px',
          color: 'black'
        }}>
          <strong>Session ID:</strong> {sessionId}
        </div>
      )}

      {results.length > 0 && (
        <div style={{ color: 'black' }}>
          <h3>Results ({results.length}):</h3>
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
                <strong>{place.address}</strong>
                {place.place_code && (
                  <div style={{ marginTop: '5px', fontSize: '14px', color: '#666' }}>
                    Place Code: {place.place_code}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {!loading && results.length === 0 && query && !error && (
        <div>No results found</div>
      )}
    </div>
  )
}
