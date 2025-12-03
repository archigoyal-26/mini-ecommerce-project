import React, { createContext, useEffect, useState, useRef } from 'react'
const MasterContext = createContext();

export default function MainContext(props) {
    const [products, setProducts] = useState([]);
      const getData = async () => {
        const data = await fetch('https://fakestoreapi.com/products');
        const response = await data.json();
        setProducts(response);
      }
    const [cart, setCart] = useState([]);

    const isFirstRender = useRef(true)
    useEffect(
        () => {
          if(isFirstRender.current){
            isFirstRender.current = false;
            return;
          }else{
            localStorage.setItem("cart", JSON.stringify(cart));
          }
        }, [cart]
      )

      
      const lsToCart = () => {
      const lsCart = localStorage.getItem("cart");
      if(lsCart != "null"){
        setCart(JSON.parse(lsCart));
      }
    }

    const addToCart = (product_id) => {
      const currentCart = [...cart];
      if(!currentCart.includes(product_id)){
        currentCart.push(product_id);
        setCart(currentCart);
      }else{
        const index = currentCart.indexOf(product_id);
        currentCart.splice(index, 1);
        setCart(currentCart);
      }
    }
      useEffect(
        () => {
          getData();
          lsToCart();
        }, []
      )
  return (
    <MasterContext.Provider value={{cart, products, addToCart}}>
        {props.children}
    </MasterContext.Provider>
  )
}

export {MasterContext};