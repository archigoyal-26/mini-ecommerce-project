import React, { useContext } from "react";
import Container from "../components/Container";
import { MasterContext } from "../context/MainContext";

export default function Product() {
  const { cart, products } = useContext(MasterContext);
  return (
    <>
      <Container>
        <div className="grid grid-cols-4 p-3 gap-3">
          {products.map((prod) => {
            return <Card key={prod.id} {...prod} />;
          })}
        </div>
      </Container>
    </>
  );
}

const Card = (prod) => {
  const { cart, addToCart } = useContext(MasterContext);
  return (
    <>
      <div className="group">
        <img
          src={prod.image}
          alt="Front of men's Basic Tee in black."
          className="aspect-square w-full rounded-md bg-gray-200 object-cover group-hover:opacity-75 lg:aspect-auto lg:h-80"
        />
        <div className="mt-4 flex justify-between">
          <div>
            <h3 className="text-sm text-gray-700">
              <a href="#">
                <span aria-hidden="true" className=" inset-0" />
                {prod.title}
              </a>
            </h3>
            <p className="mt-1 text-sm text-gray-500">Black</p>
          </div>
          <p className="text-sm font-medium text-gray-900">{prod.price}</p>
        </div>
        {/* Add to Cart Button */}
        <button
          onClick={() => {addToCart(prod.id)}}
          className="w-full border border-blue-700
             hover:bg-blue-700 hover:text-white 
             text-black py-2 rounded-lg 
             font-semibold active:scale-95 
             transition-all"
        >
          {
            cart.includes(prod.id)
              ? "Remove from cart" 
              : "Add to Cart"
          }
        </button>
      </div>
    </>
  );
};
