import React, { createContext,useEffect,useState } from 'react'
export const CoinContext=createContext()
const Coincontext=(props)=>{
    let [allCoin,setAllCoin]=useState([])
    let [currency,setCurrency]=useState({
        name:"usd",
        Symbol:"$"
    })
    let fecthAllCoin=async ()=>{
        const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    'x-cg-demo-api-key': '	CG-C7YGH5y25Xmj8oGRjPNbsZZd'
  }
};

fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency.name}`, options)
  .then(res => res.json())
  .then(res => setAllCoin(res))
  .catch(err => console.error(err));

    }

    useEffect(()=>{
        fecthAllCoin();
    },[currency])




    let contextVal={ allCoin,currency,setCurrency}
    return(
        <CoinContext.Provider value={contextVal}>
            {props.children}



        </CoinContext.Provider>
    )
}
export default Coincontext
