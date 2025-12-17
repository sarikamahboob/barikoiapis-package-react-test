import { useState } from 'react'
import { AutocompleteExample } from './components/AutocompleteExample'
import { ReverseGeocodeExample } from './components/ReverseGeocodeExample'
import { GeocodeExample } from './components/GeocodeExample'
import { RouteExample } from './components/RouteExample'
import { SearchPlaceExample } from './components/SearchPlaceExample'
import { PlaceDetailsExample } from './components/PlaceDetailsExample'
import { NearbyExample } from './components/NearbyExample'
import { CheckNearbyExample } from './components/CheckNearbyExample'
import { SnapToRoadExample } from './components/SnapToRoadExample'
import { OptimizeRouteExample } from './components/OptimizeRouteExample'
import { RouteOverviewExample } from './components/RouteOverviewExample'
import './App.css'

type ExampleType = 
  | 'autocomplete' 
  | 'reverse-geocode' 
  | 'geocode' 
  | 'route'
  | 'search-place'
  | 'place-details'
  | 'nearby'
  | 'check-nearby'
  | 'snap-to-road'
  | 'optimize-route'
  | 'route-overview'

function App() {
  const [activeExample, setActiveExample] = useState<ExampleType>('autocomplete')

  const examples = [
    { id: 'autocomplete' as ExampleType, name: 'Autocomplete', component: <AutocompleteExample /> },
    { id: 'reverse-geocode' as ExampleType, name: 'Reverse Geocode', component: <ReverseGeocodeExample /> },
    { id: 'geocode' as ExampleType, name: 'Geocode', component: <GeocodeExample /> },
    { id: 'search-place' as ExampleType, name: 'Search Place', component: <SearchPlaceExample /> },
    { id: 'place-details' as ExampleType, name: 'Place Details', component: <PlaceDetailsExample /> },
    { id: 'nearby' as ExampleType, name: 'Nearby', component: <NearbyExample /> },
    { id: 'check-nearby' as ExampleType, name: 'Check Nearby', component: <CheckNearbyExample /> },
    { id: 'snap-to-road' as ExampleType, name: 'Snap to Road', component: <SnapToRoadExample /> },
    { id: 'optimize-route' as ExampleType, name: 'Optimize Route', component: <OptimizeRouteExample /> },
    { id: 'route-overview' as ExampleType, name: 'Route Overview', component: <RouteOverviewExample /> },
    { id: 'route' as ExampleType, name: 'Calculate Route', component: <RouteExample /> },
  ]

  return (
    <div className="App">
      <header style={{ 
        padding: '20px', 
        backgroundColor: '#282c34', 
        color: 'white',
        marginBottom: '20px'
      }}>
        <h1>Barikoi API Testing - React Examples</h1>
        <p>Test the barikoiapis npm package in React</p>
      </header>

      <nav style={{ 
        padding: '10px 20px', 
        borderBottom: '1px solid #ddd',
        marginBottom: '20px',
        overflowX: 'auto'
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {examples.map((example) => (
            <button
              key={example.id}
              onClick={() => setActiveExample(example.id)}
              style={{
                padding: '8px 16px',
                fontSize: '14px',
                cursor: 'pointer',
                backgroundColor: activeExample === example.id ? '#007bff' : '#f0f0f0',
                color: activeExample === example.id ? 'white' : 'black',
                border: '1px solid #ddd',
                borderRadius: '4px',
                whiteSpace: 'nowrap'
              }}
            >
              {example.name}
            </button>
          ))}
        </div>
      </nav>

      <main style={{ padding: '0 20px' }}>
        {examples.find(ex => ex.id === activeExample)?.component}
      </main>

      <footer style={{ 
        marginTop: '40px', 
        padding: '20px', 
        textAlign: 'center',
        borderTop: '1px solid #ddd',
        color: '#666'
      }}>
        <p>Barikoi NPM Package - React Testing Examples</p>
        <p>Available APIs: Autocomplete, Reverse Geocode, Geocode, Search Place, Place Details, Nearby, Check Nearby, Snap to Road, Optimize Route, Route Overview, Calculate Route</p>
      </footer>
    </div>
  )
}

export default App


