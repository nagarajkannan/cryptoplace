import React, { useContext, useState, useEffect } from 'react'
import { CoinContext } from '../../context/Coincontext'
import './Home.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import {Link} from "react-router-dom"
import { useNavigate } from 'react-router-dom';



const Home = () => {
  const { allCoin, currency } = useContext(CoinContext)
  const [displayCoin, setDisplayCoin] = useState([])
  const [input,setInput]=useState('')
  const navigate=useNavigate()
  useEffect(()=>{
   const isLoggedIn=localStorage.getItem('isLoggedIn')
        if(!isLoggedIn){
          navigate('/')
        }
  },[])
  const inputHandler=(event)=>{

    setInput(event.target.value)

    if(event.target.value===""){
      setDisplayCoin(allCoin)
    }



  }
  const searchHandler=async (event)=>{
    event.preventDefault();
    const coins=await allCoin.filter((item)=>{
      return item.name.toLowerCase().includes(input.toLocaleLowerCase())

    }
  )
  setDisplayCoin(coins)

  }


  useEffect(() => {
    setDisplayCoin(allCoin)
  }, [allCoin])

  return (
    <div className="home container py-5">
   
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold">Largest Crypto <br /> Marketplace</h1>
        <p className="lead">Welcome to the world's largest cryptocurrency marketplace. Sign up to explore more about cryptos.</p>
        <form className="row g-2 justify-content-center mt-4" onSubmit={searchHandler}>
          <div className="col-md-6 col-sm-8">
            <input type="text" className="form-control" list='coinlist' placeholder="Search Crypto..." onChange={inputHandler} required value={input} />
            <datalist id='coinlist'>
                {allCoin.map((item,index)=>(<option key={index} value={item.name}/>))}

            </datalist>
          </div>
          <div className="col-auto">
            <button className="btn btn-primary" type="submit" >Search</button>
          </div>
        </form>
      </div>

     
      <div className="table-responsive">
        <table className="table table-dark table-hover align-middle text-center rounded" >
          <thead className="table-light text-dark">
            <tr>
              <th scope="col">#</th>
              <th scope="col" className="text-start">Coins</th>
              <th scope="col">Price</th>
              <th scope="col">24H Change</th>
              <th scope="col" className="text-end">Market Cap</th>
            </tr>
          </thead>
          <tbody>
            {displayCoin.slice(0, 20).map((item, index) => (
            
                <tr key={index}>
                <td>{item.market_cap_rank}</td>
                <td className="text-start d-flex align-items-center gap-2">
                  <img src={item.image}  width="30" height="30" />
                   <Link to={`/coin/${item.id}`} className="text-decoration-none text-light">
      {item.name} - {item.symbol.toUpperCase()}
    </Link>
                  
                </td>
                <td>{currency.Symbol} {item.current_price.toLocaleString()}</td>
                <td className={item.price_change_percentage_24h > 0 ? "text-success" : "text-danger"}>
                  {Math.floor(item.price_change_percentage_24h * 100) / 100}%
                </td>
                <td className="text-end">{currency.Symbol}{item.market_cap.toLocaleString()}</td>
              </tr>
            
             
            
             

            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Home                                 
