const YahooFinance = require('yahoo-finance2').default;
const yf = new YahooFinance();

async function test() {
  try {
    console.log('Testing with instance of YahooFinance...');
    const quote = await yf.quote('ASELS.IS');
    console.log('Quote:', quote.regularMarketPrice);
  } catch (err) {
    console.error('Test failed:', err);
  }
}

test();
