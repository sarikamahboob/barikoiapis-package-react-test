#!/usr/bin/env node

/**
 * Postinstall script to fix package.json in barikoiapis
 * This fixes the module field to point to the correct file
 */

const fs = require('fs')
const path = require('path')

const packagePath = path.join(__dirname, '../node_modules/barikoiapis/package.json')

if (fs.existsSync(packagePath)) {
  try {
    const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'))
    
    // Check if dist/index.mjs exists
    const distMjsPath = path.join(__dirname, '../node_modules/barikoiapis/dist/index.mjs')
    const distJsPath = path.join(__dirname, '../node_modules/barikoiapis/dist/index.js')
    
    // If index.mjs doesn't exist but index.js does, fix the package.json
    if (!fs.existsSync(distMjsPath) && fs.existsSync(distJsPath)) {
      if (packageJson.module === 'dist/index.mjs' || 
          (packageJson.exports && packageJson.exports['.'].import === './dist/index.mjs')) {
        console.log('🔧 Fixing barikoiapis package.json...')
        
        packageJson.module = 'dist/index.js'
        if (packageJson.exports && packageJson.exports['.']) {
          packageJson.exports['.'].import = './dist/index.js'
        }
        
        fs.writeFileSync(packagePath, JSON.stringify(packageJson, null, 2) + '\n')
        console.log('✅ Fixed barikoiapis package.json')
      }
    }
  } catch (error) {
    console.error('Error fixing package.json:', error.message)
  }
}



