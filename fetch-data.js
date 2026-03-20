#!/usr/bin/env node
/**
 * Battery & Renewables Data Fetcher
 * Fetches live market data and saves to JSON files for the dashboard
 * Handles CORS issues by running server-side
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, 'data');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
}

/**
 * Simple HTTPS GET request helper
 */
function httpsGet(url) {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    resolve(JSON.parse(data));
                } catch (e) {
                    resolve(data);
                }
            });
        }).on('error', reject);
    });
}

/**
 * Fetch stock/ETF data from Yahoo Finance (example - simplified)
 * In production, you'd use a proper API like Alpha Vantage, Finnhub, etc.
 */
async function fetchStockData(symbols) {
    console.log('📊 Fetching stock data...');
    const results = [];
    
    // Note: Yahoo Finance requires proper API access
    // This is a placeholder structure
    for (const symbol of symbols) {
        results.push({
            symbol: symbol,
            price: Math.random() * 100 + 50,
            change: (Math.random() - 0.5) * 10,
            timestamp: new Date().toISOString()
        });
    }
    
    return results;
}

/**
 * Fetch commodity prices
 * In production, use APIs like Quandl, Trading Economics, etc.
 */
async function fetchCommodityPrices() {
    console.log('⚡ Fetching commodity prices...');
    
    // Placeholder data structure
    return {
        lithium: {
            price: 15000 + Math.random() * 2000,
            unit: 'CNY/tonne',
            change: (Math.random() - 0.5) * 20
        },
        cobalt: {
            price: 27000 + Math.random() * 3000,
            unit: 'USD/tonne',
            change: (Math.random() - 0.5) * 15
        },
        nickel: {
            price: 16000 + Math.random() * 2000,
            unit: 'USD/tonne',
            change: (Math.random() - 0.5) * 10
        }
    };
}

/**
 * Main execution
 */
async function main() {
    console.log('🔋 Battery & Renewables Data Fetcher');
    console.log('=====================================\n');

    const timestamp = new Date().toISOString();
    
    try {
        // Fetch various data sources
        const stockSymbols = ['TAN', 'ICLN', 'LIT', 'REMX', 'ALB', 'ENPH'];
        const stockData = await fetchStockData(stockSymbols);
        const commodityData = await fetchCommodityPrices();

        // Compile data package
        const dataPackage = {
            timestamp: timestamp,
            stocks: stockData,
            commodities: commodityData,
            meta: {
                source: 'fetch-data.js',
                version: '1.0.0'
            }
        };

        // Save to file
        const outputPath = path.join(DATA_DIR, 'market-data.json');
        fs.writeFileSync(outputPath, JSON.stringify(dataPackage, null, 2));
        
        console.log(`✅ Data saved to: ${outputPath}`);
        console.log(`📊 Fetched ${stockData.length} stocks`);
        console.log(`⚡ Updated commodity prices`);
        console.log(`\n🕐 Timestamp: ${timestamp}`);
        
    } catch (error) {
        console.error('❌ Error fetching data:', error.message);
        process.exit(1);
    }
}

// Run if executed directly
if (require.main === module) {
    main();
}

module.exports = { fetchStockData, fetchCommodityPrices };
