# Step-by-Step Guide: Testing Barikoi NPM Package in React

This guide will help you set up a React application to test the `barikoiapis` npm package.

## Prerequisites

- Node.js >= 24.12.0
- npm >= 11.6.2
- A Barikoi API key

---

## Step 1: Build the Barikoi NPM Package

First, you need to build the package so it can be used in React.

```bash
# Navigate to the package directory
cd barikoi-npm-package

# Install dependencies (if not already done)
npm install

# Build the package
npm run build
```

This will create the `dist/` folder with the compiled JavaScript and TypeScript definitions.

---

## Step 2: Use the Pre-created React Example App (Recommended)

A complete React example app has been created for you at `react-barikoi-examples/`. 

**Skip to Step 3 if using the pre-created app.**

### Alternative: Create Your Own React Application

You can use either Create React App or Vite. We'll use Vite for faster development.

#### Option A: Using Vite (Recommended)

```bash
# Navigate back to the parent directory
cd ..

# Create a new React app with Vite
npm create vite@latest react-barikoi-test -- --template react-ts

# Navigate into the new app
cd react-barikoi-test

# Install dependencies
npm install
```

#### Option B: Using Create React App

```bash
# Navigate back to the parent directory
cd ..

# Create a new React app
npx create-react-app react-barikoi-test --template typescript

# Navigate into the new app
cd react-barikoi-test

# Install dependencies
npm install
```

---

## Step 3: Install the Local Barikoi Package

Since the package is local, you'll need to install it using a file path or npm link.

### If using the pre-created `react-barikoi-examples` app:

The `package.json` already includes the file path reference. Just run:

```bash
cd react-barikoi-examples
npm install
```

### If creating your own React app:

#### Method 1: Using npm link (Recommended for Development)

```bash
# In the barikoi-npm-package directory
cd ../barikoi-npm-package
npm link

# In the React app directory
cd ../react-barikoi-test
npm link barikoiapis
```

#### Method 2: Using file path in package.json

Edit `react-barikoi-test/package.json` and add:

```json
{
  "dependencies": {
    "barikoiapis": "file:../barikoi-npm-package"
  }
}
```

Then run:
```bash
npm install
```

---

## Step 4: Install Additional Dependencies

The React app might need some additional dependencies:

```bash
# If using Vite, you might need these
npm install axios

# For styling (optional)
npm install styled-components
# or
npm install @emotion/react @emotion/styled
```

---

## Step 5: Set Up Environment Variables

Create a `.env` file in the React app root:

```bash
# In react-barikoi-examples (or your React app) directory
touch .env
```

Add your API key:

```env
VITE_BARIKOI_API_KEY=your_api_key_here
```

**Note:** 
- For Vite, use `VITE_` prefix
- For Create React App, use `REACT_APP_` prefix

**Important:** After creating or modifying the `.env` file, restart your development server.

---

## Step 6: Use Pre-created Components (If using react-barikoi-examples)

The example app already includes:
- `useBarikoi` hook (`src/hooks/useBarikoi.ts`)
- Example components for Autocomplete, Reverse Geocode, Geocode, and Route Calculation
- Main App component with navigation

**Skip to Step 7 if using the pre-created app.**

### Alternative: Create Your Own Components

If creating your own React app, you can copy the components from `react-barikoi-examples/src/` or create your own.

---

## Step 7: Run the React App

```bash
# Navigate to your React app directory
cd react-barikoi-examples  # or your app directory

# For Vite
npm run dev

# For Create React App
npm start
```

The app will open at `http://localhost:5173` (Vite) or `http://localhost:3000` (CRA).

You should see a navigation bar with different API examples. Click on each to test different Barikoi APIs!

---

## Troubleshooting

### Issue: Module not found
**Solution:** Make sure you've built the package (`npm run build` in barikoi-npm-package) and linked it properly.

### Issue: TypeScript errors
**Solution:** Make sure the package's `dist/` folder contains `index.d.ts` files. Rebuild if needed.

### Issue: API key not working
**Solution:** 
- Check your `.env` file has the correct variable name
- Restart the dev server after changing `.env`
- Verify the API key is correct

### Issue: CORS errors
**Solution:** The Barikoi API should handle CORS, but if you encounter issues, check the API documentation or contact Barikoi support.

---

## Next Steps

1. Create test components for each API (see example components)
2. Add error handling and loading states
3. Style your components
4. Add form validation
5. Test all 11 APIs

---

## Available APIs to Test

1. **Autocomplete** - Search for places
2. **Reverse Geocode** - Get address from coordinates
3. **Geocode (Rupantor)** - Get coordinates from address
4. **Search Place** - Search for specific places
5. **Place Details** - Get detailed information about a place
6. **Nearby** - Find places near a location
7. **Check Nearby** - Check if a place is near coordinates
8. **Snap to Road** - Snap coordinates to nearest road
9. **Optimize Route** - Optimize route through multiple points
10. **Route Overview** - Get route overview between points
11. **Calculate Route** - Calculate detailed route

See the example components for implementation details.
