#!/bin/bash

echo "🚀 Barikoi React Testing - Quick Start"
echo "======================================"
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: Please run this script from the react-barikoi-examples directory"
    exit 1
fi

# Step 1: Build the barikoi package
echo "📦 Step 1: Building barikoi-npm-package..."
cd ../barikoi-npm-package
if [ ! -f "package.json" ]; then
    echo "❌ Error: barikoi-npm-package directory not found"
    exit 1
fi

npm install
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Error: Failed to build barikoi-npm-package"
    exit 1
fi

echo "✅ Package built successfully!"
echo ""

# Step 2: Link the package
echo "🔗 Step 2: Linking barikoiapis package..."
npm link

# Step 3: Go back to React app and install
echo "📥 Step 3: Installing React app dependencies..."
cd ../react-barikoi-examples

npm install

if [ $? -ne 0 ]; then
    echo "❌ Error: Failed to install React app dependencies"
    exit 1
fi

# Step 4: Link the package
echo "🔗 Step 4: Linking barikoiapis in React app..."
npm link barikoiapis

# Step 5: Check for .env file
echo ""
echo "📝 Step 5: Checking environment variables..."
if [ ! -f ".env" ]; then
    echo "⚠️  Warning: .env file not found!"
    echo "   Please create a .env file with your API key:"
    echo "   VITE_BARIKOI_API_KEY=your_api_key_here"
    echo ""
    read -p "Do you want to create .env file now? (y/n) " -n 1 -r
    echo ""
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        read -p "Enter your Barikoi API key: " api_key
        echo "VITE_BARIKOI_API_KEY=$api_key" > .env
        echo "✅ .env file created!"
    fi
else
    echo "✅ .env file found"
fi

echo ""
echo "✨ Setup complete!"
echo ""
echo "To start the development server, run:"
echo "   npm run dev"
echo ""
echo "Then open http://localhost:5173 in your browser"


