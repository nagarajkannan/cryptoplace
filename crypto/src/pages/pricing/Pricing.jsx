
import React from 'react';

const Pricing = () => {
  return (
    <div className="container my-5 text-white">
 
      <h2 className="text-center fw-bold mb-2">Simple & Transparent Pricing</h2>
      <p className="text-center fs-5 mb-5">
        No hidden fees. Choose a plan that fits your needs and grow your crypto journey with us.
      </p>

      
      <div className="row mb-5">
      
        <div className="col-md-4 mb-4">
          <div className="card text-center bg-dark border-light text-white">
            <div className="card-header fw-bold bg-secondary text-white">Free</div>
            <div className="card-body">
              <h3 className="card-title">$0 / month</h3>
              <p className="card-text">
                ✔️ Real-time Prices <br />
                ❌ No Alerts <br />
                ❌ Limited Favorites
              </p>
              <button className="btn btn-outline-light">Get Started</button>
            </div>
          </div>
        </div>


        <div className="col-md-4 mb-4">
          <div className="card text-center border-warning bg-dark text-white shadow-lg">
            <div className="card-header bg-warning text-dark fw-bold">
              Pro <span className="badge bg-light text-dark ms-2">Most Popular</span>
            </div>
            <div className="card-body">
              <h3 className="card-title">$9.99 / month</h3>
              <p className="card-text">
                ✔️ Unlimited Watchlist <br />
                ✔️ Price Alerts <br />
                ✔️ Historical Charts
              </p>
              <button className="btn btn-warning text-white fw-bold">Upgrade Now</button>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card text-center bg-dark border-light text-white">
            <div className="card-header fw-bold bg-secondary text-white">Enterprise</div>
            <div className="card-body">
              <h3 className="card-title">Custom</h3>
              <p className="card-text">
                ✔️ API Access <br />
                ✔️ Team Accounts <br />
                ✔️ Premium Support
              </p>
              <button className="btn btn-outline-light">Contact Us</button>
            </div>
          </div>
        </div>
      </div>

      
      <h4 className="text-center fw-bold text-secondary mb-4">Compare Plans</h4>
      <div className="table-responsive">
        <table className="table table-bordered table-dark text-center">
          <thead>
            <tr>
              <th>Features</th>
              <th>Free</th>
              <th>Pro</th>
              <th>Enterprise</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Real-time Prices</td>
              <td>✔️</td>
              <td>✔️</td>
              <td>✔️</td>
            </tr>
            <tr>
              <td>Unlimited Watchlist</td>
              <td>❌</td>
              <td>✔️</td>
              <td>✔️</td>
            </tr>
            <tr>
              <td>Price Alerts</td>
              <td>❌</td>
              <td>✔️</td>
              <td>✔️</td>
            </tr>
            <tr>
              <td>Team Access</td>
              <td>❌</td>
              <td>❌</td>
              <td>✔️</td>
            </tr>
            <tr>
              <td>Premium Support</td>
              <td>❌</td>
              <td>❌</td>
              <td>✔️</td>
            </tr>
          </tbody>
        </table>
      </div>

      
      <div className="text-center mt-5">
        <p className="text-muted">
          🔒 Cancel anytime · ✅ No credit card required for Free Plan · 💬 24/7 Support with Enterprise
        </p>
      </div>
    </div>
  );
};

export default Pricing;
