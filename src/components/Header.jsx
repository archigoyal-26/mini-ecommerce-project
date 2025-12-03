import React, { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { MasterContext } from '../context/MainContext'

export default function Header() {
  const {cart} = useContext(MasterContext);
  return (
    <>
        <header className='w-full shadow py-3 px-2 sticky top-0 bg-white'>
            <nav className='flex gap-5 justify-center items-center'>
                <NavLink to="/">Product</NavLink>
                <NavLink to="cart">Cart ({cart?.length})</NavLink>
            </nav>
        </header>
    </>
  )
}
