
import React from 'react'

const Features = () => {
  return (
    <div className="container my-5 text-white">
      <h2 className="text-center fw-bold mb-4">Powerful Features for Smart Crypto Investors</h2>
      <p className="text-center fs-5 mb-5">
        CryptoPlace combines real-time data, secure cloud integration, and intuitive design to help you trade smarter, not harder.
      </p>

      <div className="row">
      
        <div className="col-md-6 mb-4">
          <div className="p-4 rounded bg-dark border border-warning h-100 shadow-sm">
            <h4 className="fw-bold text-warning mb-3">📊 Real-Time Market Data</h4>
            <p>
              Get instant access to live prices, volume, and percentage changes of thousands of cryptocurrencies. Our data is sourced from trusted APIs and updates every second to keep you ahead.
            </p>
          </div>
        </div>

        
        <div className="col-md-6 mb-4">
          <div className="p-4 rounded bg-dark border border-warning h-100 shadow-sm">
            <h4 className="fw-bold text-warning mb-3">⭐ Personalized Watchlist</h4>
            <p>
              Track your favorite coins with a fully customizable watchlist. Add or remove coins, view performance, and organize your assets for better decision-making.
            </p>
          </div>
        </div>

        
        <div className="col-md-6 mb-4">
          <div className="p-4 rounded bg-dark border border-warning h-100 shadow-sm">
            <h4 className="fw-bold text-warning mb-3">🔔 Price Alerts</h4>
            <p>
              Never miss an opportunity — set price thresholds and get notified instantly when your target is hit. Alerts work across mobile and desktop.
            </p>
          </div>
        </div>

        
        <div className="col-md-6 mb-4">
          <div className="p-4 rounded bg-dark border border-warning h-100 shadow-sm">
            <h4 className="fw-bold text-warning mb-3">📈 Historical Charts</h4>
            <p>
              View detailed historical charts to analyze trends, volatility, and market patterns. Powered by interactive graphs with daily, weekly, and monthly views.
            </p>
          </div>
        </div>

        
        <div className="col-md-6 mb-4">
          <div className="p-4 rounded bg-dark border border-warning h-100 shadow-sm">
            <h4 className="fw-bold text-warning mb-3">🔐 Secure Login with Firebase</h4>
            <p>
              Your data is protected with Firebase Authentication. Use email/password or social sign-in, with built-in protections against spam and unauthorized access.
            </p>
          </div>
        </div>

      
        <div className="col-md-6 mb-4">
          <div className="p-4 rounded bg-dark border border-warning h-100 shadow-sm">
            <h4 className="fw-bold text-warning mb-3">📱 Fully Responsive Design</h4>
            <p>
              Whether you're using a phone, tablet, or laptop, CryptoPlace adapts seamlessly. Our UI is optimized for speed, readability, and clarity on every device.
            </p>
          </div>
        </div>
      </div>        
    </div>
  )
}

export default Features
