import React, { useState, useEffect } from "react";
import { Button, Form } from "react-bootstrap";
import "./App.css";
const App = () => {
  const [skip, setskip] = useState(0);
  const [page, setpage] = useState(0);
  const [products, setproducts] = useState([]);
  

  const fetchdata = async () => {
    const res = await fetch("https://dummyjson.com/products?limit=100");
    const jsonres = await res.json();
    setproducts(jsonres.products);
    console.log(jsonres.products);
  };

  useEffect(() => {
    fetchdata();
  }, []);

  const totalproducts = products.length;
  const perpage = 6;
  const noOfpage = Math.ceil(totalproducts / perpage);
  const startindex = page * perpage;
  const endindex = startindex + perpage;

  return (
    <div className="flex pt-20 flex-col justify-center items-center">
      <div>
        <button disabled={page==0} className={"p-2 m-2 border cursor-pointer disabled:text-gray-200"} onClick={()=> setpage(page-1)}>
          <span>&lt;</span>
        </button>
        {[...Array(noOfpage).keys()].map((n) => (
          <span
            className={page == n?
              "p-2 m-2 border cursor-pointer bg-red-400" : "p-2 m-2 border cursor-pointer"
            }
            onClick={() => setpage(n)}
            key={n}
          >
            {n}
          </span>
        ))}
        <button disabled={page==noOfpage-1} className="p-2 m-2 border cursor-pointer disabled:text-gray-200" onClick={()=> setpage(page+1)}>
          <span>&gt;</span>
        </button>
      </div>
      <div className="justify-center flex flex-wrap items-center">
        {products.slice(startindex, endindex).map((item) => {
          return (
            <div
              key={item.id}
              className="items-center justify-center text-center border-2 m-5 p-5 w-80"
            >
              <h1 className="font-bold text-lg">{item.title}</h1>
              <div className="flex justify-center">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-10 h-10 mx-auto"
                />
              </div>

              <h2 className="font-semibold">Price: ${item.price}</h2>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;
