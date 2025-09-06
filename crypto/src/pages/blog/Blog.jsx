
import React from 'react';

const Blog = () => {
  return (
    <div className="container my-5 text-white">

      <h2 className="text-center fw-bold mb-4">Crypto Insights & Market Trends</h2>
      <p className="text-center fs-5 mb-5">
        Stay informed with the latest articles, tips, and news to make smarter crypto decisions.
      </p>

     
      <div className="row">
      
        <div className="col-md-4 mb-4">
          <div className="card h-100 bg-dark text-white border-light shadow-sm">
            <div className="card-body">
              <h5 className="card-title fw-bold">🚀 Top 5 Cryptos to Watch in 2025</h5>
              <p className="card-text">
                Discover which emerging coins are predicted to grow in 2025 based on their technology, adoption rate, and market cap trends.
              </p>
              <a href="#" className="btn btn-outline-warning">Read More</a>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card h-100 bg-dark text-white border-light shadow-sm">
            <div className="card-body">
              <h5 className="card-title fw-bold">📉 Why Crypto Prices Crash Unexpectedly</h5>
              <p className="card-text">
                Learn about the main causes of crypto volatility, including investor behavior, market manipulation, and global regulations.
              </p>
              <a href="#" className="btn btn-outline-warning">Read More</a>
            </div>
          </div>
        </div>

       
        <div className="col-md-4 mb-4">
          <div className="card h-100 bg-dark text-white border-light shadow-sm">
            <div className="card-body">
              <h5 className="card-title fw-bold">🔐 How to Keep Your Crypto Safe in 2025</h5>
              <p className="card-text">
                Discover best practices for protecting your crypto wallet, enabling 2FA, and avoiding phishing or scam attacks in the Web3 world.
              </p>
              <a href="#" className="btn btn-outline-warning">Read More</a>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center mt-4 text-muted">
        <small>📰 Updated weekly · 📊 Based on market data · 🔍 Expert analysis</small>
      </div>
    </div>
  );
};

export default Blog;
