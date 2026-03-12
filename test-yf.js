const YahooFinance = require('yahoo-finance2').default;
const yf = new (YahooFinance.constructor)(); // Handle internal constructor mapping if needed or just use default

// More common way in recent versions if default is not a class:
// Actually, let's try the common import pattern first
const yfInstance = require('yahoo-finance2').default;

async function test() {
  try {
    const symbol = 'EREGL.IS';
    console.log(`Testing quote for ${symbol}...`);
    // Some versions need instantiation, some don't. Let's try the manual import of the class.
    const { YahooFinance: YFClass } = require('yahoo-finance2');
    const yf = new YFClass();
    
    const quote = await yf.quote(symbol);
    console.log('Price:', quote.regularMarketPrice);
    
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - 30);
    const chart = await yf.chart(symbol, { period1: start, interval: '1d' });
    console.log('Chart quotes count:', chart.quotes ? chart.quotes.length : 0);
  } catch (err) {
    console.error('Test failed:', err);
  }
}

test();
