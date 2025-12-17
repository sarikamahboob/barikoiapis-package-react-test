# React Barikoi API Testing Examples

This is a React application for testing the `barikoiapis` npm package.

## Quick Start

### 1. Install Dependencies

The package is already configured to use the `barikoiapis-2.0.0.tgz` file included in this directory.

```bash
npm install
```

This will automatically install the `barikoiapis` package from the `.tgz` file.

### 4. Set Up Environment Variables

Copy `.env.example` to `.env` and add your API key:

```bash
cp .env.example .env
```

Edit `.env` and add your Barikoi API key.

### 5. Run the App

```bash
# For Vite
npm run dev

# For Create React App
npm start
```

## Available Examples

1. **Autocomplete** - Search for places
2. **Reverse Geocode** - Get address from coordinates
3. **Geocode** - Get coordinates from address
4. **Calculate Route** - Calculate route between two points

## Project Structure

```
src/
  ├── hooks/
  │   └── useBarikoi.ts          # Custom hook for Barikoi client
  ├── components/
  │   ├── AutocompleteExample.tsx
  │   ├── ReverseGeocodeExample.tsx
  │   ├── GeocodeExample.tsx
  │   └── RouteExample.tsx
  ├── App.tsx                     # Main app component
  └── App.css
```

## Adding More Examples

To add more API examples:

1. Create a new component in `src/components/`
2. Use the `useBarikoi` hook to get the client
3. Call the appropriate API method
4. Add it to the examples array in `App.tsx`

## Troubleshooting

- **Module not found**: Make sure you've built and linked the package
- **API key error**: Check your `.env` file and restart the dev server
- **TypeScript errors**: Ensure the package is built with type definitions


