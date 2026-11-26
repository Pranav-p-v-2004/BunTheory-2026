import React from 'react'
import { Link } from 'react-router-dom'

function PageNotFound() {
  return (
    <>
       <div className='min-h-screen flex justify-center items-center flex-col'>
      <img className='w-150' src="https://miro.medium.com/v2/resize:fit:1400/0*h-HdveuCxbTYOHzV.gif" alt="pageNotFound" />
      <p className='text-xl'>Oops! You’ve Lost Your Bun!!</p>
      <h1 className='text-2xl font-medium mb-2'>Looks like this page isn’t on the menu. It may have been moved, removed, or never existed.</h1>
      <p className='text-lg'>Don’t worry, there’s always a delicious way back!</p>
      <Link to={'/'} className='bg-black text-white mt-3 px-5 py-2 rounded hover:bg-white hover:text-black'>Home</Link>
   
    </div>
    </>
  )
}

export default PageNotFound
