import React, { useEffect, useState } from 'react';
import { Chart } from 'react-google-charts';

const Linechart = ({ hd }) => {
  const [data, setData] = useState([["Date", "Price"]]);

  useEffect(() => {
    if (!hd || !hd.prices) return;

    const formatted = [["Date", "Price"]];
    hd.prices.forEach(([timestamp, price]) => {
      const date = new Date(timestamp).toLocaleDateString().slice(0,-5);
      formatted.push([date, price]);
    });

    setData(formatted);
  }, [hd]);

  if (!hd || !hd.prices || data.length <= 1) {
    return <div>Loading chart...</div>;
  }

  return (
    <Chart style={{opacity:0.9}} className=" border border-warning rounded-1 "
      chartType="LineChart"
      width="100%"
      height="400px"
      data={data}
      options={{
        title: '10-Day Price Trend',
        hAxis: { title: 'Date' },
        vAxis: { title: 'Price' },
        legend: { position: 'bottom' },
        colors: ['#3366CC'],
      }}
    />
  );  
};

export default Linechart;
