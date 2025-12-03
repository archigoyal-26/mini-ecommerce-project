import React from 'react'
import { createBrowserRouter } from 'react-router-dom';
import { RouterProvider } from 'react-router';
import Master from './pages/Master';
import Product from './pages/Product';
import Cart from './pages/Cart';


const App = () => {
  const Routes = createBrowserRouter(
    [
      {
        path: "/",
        element: <Master />,
        children:[
          {
            path: "",
            element: <Product />
          },
          {
            path: "cart",
            element: <Cart />
          }
        ]
      }
    ]
  )
  return (
    <RouterProvider router={Routes}/>
  )
}

export default App