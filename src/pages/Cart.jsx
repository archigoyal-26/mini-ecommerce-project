import React, { useContext, useEffect, useState } from "react";
import Container from "../components/Container";
import { MasterContext } from "../context/MainContext";
import { preetyPrintPassword } from "../library";


export default function Cart() {
  const { cart, products, addToCart } = useContext(MasterContext);
  const [displayProducts, setDisplayProducts] = useState([]);

  let total = 0;
  useEffect(() => {
    if (products.length !== 0 && cart.length !== 0) {
      const pArr = products.filter((prod) => {
        if (cart.includes(prod.id)) {
          return true;
        }
      });
      setDisplayProducts(pArr);
    }else{
      setDisplayProducts([]);
    }
  }, [products, cart]);

  return (
    <>
      <Container>
        <section className="py-2">
          <div className="w-full max-w-7xl px-4 md:px-5 lg:px-6 mx-auto">
            <h2 className="title font-manrope font-bold text-4xl leading-10 mb-8 text-center text-white bg-indigo-600 py-3 rounded-2xl">
              Shopping Cart
            </h2>

            {displayProducts.map((props) => {
              total += props.price;

              return (
                <div
                  key={props.id}
                  className="rounded-3xl border-2 border-gray-200 p-4 lg:p-8 grid grid-cols-12 mb-8 max-lg:max-w-lg max-lg:mx-auto gap-y-4"
                >
                  {/* LEFT IMAGE */}
                  <div className="col-span-12 lg:col-span-2">
                    <img
                      src={props.image}
                      alt="product"
                      className="max-lg:w-full lg:w-[180px] rounded-lg object-cover"
                    />
                  </div>

                  {/* RIGHT INFO */}
                  <div className="col-span-12 lg:col-span-10 lg:pl-3">
                    <div className="flex items-center justify-between w-full mb-4">
                      <h5 className="font-manrope font-bold text-2xl text-gray-900">
                        {props.title}
                      </h5>
                    </div>

                    <p className="text-base text-gray-500 mb-6">
                      {props.title}{" "}
                      <a href="#" className="text-indigo-600">
                        More...
                      </a>
                    </p>

                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-5">
                        <button className="rounded-full py-2.5 px-3 bg-black text-white font-semibold text-xs">
                          RATINGS {props.rating.rate}
                        </button>

                        <h6 className="font-bold text-3xl text-indigo-600">
                          ${props.price}
                        </h6>
                      </div>
                    </div>
                  </div>

                  {/* BOTTOM-RIGHT REMOVE BUTTON */}
                  <div className="col-span-12 flex justify-end mt-4">
                    <button
                      onClick={() => addToCart(props.id)}
                      className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 active:scale-95 transition-all cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}

            {/* CHECKOUT */}
            <div className="max-lg:max-w-lg max-lg:mx-auto">
              <p className="text-base text-gray-500 text-center my-6">
                Shipping taxes and discounts calculated at checkout
              </p>

              <button className="rounded-full py-4 px-6 bg-indigo-600 text-white font-semibold text-lg w-full hover:bg-indigo-700">
                Total: {preetyPrintPassword(total)}
              </button>
            </div>
          </div>
        </section>
      </Container>
    </>
  );
}
