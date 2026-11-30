# PulseQuant — Global Market Terminal

A four-file, browser-only market terminal. It is a static web application; it does not run a Node, Python, or other application server.

## Project files

- `index.html` — application markup and pinned Lightweight Charts v5.0.8 CDN script.
- `styles.css` — responsive dark/light terminal styles.
- `app.js` — chart, market feeds, indicators, pattern scanner, drawings, and simulated crypto paper trading.
- `README.md` — setup, deployment, and data limitations.

## Run locally

Serve this directory with any static HTTP server or open it using VS Code Live Server. No package installation, build step, environment variables, or API keys are required.

## Deploy

### Vercel

1. Import the GitHub repository.
2. Framework preset: `Other`.
3. Root directory: `./`.
4. Build command: leave empty.
5. Output directory: `.`.
6. Deploy.

### Netlify

1. Import the GitHub repository.
2. Build command: leave empty.
3. Publish directory: `.`.

### Render

1. Create a **Static Site** and connect the GitHub repository.
2. Build command: leave empty.
3. Publish directory: `.`.

A static site has no application process to bind to `process.env.PORT` or `0.0.0.0`. Those settings apply to server applications, not browser-only HTML/CSS/JavaScript. The browser makes requests directly to the configured public data endpoints; CORS is controlled by those providers and cannot be configured by this static app.

## Included functionality

- Global watchlist groups for crypto, US equities, European equities, Asian equities, Indian equities, and global indices.
- Binance Spot REST historical klines and live kline WebSocket for supported crypto USDT pairs.
- Yahoo Finance chart data through the configured public CORS proxy for equities and indices, with periodic polling.
- Timeframes: `1m`, `5m`, `15m`, `1h`, `4h`, `1d`, `1w`.
- Candlestick/line chart toggle; EMA 20, SMA 50, Bollinger Bands, RSI, and volume.
- Candlestick pattern scanner based on OHLC candle geometry.
- Chart drawings: crosshair, trendline, horizontal price level, Fibonacci retracement, measurement, per-drawing removal, and clear all. Drawings use time/price coordinates and are redrawn after chart range changes and resize.
- Simulated crypto USDT paper positions with ATR-based stop loss and configurable risk/reward take profit. No live orders are placed.
- Dark and light themes.

## Data and operational limitations

- Binance public market endpoints and WebSocket availability depend on network access and regional availability.
- Yahoo Finance chart access is unofficial and the configured public CORS proxy is a third-party dependency. Availability, rate limits, CORS behavior, quote delays, and symbol coverage are not guaranteed. For a commercial production deployment, replace it with a licensed market-data provider and a controlled server-side proxy.
- Exchange session closures and overnight/weekend gaps are genuine market-data gaps and are not filled with synthetic candles.
- The pattern scanner and indicator score are technical-analysis aids, not validated predictive models or investment advice.
- Paper trading is local simulation only. It does not connect to a broker or exchange and its state is not persisted as an audited trading ledger.
- The page requires internet access for the chart library CDN and market-data endpoints.

## Lightweight Charts attribution

This project uses TradingView Lightweight Charts, an open-source charting library. Retain the library attribution in distributed versions and comply with its license and NOTICE requirements.
