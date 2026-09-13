import React from 'react'
import GptSearchBar from './GptSearchBar'
import GptMoviesList from './GptMoviesList'
import { BG_URL } from '../utility/constant'

const GptSearch = () => {
  return (
    // min-h-screen ensures the page fills the viewport even before results load
    <div className='min-h-screen overflow-y-auto'>
       
      {/* Fixed, viewport-filling background image */}
      <div className='fixed inset-0 -z-10 overflow-hidden'>
        <img
          src={BG_URL}
          alt="Netflix Background"
          className='w-full h-full object-cover'
        />
        {/* Dark overlay for contrast */}
        <div className='absolute inset-0 bg-black/70' />
      </div>

      <GptSearchBar />
      <GptMoviesList />
    </div>
  )
}

export default GptSearch