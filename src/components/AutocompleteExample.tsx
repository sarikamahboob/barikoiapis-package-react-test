import { useState } from 'react'
import { useBarikoi } from '../hooks/useBarikoi'

export const AutocompleteExample = () => {
  const { client, error: clientError } = useBarikoi()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSearch = async () => {
    if (!client || !query.trim()) return

    setLoading(true)
    setError(null)

    try {
      const response = await client.autocomplete({
        q: query,
        country_code: 'bd'
      })

      if (response.data?.places) {
        console.log(response.data.places)
        setResults(response.data.places)
      } else {
        setResults([])
      }
    } catch (err) {
      console.log(err)
      setError(err instanceof Error ? err.message : 'Failed to search places')
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  if (clientError) {
    return <div style={{ color: 'red' }}>Error: {clientError}</div>
  }

  return (
    <div style={{ padding: '20px', maxWidth: '600px' }}>
      <h2>Autocomplete Search</h2>
      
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

      {results.length > 0 && (
        <div className='text-black dark:text-white'>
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
                {place.area && <div>Area: {place.area}</div>}
                {place.city && <div>City: {place.city}</div>}
                {place.latitude && place.longitude && (
                  <div>Location: {place.latitude}, {place.longitude}</div>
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
