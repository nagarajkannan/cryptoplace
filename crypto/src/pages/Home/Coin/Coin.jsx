import React, { useContext, useEffect, useState } from 'react';
import './Coin.css';
import { useParams } from 'react-router-dom';
import { CoinContext } from '../../../context/Coincontext';
import Linechart from '../../../components/LineChart/Linechart';

function Coin() {
  const { coinId } = useParams();
  const [coinData, setCoinData] = useState();
  const [historicalData, setHistoricalData] = useState();
  const { currency } = useContext(CoinContext);

  const fetchCoinData = async () => {
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json',
        'x-cg-demo-api-key': 'CG-C7YGH5y25Xmj8oGRjPNbsZZd',
      },
    };

    fetch(`https://api.coingecko.com/api/v3/coins/${coinId}`, options)
      .then(res => res.json())
      .then(res => setCoinData(res))
      .catch(err => console.error(err));
  };

  const fetchHisData = async () => {
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json',
        'x-cg-demo-api-key': 'CG-C7YGH5y25Xmj8oGRjPNbsZZd',
      },
    };

    fetch(
      `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=${currency.name}&days=10&interval=daily`,
      options
    )
      .then(res => res.json())
      .then(res => setHistoricalData(res))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchCoinData();
    fetchHisData();
  }, [currency]);

  if (!coinData || !historicalData) {
    return (
      <div className="text-center py-5">
        <h1>Loading...</h1>
      </div>
    );
  }

  return (
    <div className="container py-5 coin">

      <div className="text-center mb-4">
        <img
          src={coinData.image.large}
          alt={coinData.name}
          className="img-fluid"
          style={{ width: '60px', height: '60px' }}
        />
        <h2 className="mt-3">
          <b>
            {coinData.name} ({coinData.symbol.toUpperCase()})
          </b>
        </h2>
      </div>

   
      <div className="mb-5">
        <Linechart hd={historicalData} />
      </div>

   
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 coin-info">
        <div className="col ">
          <div className="card shadow-sm h-100 bg-secondary hover ">
            <div  className="card-body hover-effect "  >
              <h6 className="card-title">Market Rank</h6>
              <p className="card-text"style={{color:"white" }}>{coinData.market_cap_rank}</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card shadow-sm h-100 bg-secondary ">
            <div className="card-body">
              <h6 className="card-title">Current Price</h6>
              <p className="card-text " style={{color:"white" }}>
                {currency.Symbol} {coinData.market_data.current_price[currency.name].toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card shadow-sm h-100 bg-secondary ">
            <div className="card-body">
              <h6 className="card-title">Market Cap</h6>
              <p className="card-text" style={{color:"white" }}>
                {currency.Symbol} {coinData.market_data.market_cap[currency.name].toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card shadow-sm h-100 bg-secondary"  >
            <div className="card-body">
              <h6 className="card-title">24h High</h6>
              <p className="card-text "  style={{color:"white" }}>
                {currency.Symbol} {coinData.market_data.high_24h[currency.name].toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card shadow-sm h-100 bg-secondary" >
            <div className="card-body">
              <h6 className="card-title">24h Low</h6>
              <p className="card-text"  style={{color:"white" }}>
                {currency.Symbol} {coinData.market_data.low_24h[currency.name].toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Coin;
