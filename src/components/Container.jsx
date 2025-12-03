import React from 'react'

export default function Container(props) {
  return (
    <>
        <div className='max-w-[1200px] py-3 mx-auto'>
            {props.children}
        </div>
    </>
  )
}
